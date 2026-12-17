package com.recruitease.backend.entity;


import jakarta.persistence.*;
import lombok.Data;

import java.time.LocalDate;

@Entity
@Table(name = "student_profiles")
@Data
public class StudentProfile {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne
    @JoinColumn(name = "student_id", unique = true, nullable = false)
    private User student;

    private String phone;

    private LocalDate dateOfBirth;

    @Column(length = 500)
    private String address;

    private String city;

    private String state;

    private String college;

    private String degree;

    private Integer GraduationYear;

    @Column(length = 1000)
    private String skills;

    @Column(length = 1000)
    private String summary;

    @Column(name = "resume_file_name")
    private String resumeFileName;

    @Column(name = "resume_file_path")
    private String resumeFilePath;

}
