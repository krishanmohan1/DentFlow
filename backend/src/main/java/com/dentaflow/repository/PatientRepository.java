package com.dentaflow.repository;

import com.dentaflow.model.Patient;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface PatientRepository extends JpaRepository<Patient, Long> {
    Page<Patient> findByNameContainingIgnoreCaseOrPhoneContaining(String name, String phone, Pageable pageable);

    Optional<Patient> findFirstByPhone(String phone);
}
