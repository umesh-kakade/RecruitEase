package com.recruitease.backend.dto;

import lombok.Data;

@Data
public class AdminUpdateRequest {

    private String name;
    private String email;
    private String password;
}
