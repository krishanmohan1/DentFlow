package com.dentaflow.service;

import com.dentaflow.model.Appointment;
import com.dentaflow.model.AppointmentStatus;
import com.dentaflow.repository.AppointmentRepository;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class ReminderScheduler {

    private static final List<AppointmentStatus> ACTIVE_STATUSES = List.of(
            AppointmentStatus.PENDING,
            AppointmentStatus.CONFIRMED
    );

    private final AppointmentRepository appointmentRepository;
    private final WhatsAppService whatsAppService;

    public ReminderScheduler(AppointmentRepository appointmentRepository, WhatsAppService whatsAppService) {
        this.appointmentRepository = appointmentRepository;
        this.whatsAppService = whatsAppService;
    }

    @Transactional
    @Scheduled(fixedDelayString = "PT15M")
    public void send24hReminders() {
        LocalDateTime target = LocalDateTime.now().plusHours(24);
        appointmentRepository.findByStatusInAndDateBetween(
                        ACTIVE_STATUSES,
                        target.toLocalDate().minusDays(1),
                        target.toLocalDate().plusDays(1)
                )
                .stream()
                .filter(a -> a.getReminder24hSentAt() == null)
                .filter(a -> isWithinWindow(a, target, 20))
                .forEach(a -> {
                    whatsAppService.send24hReminder(a);
                    a.setReminder24hSentAt(LocalDateTime.now());
                });
    }

    @Transactional
    @Scheduled(fixedDelayString = "PT10M")
    public void send2hReminders() {
        LocalDateTime target = LocalDateTime.now().plusHours(2);
        appointmentRepository.findByStatusInAndDateBetween(
                        ACTIVE_STATUSES,
                        target.toLocalDate().minusDays(1),
                        target.toLocalDate().plusDays(1)
                )
                .stream()
                .filter(a -> a.getReminder2hSentAt() == null)
                .filter(a -> isWithinWindow(a, target, 15))
                .forEach(a -> {
                    whatsAppService.send2hReminder(a);
                    a.setReminder2hSentAt(LocalDateTime.now());
                });
    }

    private boolean isWithinWindow(Appointment appointment, LocalDateTime target, long minutes) {
        LocalDateTime appointmentAt = LocalDateTime.of(appointment.getDate(), appointment.getTime());
        long diff = Math.abs(java.time.Duration.between(appointmentAt, target).toMinutes());
        return diff <= minutes;
    }
}
