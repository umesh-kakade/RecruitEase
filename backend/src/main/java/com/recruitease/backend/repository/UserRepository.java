package com.recruitease.backend.repository;

import com.recruitease.backend.entity.Role;
import com.recruitease.backend.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {

    Optional<User> findByEmail(String email);

    List<User> findByRole(Role Role);

    long countByRole(Role role);

    boolean existsByEmail(String email);
}
