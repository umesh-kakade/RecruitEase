
package com.recruitease.backend.dto;

import com.recruitease.backend.entity.JobApplication;

public record UpdateApplicationStatusRequest(
        JobApplication.Status status
) {
}
