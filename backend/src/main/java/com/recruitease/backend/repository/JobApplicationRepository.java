
package com.recruitease.backend.repository;

import com.recruitease.backend.entity.JobApplication;
import com.recruitease.backend.entity.User;

import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface JobApplicationRepository
        extends JpaRepository<JobApplication, Long> {

    // Find applicants for a particular job
    List<JobApplication> findByJob_Id(Long jobId);

    // Find applicants for a job owned by a particular HR
    List<JobApplication> findByJob_IdAndJob_Hr(Long jobId, User hr);

    // Count all applications received by an HR
    long countByJob_Hr(User hr);

    // Count applications by status for an HR
    long countByJob_HrAndStatus(
            User hr,
            JobApplication.Status status
    );

    long countByStudent_Id(Long studentId);

    long countByStudent_IdAndStatus(
            Long studentId,
            JobApplication.Status status
    );

    boolean existsByStudent_IdAndJob_Id(Long studentId, Long jobId);

    Optional<JobApplication> findByStudent_IdAndJob_Id(
            Long studentId,
            Long jobId
    );

    List<JobApplication> findByStudent_Id(Long studentId);

    List<JobApplication> findAllByOrderByCreatedAtDesc(Pageable pageable);

    long countByStatus(JobApplication.Status status);

    long countByStatusIn(
            List<JobApplication.Status> statuses
    );

    List<JobApplication> findByJob_HrOrderByCreatedAtDesc(
            User hr, Pageable pageable);

    List<JobApplication> findByJob_HrOrderByCreatedAtDesc(User hr);
}
