
package com.recruitease.backend.dto;

import lombok.Data;
import java.time.LocalDate;

@Data
public class StudentProfileResponse {

    private String name;
    private String email;
    private String phone;
    private LocalDate dateOfBirth;
    private String address;
    private String city;
    private String state;
    private String college;
    private String degree;
    private Integer graduationYear;
    private String skills;
    private String summary;
    private String resumeFileName;
}
