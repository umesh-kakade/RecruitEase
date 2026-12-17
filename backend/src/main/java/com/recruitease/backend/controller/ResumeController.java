
package com.recruitease.backend.controller;

import com.recruitease.backend.entity.StudentProfile;
import com.recruitease.backend.entity.User;
import com.recruitease.backend.repository.StudentProfileRepository;
import com.recruitease.backend.repository.UserRepository;
import com.recruitease.backend.service.ResumeService;

import lombok.RequiredArgsConstructor;

import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;

import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;

import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Map;

@RestController
@RequestMapping("/api/student/resume")
@RequiredArgsConstructor
public class ResumeController {

    private final ResumeService resumeService;
    private final StudentProfileRepository profileRepository;
    private final UserRepository userRepository;

    // Upload Resume
    @PostMapping("/upload")
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<?> uploadResume(
            @RequestParam("file") MultipartFile file,
            Authentication authentication) {

        try {

            if (file.isEmpty()) {
                throw new ResponseStatusException(
                        HttpStatus.BAD_REQUEST,
                        "Please select a PDF file"
                );
            }

            if (file.getSize() > 10 * 1024 * 1024) {
                throw new ResponseStatusException(
                        HttpStatus.BAD_REQUEST,
                        "File size must not exceed 10MB"
                );
            }

            String originalName = file.getOriginalFilename();

            if (originalName == null ||
                    !originalName.toLowerCase().endsWith(".pdf")) {
                throw new ResponseStatusException(
                        HttpStatus.BAD_REQUEST,
                        "Only PDF files are allowed"
                );
            }

            // Verify PDF file signature
            byte[] fileBytes = file.getBytes();

            if (fileBytes.length < 5 ||
                    fileBytes[0] != '%' ||
                    fileBytes[1] != 'P' ||
                    fileBytes[2] != 'D' ||
                    fileBytes[3] != 'F' ||
                    fileBytes[4] != '-') {

                throw new ResponseStatusException(
                        HttpStatus.BAD_REQUEST,
                        "Invalid PDF file"
                );
            }

            User student = userRepository
                    .findByEmail(authentication.getName())
                    .orElseThrow(() -> new ResponseStatusException(
                            HttpStatus.NOT_FOUND,
                            "Student not found"
                    ));

            StudentProfile profile = profileRepository
                    .findByStudent_Id(student.getId())
                    .orElseGet(() -> {
                        StudentProfile newProfile = new StudentProfile();
                        newProfile.setStudent(student);
                        return newProfile;
                    });

            String filePath = resumeService.uploadResume(
                    file,
                    student.getId()
            );

            profile.setResumeFileName(originalName);
            profile.setResumeFilePath(filePath);

            profileRepository.save(profile);

            return ResponseEntity.ok(Map.of(
                    "message", "Resume uploaded successfully!",
                    "fileName", originalName
            ));

        } catch (ResponseStatusException e) {
            throw e;

        } catch (IOException e) {
            throw new ResponseStatusException(
                    HttpStatus.INTERNAL_SERVER_ERROR,
                    "Resume upload failed"
            );
        }
    }

    // Download Resume
    @GetMapping("/download")
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<byte[]> downloadResume(
            Authentication authentication) {

        try {

            User student = userRepository
                    .findByEmail(authentication.getName())
                    .orElseThrow(() -> new ResponseStatusException(
                            HttpStatus.NOT_FOUND,
                            "Student not found"
                    ));

            StudentProfile profile = profileRepository
                    .findByStudent_Id(student.getId())
                    .orElseThrow(() -> new ResponseStatusException(
                            HttpStatus.NOT_FOUND,
                            "Resume not found"
                    ));

            if (profile.getResumeFilePath() == null) {
                throw new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Resume not uploaded yet"
                );
            }

            Path path = Path.of(profile.getResumeFilePath())
                    .toAbsolutePath()
                    .normalize();

            if (!Files.isRegularFile(path)) {
                throw new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Resume file not found"
                );
            }

            byte[] fileData = Files.readAllBytes(path);

            String fileName = profile.getResumeFileName();

            if (fileName == null || fileName.isBlank()) {
                fileName = "resume.pdf";
            }

            return ResponseEntity.ok()
                    .contentType(MediaType.APPLICATION_PDF)
                    .header(
                            HttpHeaders.CONTENT_DISPOSITION,
                            "attachment; filename=\"resume.pdf\""
                    )
                    .body(fileData);

        } catch (IOException e) {
            throw new ResponseStatusException(
                    HttpStatus.INTERNAL_SERVER_ERROR,
                    "Resume download failed"
            );
        }
    }
}
