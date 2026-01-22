package com.grocerry.security.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

import java.util.Set;

@Getter
@Setter
@AllArgsConstructor
public class AuthResponse {

    private String accessToken;
    private String tokenType; // Bearer
    private long expiresIn; // seconds
    private Set<String> roles;
}
