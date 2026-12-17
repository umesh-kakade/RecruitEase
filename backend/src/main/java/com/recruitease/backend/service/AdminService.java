
package com.recruitease.backend.service;

import com.recruitease.backend.dto.AdminCreateRequest;
import com.recruitease.backend.dto.AdminUpdateRequest;
import com.recruitease.backend.dto.AdminResponse;
import com.recruitease.backend.entity.Role;
import com.recruitease.backend.entity.User;
import com.recruitease.backend.repository.UserRepository;

import lombok.RequiredArgsConstructor;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class AdminService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    // Get all Admins
    public List<AdminResponse> getAllAdmins() {

        return userRepository.findByRole(Role.ADMIN)
                .stream()
                .map(this::convertToResponse)
                .toList();
    }

    // Create Admin
    public AdminResponse createAdmin(AdminCreateRequest request) {

        if (userRepository.existsByEmail(request.getEmail())) {
            throw new IllegalArgumentException(
                    "Email is already registered"
            );
        }

        User user = new User();

        user.setName(request.getName());
        user.setEmail(request.getEmail());
        user.setPassword(
                passwordEncoder.encode(request.getPassword())
        );

        // Admin role is assigned by the backend.
        user.setRole(Role.ADMIN);

        User savedUser = userRepository.save(user);

        return convertToResponse(savedUser);
    }

    // Update Admin
    public AdminResponse updateAdmin(
            Long id,
            AdminUpdateRequest request
    ) {

        User user = userRepository.findById(id)
                .orElseThrow(() ->
                        new IllegalArgumentException("Admin not found")
                );

        if (user.getRole() != Role.ADMIN) {
            throw new IllegalArgumentException(
                    "This user is not an Admin"
            );
        }

        if (!user.getEmail().equals(request.getEmail())
                && userRepository.existsByEmail(request.getEmail())) {
            throw new IllegalArgumentException(
                    "Email is already registered"
            );
        }

        user.setName(request.getName());
        user.setEmail(request.getEmail());

        // Update password only when a new password is provided.
        if (request.getPassword() != null
                && !request.getPassword().isBlank()) {

            user.setPassword(
                    passwordEncoder.encode(request.getPassword())
            );
        }

        User updatedUser = userRepository.save(user);

        return convertToResponse(updatedUser);
    }

    // Delete Admin
    public void deleteAdmin(Long id, String currentAdminEmail) {

        User user = userRepository.findById(id)
                .orElseThrow(() ->
                        new IllegalArgumentException("Admin not found")
                );

        if (user.getRole() != Role.ADMIN) {
            throw new IllegalArgumentException(
                    "This user is not an Admin"
            );
        }

        if (user.getEmail().equals(currentAdminEmail)) {
            throw new IllegalArgumentException(
                    "You cannot delete your own Admin account"
            );
        }

        long totalAdmins = userRepository.countByRole(Role.ADMIN);

        if (totalAdmins <= 1) {
            throw new IllegalArgumentException(
                    "At least one Admin account must exist"
            );
        }

        userRepository.delete(user);
    }

    // Convert User entity to safe response DTO
    private AdminResponse convertToResponse(User user) {

        return new AdminResponse(
                user.getId(),
                user.getName(),
                user.getEmail(),
                user.getRole().name()
        );
    }
}
