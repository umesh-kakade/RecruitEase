
package com.recruitease.backend.dto;

import java.time.LocalDate;

public record CandidateProfileResponse(
        Long studentId,
        String name,
        String email,
        String phone,
        LocalDate dateOfBirth,
        String address,
        String city,
        String state,
        String college,
        String degree,
        Integer graduationYear,
        String skills,
        String summary,
        String resumeFileName
) {
}
