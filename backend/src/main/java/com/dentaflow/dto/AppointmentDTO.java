package com.dentaflow.dto;

import com.dentaflow.model.AppointmentStatus;
import jakarta.validation.constraints.FutureOrPresent;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;

public record AppointmentDTO(
        Long id,
        Long patientId,
        String patientName,
        String patientPhone,
        @NotNull @FutureOrPresent LocalDate date,
        @NotNull LocalTime time,
        @NotBlank @Size(max = 120) String treatmentType,
        AppointmentStatus status,
        @Size(max = 1000) String notes,
        BigDecimal revenue,
        LocalDateTime createdAt
) {
}
