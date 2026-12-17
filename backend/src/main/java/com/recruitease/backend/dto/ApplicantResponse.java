
package com.recruitease.backend.dto;

import com.recruitease.backend.entity.JobApplication;

public record ApplicantResponse(
        Long applicationId,
        Long studentId,
        String studentName,
        String studentEmail,
        JobApplication.Status status
) {
}
