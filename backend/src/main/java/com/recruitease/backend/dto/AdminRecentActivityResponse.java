
package com.recruitease.backend.dto;

import java.time.LocalDateTime;

public record AdminRecentActivityResponse(
        Long id,
        String title,
        String company,
        String studentName,
        String jobTitle,
        String status,
        LocalDateTime createdAt,
        String type
) {
}
