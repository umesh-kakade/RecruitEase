package com.recruitease.backend.dto;

import com.recruitease.backend.entity.Job;
import com.recruitease.backend.entity.JobApplication;
import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class StudentApplicationResponse {

    private Long applicationId;
    private Long jobId;
    private String jobTitle;
    private String company;
    private String location;
    private JobApplication.Status status;
}
