package com.recruitease.backend.controller;


import com.recruitease.backend.dto.*;
import com.recruitease.backend.entity.JobApplication;
import com.recruitease.backend.entity.Role;
import com.recruitease.backend.entity.User;
import com.recruitease.backend.repository.CompanyRepository;
import com.recruitease.backend.repository.JobApplicationRepository;
import com.recruitease.backend.repository.JobRepository;
import com.recruitease.backend.repository.UserRepository;
import com.recruitease.backend.service.AdminService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

import com.recruitease.backend.entity.Company;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
public class AdminController {

    private final UserRepository userRepository;
    private final CompanyRepository companyRepository;
    private final JobRepository jobRepository;
    private final PasswordEncoder passwordEncoder;
    private final AdminService adminService;
    private final JobApplicationRepository jobApplicationRepository;

    @GetMapping("/dashboard")
    public Map<String, Long> dashboard() {

        return Map.of(
                "totalHR", userRepository.countByRole(Role.HR),
                "totalCompanies", companyRepository.count(),
                "totalJobs", jobRepository.count(),

                "totalApplications", jobApplicationRepository.count(),
                "pendingApplications",
                jobApplicationRepository.countByStatus(JobApplication.Status.APPLIED),
                "shortlistedApplications",
                jobApplicationRepository.countByStatus(JobApplication.Status.SHORTLISTED),
                "selectedApplications",
                jobApplicationRepository.countByStatus(JobApplication.Status.SELECTED),
                "rejectedApplications",
                jobApplicationRepository.countByStatus(JobApplication.Status.REJECTED)
        );
    }


    @GetMapping("/recent-activity")
    public Map<String, List<AdminRecentActivityResponse>> getRecentActivity() {

        List<AdminRecentActivityResponse> recentJobs =
                jobRepository.findAllByOrderByCreatedAtDesc(PageRequest.of(0, 5))
                        .stream()
                        .map(job -> new AdminRecentActivityResponse(
                                job.getId(),
                                job.getTitle(),
                                job.getCompany(),
                                null,
                                null,
                                null,
                                job.getCreatedAt(),
                                "JOB"
                        ))
                        .toList();

        List<AdminRecentActivityResponse> recentApplications =
                jobApplicationRepository.findAllByOrderByCreatedAtDesc(PageRequest.of(0, 5))
                        .stream()
                        .map(application -> new AdminRecentActivityResponse(
                                application.getId(),
                                null,
                                null,
                                application.getStudent().getName(),
                                application.getJob().getTitle(),
                                application.getStatus().name(),
                                application.getCreatedAt(),
                                "APPLICATION"
                        ))
                        .toList();

        return Map.of(
                "recentJobs", recentJobs,
                "recentApplications", recentApplications
        );
    }



    @GetMapping("/hr")
    public List<User> getAllHR() {
        return userRepository.findByRole(Role.HR);
    }

    @PostMapping("/hr")
    public User createHR(@RequestBody HRRequest request) {

        User user = new User();

        user.setName(request.getName());
        user.setEmail(request.getEmail());
        user.setPassword(
                passwordEncoder.encode(request.getPassword())
        );
        user.setRole(Role.HR);

        return userRepository.save(user);
    }



    // Get all Admins
    @GetMapping("/admins")
    public List<AdminResponse> getAllAdmins() {
        return adminService.getAllAdmins();
    }


    // Update HR Account
    @PutMapping("/hr/{id}")
    public User updateHR(
            @PathVariable Long id,
            @RequestBody HRRequest request) {

        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "HR account not found"
                ));

        if (user.getRole() != Role.HR) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "User is not an HR account"
            );
        }

        // Check duplicate email
        userRepository.findByEmail(request.getEmail())
                .ifPresent(existingUser -> {
                    if (!existingUser.getId().equals(id)) {
                        throw new ResponseStatusException(
                                HttpStatus.CONFLICT, "Email already exists"
                        );
                    }
                });

        user.setName(request.getName());
        user.setEmail(request.getEmail());

        // Update password only if a new password is provided
        if (request.getPassword() != null
                && !request.getPassword().isBlank()) {

            user.setPassword(
                    passwordEncoder.encode(request.getPassword())
            );
        }

        return userRepository.save(user);
    }


    // Delete HR Account
    @DeleteMapping("/hr/{id}")
    public Map<String, String> deleteHR(@PathVariable Long id) {

        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "HR account not found"
                ));

        if (user.getRole() != Role.HR) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "User is not an HR account"
            );
        }

        userRepository.delete(user);

        return Map.of("message", "HR account deleted successfully");
    }

    // Create Admin
    @PostMapping("/admins")
    public AdminResponse createAdmin(
            @RequestBody AdminCreateRequest request) {

        return adminService.createAdmin(request);
    }

    // Update Admin
    @PutMapping("/admins/{id}")
    public AdminResponse updateAdmin(
            @PathVariable Long id,
            @RequestBody AdminUpdateRequest request) {

        return adminService.updateAdmin(id, request);
    }

    // Delete Admin
    @DeleteMapping("/admins/{id}")
    public Map<String, String> deleteAdmin(
            @PathVariable Long id,
            Authentication authentication) {

        adminService.deleteAdmin(id, authentication.getName());

        return Map.of("message", "Admin deleted successfully");
    }
}
