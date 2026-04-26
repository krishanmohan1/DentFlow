package com.dentaflow.controller;

import com.dentaflow.dto.AppointmentDTO;
import com.dentaflow.dto.BookingRequest;
import com.dentaflow.dto.DashboardStatsDTO;
import com.dentaflow.dto.StatusUpdateRequest;
import com.dentaflow.model.AppointmentStatus;
import com.dentaflow.service.AppointmentService;
import jakarta.validation.Valid;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import java.time.LocalDate;
import java.util.List;

@RestController
public class AppointmentController {

    private final AppointmentService appointmentService;

    public AppointmentController(AppointmentService appointmentService) {
        this.appointmentService = appointmentService;
    }

    @PostMapping("/appointments")
    @ResponseStatus(HttpStatus.CREATED)
    public AppointmentDTO create(@Valid @RequestBody AppointmentDTO dto) {
        return appointmentService.create(dto);
    }

    @GetMapping("/appointments")
    public List<AppointmentDTO> list(@RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date,
                                     @RequestParam(required = false) AppointmentStatus status) {
        return appointmentService.list(date, status);
    }

    @PutMapping("/appointments/{id}/status")
    public AppointmentDTO updateStatus(@PathVariable Long id, @Valid @RequestBody StatusUpdateRequest request) {
        return appointmentService.updateStatus(id, request);
    }

    @PostMapping("/bookings")
    @ResponseStatus(HttpStatus.CREATED)
    public AppointmentDTO book(@Valid @RequestBody BookingRequest request) {
        return appointmentService.publicBooking(request);
    }

    @GetMapping("/dashboard")
    public DashboardStatsDTO dashboard() {
        return appointmentService.dashboard();
    }
}
