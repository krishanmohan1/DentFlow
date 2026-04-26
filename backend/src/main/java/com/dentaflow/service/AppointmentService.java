package com.dentaflow.service;

import com.dentaflow.dto.AppointmentDTO;
import com.dentaflow.dto.BookingRequest;
import com.dentaflow.dto.DashboardStatsDTO;
import com.dentaflow.dto.StatusUpdateRequest;
import com.dentaflow.model.Appointment;
import com.dentaflow.model.AppointmentStatus;
import com.dentaflow.model.Patient;
import com.dentaflow.repository.AppointmentRepository;
import com.dentaflow.repository.PatientRepository;
import jakarta.persistence.EntityNotFoundException;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.YearMonth;
import java.util.List;

@Service
public class AppointmentService {

    private final AppointmentRepository appointmentRepository;
    private final PatientRepository patientRepository;
    private final PatientService patientService;
    private final WhatsAppService whatsAppService;

    public AppointmentService(AppointmentRepository appointmentRepository,
                              PatientRepository patientRepository,
                              PatientService patientService,
                              WhatsAppService whatsAppService) {
        this.appointmentRepository = appointmentRepository;
        this.patientRepository = patientRepository;
        this.patientService = patientService;
        this.whatsAppService = whatsAppService;
    }

    @Transactional
    public AppointmentDTO create(AppointmentDTO dto) {
        Patient patient = patientService.find(dto.patientId());
        Appointment appointment = createAppointment(patient, dto.date(), dto.time(), dto.treatmentType(), dto.notes());
        appointment.setRevenue(dto.revenue() == null ? BigDecimal.ZERO : dto.revenue());
        Appointment saved = saveWithSlotGuard(appointment);
        whatsAppService.sendConfirmation(saved);
        saved.setConfirmationSentAt(java.time.LocalDateTime.now());
        return toDto(saved);
    }

    @Transactional
    public AppointmentDTO publicBooking(BookingRequest request) {
        Patient patient = patientRepository.findFirstByPhone(request.phone().trim())
                .orElseGet(() -> {
                    Patient created = new Patient();
                    created.setName(request.name().trim());
                    created.setPhone(request.phone().trim());
                    return patientRepository.save(created);
                });
        patient.setName(request.name().trim());

        Appointment saved = saveWithSlotGuard(createAppointment(
                patient,
                request.date(),
                request.time(),
                request.treatmentType(),
                "Public booking form"
        ));
        whatsAppService.sendConfirmation(saved);
        saved.setConfirmationSentAt(java.time.LocalDateTime.now());
        return toDto(saved);
    }

    @Transactional(readOnly = true)
    public List<AppointmentDTO> list(LocalDate date, AppointmentStatus status) {
        LocalDate queryDate = date == null ? LocalDate.now() : date;
        List<Appointment> appointments = status == null
                ? appointmentRepository.findByDateOrderByTimeAsc(queryDate)
                : appointmentRepository.findByDateAndStatusOrderByTimeAsc(queryDate, status);
        return appointments.stream().map(this::toDto).toList();
    }

    @Transactional
    public AppointmentDTO updateStatus(Long id, StatusUpdateRequest request) {
        Appointment appointment = find(id);
        appointment.setStatus(request.status());
        if (request.revenue() != null) {
            appointment.setRevenue(request.revenue());
        }
        return toDto(appointment);
    }

    @Transactional(readOnly = true)
    public DashboardStatsDTO dashboard() {
        LocalDate today = LocalDate.now();
        YearMonth month = YearMonth.from(today);
        long done = appointmentRepository.countByStatus(AppointmentStatus.DONE);
        long cancelled = appointmentRepository.countByStatus(AppointmentStatus.CANCELLED);
        double noShow = done + cancelled == 0 ? 0 : (cancelled * 100.0) / (done + cancelled);

        List<AppointmentDTO> todaySchedule = appointmentRepository.findByDateOrderByTimeAsc(today)
                .stream()
                .map(this::toDto)
                .toList();
        List<AppointmentDTO> recentBookings = appointmentRepository
                .findByCreatedAtAfterOrderByCreatedAtDesc(today.minusDays(14).atStartOfDay(), PageRequest.of(0, 8))
                .stream()
                .map(this::toDto)
                .toList();

        long bookings = appointmentRepository.countByStatusIn(List.of(
                AppointmentStatus.PENDING,
                AppointmentStatus.CONFIRMED,
                AppointmentStatus.DONE,
                AppointmentStatus.CANCELLED
        ));

        return new DashboardStatsDTO(
                appointmentRepository.countByDate(today),
                patientRepository.count(),
                Math.round(noShow * 10.0) / 10.0,
                appointmentRepository.monthlyRevenue(month.atDay(1), month.atEndOfMonth()),
                bookings,
                bookings,
                done,
                todaySchedule,
                recentBookings
        );
    }

    Appointment find(Long id) {
        return appointmentRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("Appointment not found: " + id));
    }

    AppointmentDTO toDto(Appointment appointment) {
        Patient patient = appointment.getPatient();
        return new AppointmentDTO(
                appointment.getId(),
                patient.getId(),
                patient.getName(),
                patient.getPhone(),
                appointment.getDate(),
                appointment.getTime(),
                appointment.getTreatmentType(),
                appointment.getStatus(),
                appointment.getNotes(),
                appointment.getRevenue(),
                appointment.getCreatedAt()
        );
    }

    private Appointment createAppointment(Patient patient, java.time.LocalDate date, java.time.LocalTime time, String treatmentType, String notes) {
        if (appointmentRepository.existsByDateAndTime(date, time)) {
            throw new IllegalArgumentException("This appointment slot is already booked.");
        }
        Appointment appointment = new Appointment();
        appointment.setPatient(patient);
        appointment.setDate(date);
        appointment.setTime(time);
        appointment.setTreatmentType(treatmentType.trim());
        appointment.setStatus(AppointmentStatus.CONFIRMED);
        appointment.setNotes(notes);
        return appointment;
    }

    private Appointment saveWithSlotGuard(Appointment appointment) {
        try {
            return appointmentRepository.save(appointment);
        } catch (DataIntegrityViolationException ex) {
            throw new IllegalArgumentException("This appointment slot is already booked.");
        }
    }
}
