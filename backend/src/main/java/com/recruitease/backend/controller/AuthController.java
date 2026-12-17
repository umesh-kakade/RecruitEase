package com.recruitease.backend.controller;


import com.recruitease.backend.dto.LoginRequest;
import com.recruitease.backend.dto.RegisterRequest;
import com.recruitease.backend.service.AuthService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(
            @RequestBody RegisterRequest request){

        try{
            return ResponseEntity.ok(
                    authService.register(request)
            );
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest request) {

        try{
            return ResponseEntity.ok(
                    authService.login(request)
            );
        } catch (Exception e) {
            return ResponseEntity.status(401).body("Invalid email or Password");
        }
    }
}
