
package com.recruitease.backend.controller;

import com.recruitease.backend.entity.Job;
import com.recruitease.backend.entity.User;
import com.recruitease.backend.repository.JobRepository;
import com.recruitease.backend.repository.UserRepository;

import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@RestController
@RequestMapping("/api/hr/jobs")
@PreAuthorize("hasRole('HR')")
public class HrJobController {

    private final JobRepository jobRepository;
    private final UserRepository userRepository;

    public HrJobController(
            JobRepository jobRepository,
            UserRepository userRepository) {
        this.jobRepository = jobRepository;
        this.userRepository = userRepository;
    }

    // Get logged-in HR
    private User getLoggedInHr(Authentication authentication) {
        return userRepository.findByEmail(authentication.getName())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "HR not found"));
    }

    // Create Job
    @PostMapping
    public Job createJob(
            @RequestBody Job job,
            Authentication authentication) {

        User hr = getLoggedInHr(authentication);

        job.setId(null);
        job.setHr(hr);

        return jobRepository.save(job);
    }

    // Get all jobs created by logged-in HR
    @GetMapping
    public List<Job> getMyJobs(Authentication authentication) {
        User hr = getLoggedInHr(authentication);
        return jobRepository.findByHr(hr);
    }

    // Update Job
    @PutMapping("/{id}")
    public Job updateJob(
            @PathVariable Long id,
            @RequestBody Job updatedJob,
            Authentication authentication) {

        User hr = getLoggedInHr(authentication);

        Job job = jobRepository.findById(id)
                .filter(existingJob -> existingJob.getHr().getId()
                        .equals(hr.getId()))
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Job not found"));

        job.setTitle(updatedJob.getTitle());
        job.setCompany(updatedJob.getCompany());
        job.setLocation(updatedJob.getLocation());
        job.setDescription(updatedJob.getDescription());

        return jobRepository.save(job);
    }

    // Delete Job
    @DeleteMapping("/{id}")
    public String deleteJob(
            @PathVariable Long id,
            Authentication authentication) {

        User hr = getLoggedInHr(authentication);

        Job job = jobRepository.findById(id)
                .filter(existingJob -> existingJob.getHr().getId()
                        .equals(hr.getId()))
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Job not found"));

        jobRepository.delete(job);

        return "Job deleted successfully";
    }
}
