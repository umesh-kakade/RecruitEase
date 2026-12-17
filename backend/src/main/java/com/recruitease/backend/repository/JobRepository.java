
package com.recruitease.backend.repository;

import com.recruitease.backend.entity.Job;
import com.recruitease.backend.entity.User;

import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface JobRepository extends JpaRepository<Job, Long> {

    // Find jobs created by a particular HR
    List<Job> findByHr(User hr);

    // Count jobs created by a particular HR
    long countByHr(User hr);

    List<Job> findByHrEmail(String email);

    List<Job> findAllByOrderByCreatedAtDesc(Pageable pageable);

    List<Job> findByHrOrderByCreatedAtDesc(User hr, Pageable pageable);
}
