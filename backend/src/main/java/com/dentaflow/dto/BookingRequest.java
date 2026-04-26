package com.dentaflow.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

import java.time.LocalDate;
import java.time.LocalTime;

public record BookingRequest(
        @NotBlank @Size(max = 140) String name,
        @NotBlank @Pattern(regexp = "^[0-9+\\-\\s]{8,20}$") String phone,
        @NotNull LocalDate date,
        @NotNull LocalTime time,
        @NotBlank @Size(max = 120) String treatmentType
) {
}
