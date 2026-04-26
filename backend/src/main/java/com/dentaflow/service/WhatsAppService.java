package com.dentaflow.service;

import com.dentaflow.config.WhatsAppConfig;
import com.dentaflow.model.Appointment;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClientException;
import org.springframework.web.client.RestTemplate;

import java.time.format.DateTimeFormatter;
import java.util.Map;

@Service
public class WhatsAppService {

    private static final Logger log = LoggerFactory.getLogger(WhatsAppService.class);
    private static final DateTimeFormatter DATE_FORMAT = DateTimeFormatter.ofPattern("dd MMM yyyy");
    private static final DateTimeFormatter TIME_FORMAT = DateTimeFormatter.ofPattern("hh:mm a");

    private final WhatsAppConfig config;
    private final RestTemplate restTemplate = new RestTemplate();

    public WhatsAppService(WhatsAppConfig config) {
        this.config = config;
    }

    public void sendConfirmation(Appointment appointment) {
        String message = "Namaste %s ji! 🦷 Aapki appointment confirm ho gayi hai.%n📅 %s ⏰ %s%nTreatment: %s%n%nKoi sawaal? Reply karein!%n📍 %s"
                .formatted(
                        appointment.getPatient().getName(),
                        appointment.getDate().format(DATE_FORMAT),
                        appointment.getTime().format(TIME_FORMAT),
                        appointment.getTreatmentType(),
                        config.clinicName()
                );
        sendText(appointment.getPatient().getPhone(), message);
    }

    public void send24hReminder(Appointment appointment) {
        String message = "Reminder: %s ji, kal aapki appointment hai!%n⏰ %s - %s%n%nConfirm karne ke liye YES reply karein."
                .formatted(
                        appointment.getPatient().getName(),
                        appointment.getTime().format(TIME_FORMAT),
                        appointment.getTreatmentType()
                );
        sendText(appointment.getPatient().getPhone(), message);
    }

    public void send2hReminder(Appointment appointment) {
        String message = "%s ji, aaj %s par aapki appointment hai. Hum intezaar kar rahe hain! 😊"
                .formatted(appointment.getPatient().getName(), appointment.getTime().format(TIME_FORMAT));
        sendText(appointment.getPatient().getPhone(), message);
    }

    private void sendText(String phone, String message) {
        if (!config.enabled()) {
            log.info("WhatsApp disabled. Would send to {}: {}", phone, message);
            return;
        }

        String url = "https://graph.facebook.com/%s/%s/messages"
                .formatted(config.apiVersion(), config.phoneNumberId());
        HttpHeaders headers = new HttpHeaders();
        headers.setBearerAuth(config.accessToken());
        headers.setContentType(MediaType.APPLICATION_JSON);

        Map<String, Object> body = Map.of(
                "messaging_product", "whatsapp",
                "to", normalizePhone(phone),
                "type", "text",
                "text", Map.of("preview_url", false, "body", message)
        );

        try {
            restTemplate.postForEntity(url, new HttpEntity<>(body, headers), String.class);
        } catch (RestClientException ex) {
            log.error("WhatsApp send failed for {}", phone, ex);
        }
    }

    private String normalizePhone(String phone) {
        return phone.replaceAll("[^0-9]", "");
    }
}
