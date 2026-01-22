package com.grocerry.security.security;

import io.jsonwebtoken.JwtException;
import jakarta.servlet.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.util.StringUtils;
import org.springframework.web.filter.OncePerRequestFilter;
import org.springframework.lang.NonNull;

import java.io.IOException;

@Component
public class JwtAuthenticationFilter extends OncePerRequestFilter {

    private final JwtService jwtService;
    private final CustomUserDetailsService customUserDetailsService;

    public JwtAuthenticationFilter(JwtService jwtService, CustomUserDetailsService customUserDetailsService){
        this.jwtService = jwtService;
        this.customUserDetailsService = customUserDetailsService;
    }

//    @Override
//    public void doFilter(ServletRequest servletRequest, ServletResponse servletResponse, FilterChain filterChain) throws IOException, ServletException {
//
//        HttpServletRequest http =  (HttpServletRequest) servletRequest;
//        String header = http.getHeader("Authorization");
//
//        if(StringUtils.hasText(header) && header.startsWith("Bearer ")){
//            String token = header.substring(7).trim();
//            try{
//                var jws = jwtService.parse(token);
//                String username = jws.getBody().getSubject();
//                var userDetails = customUserDetailsService.loadUserByUsername(username);
//                var auth = new UsernamePasswordAuthenticationToken(
//                        userDetails , null, userDetails.getAuthorities()
//                );
//                auth.setDetails(new WebAuthenticationDetailsSource().buildDetails(http));
//                SecurityContextHolder.getContext().setAuthentication(auth);
//            }catch (Exception e){
//                System.err.println("JWT validation failed: " + e.getMessage());
//
//            }
//        }
//        filterChain.doFilter(servletRequest, servletResponse);
//    }

    @Override
    protected void doFilterInternal(@NonNull HttpServletRequest request,
                                    @NonNull HttpServletResponse response,
                                    @NonNull FilterChain filterChain) throws ServletException, IOException {

        String header = request.getHeader("Authorization");
        System.out.println("Authorization header: " + header);


        if (StringUtils.hasText(header) && header.startsWith("Bearer ")) {
            String token = header.substring(7).trim();
            System.out.println("Extracted token: " + token);

            try {
                int dotCount = countDots(token);
                if (dotCount != 2) {
                    System.err.println("JWT validation failed: JWT strings must contain exactly 2 period characters. Found: " + dotCount);
                    response.sendError(HttpServletResponse.SC_UNAUTHORIZED, "Malformed JWT");
                    return;
                }
                var jws = jwtService.parse(token);
                String username = jws.getBody().getSubject();

                var userDetails = customUserDetailsService.loadUserByUsername(username);

                var auth = new UsernamePasswordAuthenticationToken(
                        userDetails, null, userDetails.getAuthorities()
                );
                auth.setDetails(new WebAuthenticationDetailsSource().buildDetails(request));
                SecurityContextHolder.getContext().setAuthentication(auth);

            } catch (JwtException e) {
                System.err.println("JWT validation failed: " + e.getMessage());
                response.sendError(HttpServletResponse.SC_UNAUTHORIZED, "Invalid JWT");
                return;
            }
        }

        filterChain.doFilter(request, response);
    }

    private int countDots(String token) {
        int count = 0;
        for (int i = 0; i < token.length(); i++) {
            if (token.charAt(i) == '.') {
                count++;
            }
        }
        return count;
    }

//    @Override
//    public void destroy() {
//        super.destroy();
//    }
}
