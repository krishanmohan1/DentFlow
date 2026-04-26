package com.dentaflow.dto;

import java.math.BigDecimal;
import java.util.List;

public record DashboardStatsDTO(
        long todayCount,
        long totalPatients,
        double noShowPercent,
        BigDecimal monthlyRevenue,
        long inquiries,
        long bookings,
        long showedUp,
        List<AppointmentDTO> todaySchedule,
        List<AppointmentDTO> recentBookings
) {
}
