package com.recruitease.backend.config;

import com.recruitease.backend.entity.Role;
import com.recruitease.backend.entity.User;
import com.recruitease.backend.repository.UserRepository;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class DataInitializer {

    @Bean
    CommandLineRunner initializeUsers(
            UserRepository repository,
            PasswordEncoder encoder) {

        return args -> {

            createUser(repository, encoder,
                    "Admin", "admin@recruitease.com",
                    "Admin@123", Role.ADMIN);

            createUser(repository, encoder,
                    "HR Manager", "hr@recruitease.com",
                    "Hr@12345", Role.HR);
        };
    }

    private void createUser(
            UserRepository repository,
            PasswordEncoder encoder,
            String name,
            String email,
            String password,
            Role role) {

        if (repository.findByEmail(email).isEmpty()) {

            User user = new User();

            user.setName(name);
            user.setEmail(email);
            user.setPassword(encoder.encode(password));
            user.setRole(role);

            repository.save(user);
        }
    }
}