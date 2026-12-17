
package com.recruitease.backend.controller;

import com.recruitease.backend.dto.ApplicantResponse;
import com.recruitease.backend.dto.UpdateApplicationStatusRequest;
import com.recruitease.backend.entity.Job;
import com.recruitease.backend.entity.JobApplication;
import com.recruitease.backend.entity.User;
import com.recruitease.backend.repository.JobApplicationRepository;
import com.recruitease.backend.repository.JobRepository;
import com.recruitease.backend.repository.UserRepository;

import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@RestController
@RequestMapping("/api/hr")
@PreAuthorize("hasRole('HR')")
public class HrApplicantController {

    private final JobRepository jobRepository;
    private final JobApplicationRepository applicationRepository;
    private final UserRepository userRepository;

    public HrApplicantController(
            JobRepository jobRepository,
            JobApplicationRepository applicationRepository,
            UserRepository userRepository) {

        this.jobRepository = jobRepository;
        this.applicationRepository = applicationRepository;
        this.userRepository = userRepository;
    }

    // Get logged-in HR
    private User getLoggedInHr(Authentication authentication) {
        return userRepository.findByEmail(authentication.getName())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "HR not found"));
    }

    // View applicants for a particular job
    @GetMapping("/jobs/{jobId}/applicants")
    public List<ApplicantResponse> getApplicants(
            @PathVariable Long jobId,
            Authentication authentication) {

        User hr = getLoggedInHr(authentication);

        Job job = jobRepository.findById(jobId)
                .filter(existingJob ->
                        existingJob.getHr().getId().equals(hr.getId()))
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Job not found"));

        return applicationRepository.findByJob_IdAndJob_Hr(jobId, hr)
                .stream()
                .map(application -> new ApplicantResponse(
                        application.getId(),
                        application.getStudent().getId(),
                        application.getStudent().getName(),
                        application.getStudent().getEmail(),
                        application.getStatus()
                ))
                .toList();
    }

    // Update applicant status
    @PutMapping("/applications/{applicationId}/status")
    public ApplicantResponse updateStatus(
            @PathVariable Long applicationId,
            @RequestBody UpdateApplicationStatusRequest request,
            Authentication authentication) {

        User hr = getLoggedInHr(authentication);

        if (request.status() == null) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "Status is required");
        }

        JobApplication application = applicationRepository
                .findById(applicationId)
                .filter(existing ->
                        existing.getJob().getHr().getId().equals(hr.getId()))
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Application not found"));

        application.setStatus(request.status());

        JobApplication saved =
                applicationRepository.save(application);

        return new ApplicantResponse(
                saved.getId(),
                saved.getStudent().getId(),
                saved.getStudent().getName(),
                saved.getStudent().getEmail(),
                saved.getStatus()
        );
    }
}
