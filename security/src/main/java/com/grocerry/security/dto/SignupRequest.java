package com.grocerry.security.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.Setter;

@Setter
@Getter
public class SignupRequest {

    @NotBlank
    @Size(min = 3, max = 20)
    private String userName;

    @Email
    @NotBlank
    private String email;

    @NotBlank
    @Size(min=5, max=15)
    private String password;
}
