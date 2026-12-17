package com.recruitease.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class AdminResponse {

    private Long id;
    private String name;
    private String email;
    private String role;
}
