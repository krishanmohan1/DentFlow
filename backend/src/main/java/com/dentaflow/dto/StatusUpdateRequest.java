package com.dentaflow.dto;

import com.dentaflow.model.AppointmentStatus;
import jakarta.validation.constraints.NotNull;

import java.math.BigDecimal;

public record StatusUpdateRequest(@NotNull AppointmentStatus status, BigDecimal revenue) {
}
