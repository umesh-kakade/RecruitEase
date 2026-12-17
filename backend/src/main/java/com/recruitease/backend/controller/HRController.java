package com.recruitease.backend.controller;


import com.recruitease.backend.dto.HRRecentActivityResponse;
import com.recruitease.backend.entity.JobApplication;
import com.recruitease.backend.entity.User;
import com.recruitease.backend.repository.JobApplicationRepository;
import com.recruitease.backend.repository.JobRepository;
import com.recruitease.backend.repository.UserRepository;
import com.recruitease.backend.service.CustomUserDetailsService;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import java.time.LocalDateTime;

@RestController
@RequestMapping("/api/hr")
@CrossOrigin(origins = "http://localhost:5173")
@PreAuthorize("hasRole('HR')")
public class HRController {

    private final JobRepository jobRepository;
    private final JobApplicationRepository applicationRepository;
    private final UserRepository userRepository;

    public HRController(
            JobRepository jobRepository,
            JobApplicationRepository applicationRepository,
            UserRepository userRepository) {
        this.jobRepository = jobRepository;
        this.applicationRepository = applicationRepository;
        this.userRepository = userRepository;
    }

    @GetMapping("/dashboard")
    public ResponseEntity<?> getDashboard(Authentication authentication){

        User hr = userRepository.findByEmail(authentication.getName())
                .orElseThrow(() -> new RuntimeException("HR not found"));

        long totalJobs = jobRepository.countByHr(hr);

        long totalApplications = applicationRepository.countByJob_Hr(hr);

        long pending = applicationRepository.countByJob_HrAndStatus(
                hr, JobApplication.Status.APPLIED);

        long shortlisted = applicationRepository.countByJob_HrAndStatus(
                hr, JobApplication.Status.SHORTLISTED);

        long selected = applicationRepository.countByJob_HrAndStatus(
                hr, JobApplication.Status.SELECTED);

        long rejected = applicationRepository.countByJob_HrAndStatus(
                hr, JobApplication.Status.REJECTED);

        return ResponseEntity.ok(Map.of(
                "totalJobs", totalJobs,
                "totalApplicants", totalApplications,
                "pending", pending,
                "shortlisted", shortlisted,
                "selected", selected,
                "rejected", rejected
        ));
    }

    @GetMapping("/recent-activity")
    public ResponseEntity<?> getRecentActivity(Authentication authentication) {

        User hr = userRepository.findByEmail(authentication.getName())
                .orElseThrow(() -> new RuntimeException("HR not found"));

        List<HRRecentActivityResponse> recentJobs =
                jobRepository.findByHrOrderByCreatedAtDesc(
                                hr, PageRequest.of(0, 5))
                        .stream()
                        .map(job -> new HRRecentActivityResponse(
                                job.getId(),
                                job.getTitle(),
                                job.getCompany(),
                                null,
                                null,
                                null,
                                job.getCreatedAt(),
                                "JOB"
                        ))
                        .collect(Collectors.toList());

        List<HRRecentActivityResponse> recentApplications =
                applicationRepository.findByJob_HrOrderByCreatedAtDesc(
                                hr, PageRequest.of(0, 5))
                        .stream()
                        .map(application -> new HRRecentActivityResponse(
                                application.getId(),
                                null,
                                null,
                                application.getStudent().getName(),
                                application.getJob().getTitle(),
                                application.getStatus().name(),
                                application.getCreatedAt(),
                                "APPLICATION"
                        ))
                        .collect(Collectors.toList());

        return ResponseEntity.ok(Map.of(
                "recentJobs", recentJobs,
                "recentApplications", recentApplications
        ));
    }

    @GetMapping("/applications")
    public ResponseEntity<?> getAllApplications(Authentication authentication) {

        User hr = userRepository.findByEmail(authentication.getName())
                .orElseThrow(() -> new RuntimeException("HR not found"));

        List<JobApplication> applications =
                applicationRepository.findByJob_HrOrderByCreatedAtDesc(hr);

        List<Map<String, Object>> response = applications.stream()
                .map(application -> {
                    Map<String, Object> item = new java.util.HashMap<>();

                    item.put("applicationId", application.getId());
                    item.put("studentName", application.getStudent().getName());
                    item.put("studentEmail", application.getStudent().getEmail());
                    item.put("jobId", application.getJob().getId());
                    item.put("jobTitle", application.getJob().getTitle());
                    item.put("company", application.getJob().getCompany());
                    item.put("status", application.getStatus().name());
                    item.put("createdAt", application.getCreatedAt());

                    return item;
                })
                .collect(Collectors.toList());

        return ResponseEntity.ok(response);
    }
}
