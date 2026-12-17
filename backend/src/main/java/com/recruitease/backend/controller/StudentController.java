package com.recruitease.backend.controller;


import com.recruitease.backend.dto.StudentApplicationResponse;
import com.recruitease.backend.dto.StudentProfileRequest;
import com.recruitease.backend.dto.StudentDashboardResponse;
import com.recruitease.backend.dto.StudentProfileResponse;
import com.recruitease.backend.entity.Job;
import com.recruitease.backend.entity.JobApplication;
import com.recruitease.backend.entity.StudentProfile;
import com.recruitease.backend.entity.User;
import com.recruitease.backend.repository.JobApplicationRepository;
import com.recruitease.backend.repository.JobRepository;
import com.recruitease.backend.repository.StudentProfileRepository;
import com.recruitease.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@RestController
@RequestMapping("/api/student")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
public class StudentController {

    private final UserRepository userRepository;
    private final JobApplicationRepository applicationRepository;
    private final StudentProfileRepository profileRepository;
    private final JobRepository jobRepository;

    @GetMapping("/dashboard")
    @PreAuthorize("hasRole('STUDENT')")
    public StudentDashboardResponse getDashboard(Authentication authentication) {

        User student = userRepository
                .findByEmail(authentication.getName())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Student not found"
                ));

        Long studentId = student.getId();

        return new StudentDashboardResponse(
                applicationRepository.countByStudent_Id(studentId),

                applicationRepository.countByStudent_IdAndStatus(
                        studentId,
                        JobApplication.Status.APPLIED
                ),

                applicationRepository.countByStudent_IdAndStatus(
                        studentId,
                        JobApplication.Status.SHORTLISTED
                ),

                applicationRepository.countByStudent_IdAndStatus(
                        studentId,
                        JobApplication.Status.SELECTED
                ),

                applicationRepository.countByStudent_IdAndStatus(
                        studentId,
                        JobApplication.Status.REJECTED
                )

        );
    }

    @GetMapping("/profile")
    @PreAuthorize("hasRole('STUDENT')")
    public StudentProfileResponse getProfile(Authentication authentication) {

        User student = userRepository
                .findByEmail(authentication.getName())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Student not found"
                ));

        StudentProfile profile = profileRepository
                .findByStudent_Id(student.getId())
                .orElseGet(() -> {
                    StudentProfile newProfile = new StudentProfile();
                    newProfile.setStudent(student);
                    return newProfile;
                });

        return mapProfile(student, profile);
    }

    @PutMapping("/profile")
    @PreAuthorize("hasRole('STUDENT')")
    public StudentProfileResponse updateProfile(
            @RequestBody StudentProfileRequest request,
            Authentication authentication) {

        User student = userRepository
                .findByEmail(authentication.getName())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Student not found"
                ));

        StudentProfile profile = profileRepository
                .findByStudent_Id(student.getId())
                .orElseGet(() -> {
                    StudentProfile newProfile = new StudentProfile();
                    newProfile.setStudent(student);
                    return newProfile;
                });

        if (request.getName() != null && !request.getName().isBlank()) {
            student.setName(request.getName());
            userRepository.save(student);
        }

        profile.setPhone(request.getPhone());
        profile.setDateOfBirth(request.getDateOfBirth());
        profile.setAddress(request.getAddress());
        profile.setCity(request.getCity());
        profile.setState(request.getState());
        profile.setCollege(request.getCollege());
        profile.setDegree(request.getDegree());
        profile.setGraduationYear(request.getGraduationYear());
        profile.setSkills(request.getSkills());
        profile.setSummary(request.getSummary());

        profileRepository.save(profile);

        return mapProfile(student, profile);
    }

    private StudentProfileResponse mapProfile(
            User student,
            StudentProfile profile) {

        StudentProfileResponse response = new StudentProfileResponse();

        response.setName(student.getName());
        response.setEmail(student.getEmail());
        response.setPhone(profile.getPhone());
        response.setDateOfBirth(profile.getDateOfBirth());
        response.setAddress(profile.getAddress());
        response.setCity(profile.getCity());
        response.setState(profile.getState());
        response.setCollege(profile.getCollege());
        response.setDegree(profile.getDegree());
        response.setGraduationYear(profile.getGraduationYear());
        response.setSkills(profile.getSkills());
        response.setSummary(profile.getSummary());
        response.setResumeFileName(profile.getResumeFileName());

        return response;
    }


    // Get all available jobs for students
    @GetMapping("/jobs")
    @PreAuthorize("hasRole('STUDENT')")
    public List<Job> getAllJobs() {
        return jobRepository.findAll();
    }

    @GetMapping("/jobs/{jobId}")
    @PreAuthorize("hasRole('STUDENT')")
    public Job getJobDetails(@PathVariable Long jobId) {

        return jobRepository.findById(jobId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Job not found"
                ));
    }

    // Apply for a job
    @PostMapping("/jobs/{jobId}/apply")
    @PreAuthorize("hasRole('STUDENT')")
    public String applyForJob(
            @PathVariable Long jobId,
            Authentication authentication ) {

        User student = userRepository
                .findByEmail(authentication.getName())
                .orElseThrow(() -> new ResponseStatusException(
                   HttpStatus.NOT_FOUND,
                   "Student not found"
                ));

        Job job = jobRepository.findById(jobId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Job not found"
                ));

        // Prevent duplicate applications
        if (applicationRepository.existsByStudent_IdAndJob_Id(
                student.getId(), jobId )) {

            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "You have already applied for this job"
            );
        }

        JobApplication application = new JobApplication();

        application.setStudent(student);
        application.setJob(job);
        application.setStatus(JobApplication.Status.APPLIED);

        applicationRepository.save(application);

        return "Application submitted successfully!";
    }

    @GetMapping("/jobs/{jobId}/application-status")
    @PreAuthorize("hasRole('STUDENT')")
    public boolean checkApplicationStatus(
            @PathVariable Long jobId,
            Authentication authentication) {

        System.out.println("========== APPLICATION STATUS API ==========");
        System.out.println("Authentication: " + authentication);
        System.out.println("User: " + authentication.getName());
        System.out.println("Authorities: " + authentication.getAuthorities());

        System.out.println("Student lookup started");

        User student = userRepository
                .findByEmail(authentication.getName())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Student not found"
                ));

        System.out.println("Student found: " + student.getEmail());

        boolean applied = applicationRepository.existsByStudent_IdAndJob_Id(
                student.getId(),
                jobId
        );

        System.out.println("Application status result: " + applied);

        return applied;
    }

    // Get all applications submitted by the logged-in student
    @GetMapping("/applications")
    @PreAuthorize("hasRole('STUDENT')")
    public List<StudentApplicationResponse> getMyApplications(
            Authentication authentication) {

        User student = userRepository
                .findByEmail(authentication.getName())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Student not found"
                ));

        return applicationRepository
                .findByStudent_Id(student.getId())
                .stream()
                .map(application -> new StudentApplicationResponse(
                        application.getId(),
                        application.getJob().getId(),
                        application.getJob().getTitle(),
                        application.getJob().getCompany(),
                        application.getJob().getLocation(),
                        application.getStatus()
                ))
                .toList();
    }
}
