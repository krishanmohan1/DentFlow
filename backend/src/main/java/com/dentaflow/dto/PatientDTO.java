package com.dentaflow.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

import java.time.LocalDate;
import java.time.LocalDateTime;

public record PatientDTO(
        Long id,
        @NotBlank @Size(max = 140) String name,
        @NotBlank @Pattern(regexp = "^[0-9+\\-\\s]{8,20}$") String phone,
        @Email @Size(max = 160) String email,
        @Size(max = 500) String address,
        LocalDate dob,
        @Size(max = 8) String bloodGroup,
        LocalDateTime createdAt
) {
}
