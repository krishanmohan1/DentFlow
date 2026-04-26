package com.dentaflow.repository;

import com.dentaflow.model.Appointment;
import com.dentaflow.model.AppointmentStatus;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.Collection;
import java.util.List;

public interface AppointmentRepository extends JpaRepository<Appointment, Long> {
    boolean existsByDateAndTime(LocalDate date, LocalTime time);

    List<Appointment> findByDateOrderByTimeAsc(LocalDate date);

    List<Appointment> findByDateAndStatusOrderByTimeAsc(LocalDate date, AppointmentStatus status);

    List<Appointment> findByStatusInAndDateBetween(Collection<AppointmentStatus> statuses, LocalDate start, LocalDate end);

    List<Appointment> findByCreatedAtAfterOrderByCreatedAtDesc(LocalDateTime since, Pageable pageable);

    long countByDate(LocalDate date);

    long countByStatus(AppointmentStatus status);

    long countByStatusIn(Collection<AppointmentStatus> statuses);

    @Query("select coalesce(sum(a.revenue), 0) from Appointment a where a.status = 'DONE' and a.date between :start and :end")
    BigDecimal monthlyRevenue(@Param("start") LocalDate start, @Param("end") LocalDate end);
}
