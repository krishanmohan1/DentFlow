CREATE DATABASE IF NOT EXISTS dentaflow
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE dentaflow;

CREATE TABLE IF NOT EXISTS patients (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(140) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  email VARCHAR(160),
  address VARCHAR(500),
  dob DATE,
  blood_group VARCHAR(8),
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_patients_name (name),
  INDEX idx_patients_phone (phone)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS appointments (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  patient_id BIGINT NOT NULL,
  appointment_date DATE NOT NULL,
  appointment_time TIME NOT NULL,
  treatment_type VARCHAR(120) NOT NULL,
  status ENUM('PENDING', 'CONFIRMED', 'DONE', 'CANCELLED') NOT NULL DEFAULT 'CONFIRMED',
  notes VARCHAR(1000),
  revenue DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
  confirmation_sent_at DATETIME,
  reminder_24h_sent_at DATETIME,
  reminder_2h_sent_at DATETIME,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_appointments_patient FOREIGN KEY (patient_id) REFERENCES patients(id),
  CONSTRAINT uk_appointments_slot UNIQUE (appointment_date, appointment_time),
  INDEX idx_appointments_date_status (appointment_date, status),
  INDEX idx_appointments_created_at (created_at)
) ENGINE=InnoDB;
