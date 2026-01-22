package com.grocerry.security.service;


import com.grocerry.security.domain.Role;
import com.grocerry.security.domain.User;
import com.grocerry.security.dto.AuthResponse;
import com.grocerry.security.dto.LoginRequest;
import com.grocerry.security.dto.SignupRequest;
import com.grocerry.security.repository.RoleRepository;
import com.grocerry.security.repository.UserRepository;
import com.grocerry.security.security.CustomUserDetails;
import com.grocerry.security.security.JwtService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Set;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;

    public void signup(SignupRequest signupRequest) {

        if (userRepository.existsByUserName(signupRequest.getUserName())) {
            throw new IllegalArgumentException("username already exist");
        }
        if (userRepository.existsByEmail(signupRequest.getEmail())) {
            throw new IllegalArgumentException("Email already exists");
        }

        Role userRole = roleRepository.findByName("ROLE_USER")
                .orElseGet(() -> roleRepository.save(Role.builder().name("ROLE_USER").build()));


        User user = User.builder()
                .userName(signupRequest.getUserName())
                .email(signupRequest.getEmail())
                .password(passwordEncoder.encode(signupRequest.getPassword()))
                .roles(Set.of(userRole))
                .enabled(true)
                .locked(false)
                .build();

        userRepository.save(user);
    }

    public AuthResponse login(LoginRequest request) {
        Authentication auth = authenticationManager.authenticate(new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword()));
        var principal = (CustomUserDetails) auth.getPrincipal();
        var roles = principal.getAuthorities().stream().map(a -> a.getAuthority()).collect(Collectors.toSet());
        String token = jwtService.generateToken(principal.getUsername(), roles);
        long expiresIn = 60 * 60; // seconds
        return new AuthResponse(token, "Bearer", expiresIn, roles);
    }
}
