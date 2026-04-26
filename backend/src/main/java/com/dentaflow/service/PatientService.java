package com.dentaflow.service;

import com.dentaflow.dto.PatientDTO;
import com.dentaflow.model.Patient;
import com.dentaflow.repository.PatientRepository;
import jakarta.persistence.EntityNotFoundException;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class PatientService {

    private final PatientRepository patientRepository;

    public PatientService(PatientRepository patientRepository) {
        this.patientRepository = patientRepository;
    }

    @Transactional(readOnly = true)
    public Page<PatientDTO> search(String query, Pageable pageable) {
        Page<Patient> page = (query == null || query.isBlank())
                ? patientRepository.findAll(pageable)
                : patientRepository.findByNameContainingIgnoreCaseOrPhoneContaining(query.trim(), query.trim(), pageable);
        return page.map(this::toDto);
    }

    @Transactional(readOnly = true)
    public PatientDTO get(Long id) {
        return toDto(find(id));
    }

    @Transactional
    public PatientDTO create(PatientDTO dto) {
        Patient patient = new Patient();
        apply(patient, dto);
        return toDto(patientRepository.save(patient));
    }

    @Transactional
    public PatientDTO update(Long id, PatientDTO dto) {
        Patient patient = find(id);
        apply(patient, dto);
        return toDto(patient);
    }

    @Transactional
    public void delete(Long id) {
        patientRepository.delete(find(id));
    }

    Patient find(Long id) {
        return patientRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("Patient not found: " + id));
    }

    PatientDTO toDto(Patient patient) {
        return new PatientDTO(
                patient.getId(),
                patient.getName(),
                patient.getPhone(),
                patient.getEmail(),
                patient.getAddress(),
                patient.getDob(),
                patient.getBloodGroup(),
                patient.getCreatedAt()
        );
    }

    private void apply(Patient patient, PatientDTO dto) {
        patient.setName(dto.name().trim());
        patient.setPhone(dto.phone().trim());
        patient.setEmail(blankToNull(dto.email()));
        patient.setAddress(blankToNull(dto.address()));
        patient.setDob(dto.dob());
        patient.setBloodGroup(blankToNull(dto.bloodGroup()));
    }

    private String blankToNull(String value) {
        return value == null || value.isBlank() ? null : value.trim();
    }
}
