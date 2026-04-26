package com.dentaflow.config;

import org.springframework.boot.context.properties.ConfigurationProperties;

@ConfigurationProperties(prefix = "whatsapp")
public record WhatsAppConfig(
        boolean enabled,
        String apiVersion,
        String phoneNumberId,
        String accessToken,
        String clinicName
) {
}
