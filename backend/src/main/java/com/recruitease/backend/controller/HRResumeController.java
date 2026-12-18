
package com.recruitease.backend.controller;

import com.recruitease.backend.dto.CandidateProfileResponse;
import com.recruitease.backend.entity.JobApplication;
import com.recruitease.backend.entity.StudentProfile;
import com.recruitease.backend.entity.User;
import com.recruitease.backend.repository.JobApplicationRepository;
import com.recruitease.backend.repository.StudentProfileRepository;
import com.recruitease.backend.repository.UserRepository;

import lombok.RequiredArgsConstructor;

import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;

import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;

import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;

@RestController
@RequestMapping("/api/hr")
@RequiredArgsConstructor
@PreAuthorize("hasRole('HR')")
public class HRResumeController {

    private final JobApplicationRepository applicationRepository;
    private final StudentProfileRepository profileRepository;
    private final UserRepository userRepository;

    @GetMapping("/jobs/{jobId}/applicants/{studentId}/resume")
    public ResponseEntity<byte[]> viewResume(
            @PathVariable Long jobId,
            @PathVariable Long studentId,
            Authentication authentication) {

        // Find logged-in HR
        User hr = userRepository.findByEmail(authentication.getName())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "HR not found"
                ));

        // Verify that this student applied to this HR's job
        boolean validApplicant = applicationRepository
                .findByJob_IdAndJob_Hr(jobId, hr)
                .stream()
                .anyMatch(application ->
                        application.getStudent().getId().equals(studentId)
                );

        if (!validApplicant) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "Applicant not found for this job"
            );
        }

        // Find student's resume
        StudentProfile profile = profileRepository
                .findByStudent_Id(studentId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Student profile not found"
                ));

        if (profile.getResumeFilePath() == null ||
                profile.getResumeFilePath().isBlank()) {

            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "Resume not uploaded by this student"
            );
        }

        try {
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

            return ResponseEntity.ok()
                    .contentType(MediaType.APPLICATION_PDF)
                    .header(
                            HttpHeaders.CONTENT_DISPOSITION,
                            "inline; filename=\"resume.pdf\""
                    )
                    .body(fileData);

        } catch (IOException e) {
            throw new ResponseStatusException(
                    HttpStatus.INTERNAL_SERVER_ERROR,
                    "Unable to open resume"
            );
        }
    }


    @GetMapping("/jobs/{jobId}/applicants/{studentId}/profile")
    public ResponseEntity<CandidateProfileResponse> viewCandidateProfile(
            @PathVariable Long jobId,
            @PathVariable Long studentId,
            Authentication authentication) {

        User hr = userRepository.findByEmail(authentication.getName())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "HR not found"));

        boolean validApplicant = applicationRepository
                .findByJob_IdAndJob_Hr(jobId, hr)
                .stream()
                .anyMatch(application ->
                        application.getStudent().getId().equals(studentId));

        if (!validApplicant) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND, "Applicant not found for this job");
        }

        StudentProfile profile = profileRepository.findByStudent_Id(studentId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Student profile not found"));

        User student = profile.getStudent();

        CandidateProfileResponse response = new CandidateProfileResponse(
                student.getId(),
                student.getName(),
                student.getEmail(),
                profile.getPhone(),
                profile.getDateOfBirth(),
                profile.getAddress(),
                profile.getCity(),
                profile.getState(),
                profile.getCollege(),
                profile.getDegree(),
                profile.getGraduationYear(),
                profile.getSkills(),
                profile.getSummary(),
                profile.getResumeFileName()
        );

        return ResponseEntity.ok(response);
    }

}
