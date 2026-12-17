package com.recruitease.backend.dto;


import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class StudentDashboardResponse {

    private long totalApplications;
    private long applied;
    private long shortlisted;
    private long selected;
    private long rejected;
}
