package com.dentaflow.dto;

public record AuthResponse(String token, String tokenType, long expiresInMinutes) {
}
