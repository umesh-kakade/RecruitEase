package com.recruitease.backend.controller;

import com.recruitease.backend.entity.Company;
import com.recruitease.backend.repository.CompanyRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin/companies")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
public class CompanyController {

    private final CompanyRepository companyRepository;

    @PostMapping
    public Company addCompany(@RequestBody Company company) {

        return companyRepository.save(company);
    }

    @GetMapping
    public List<Company> getCompanies() {

        return companyRepository.findAll();
    }

    @PutMapping("/{id}")
    public Company updateCompany(
            @PathVariable Long id,
            @RequestBody Company updatedCompany) {

        Company company = companyRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Company not found"
                ));

        company.setCompanyName(updatedCompany.getCompanyName());
        company.setLocation(updatedCompany.getLocation());
        company.setWebsite(updatedCompany.getWebsite());
        company.setDescription(updatedCompany.getDescription());

        return companyRepository.save(company);
    }

    @DeleteMapping("/{id}")
    public Map<String, String> deleteCompany(@PathVariable Long id) {

        Company company = companyRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Company not found"
                ));

        companyRepository.delete(company);

        return Map.of("message", "Company deleted successfully");
    }
}
