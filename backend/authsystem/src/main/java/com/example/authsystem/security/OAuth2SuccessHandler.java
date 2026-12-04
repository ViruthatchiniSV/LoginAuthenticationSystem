
package com.example.authsystem.security;

import com.example.authsystem.entity.User;
import com.example.authsystem.repository.UserRepository;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

import org.springframework.security.core.Authentication;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.security.web.authentication.AuthenticationSuccessHandler;
import org.springframework.stereotype.Component;

import java.io.IOException;

@Component
public class OAuth2SuccessHandler implements AuthenticationSuccessHandler {

    private final UserRepository userRepository;
    private final JwtService jwtService;

    public OAuth2SuccessHandler(
            UserRepository userRepository,
            JwtService jwtService) {
        this.userRepository = userRepository;
        this.jwtService = jwtService;
    }

    @Override
    public void onAuthenticationSuccess(
            HttpServletRequest request,
            HttpServletResponse response,
            Authentication authentication) throws IOException {

        System.out.println("GOOGLE LOGIN SUCCESS");

        OAuth2User googleUser =
                (OAuth2User) authentication.getPrincipal();

        String email = googleUser.getAttribute("email");
        String name = googleUser.getAttribute("name");
        String googleId = googleUser.getAttribute("sub");
        Boolean emailVerified =
                googleUser.getAttribute("email_verified");

        System.out.println("Email: " + email);
        System.out.println("Name: " + name);
        System.out.println("Google ID: " + googleId);
        System.out.println("Email Verified: " + emailVerified);

        if (email == null || googleId == null
                || !Boolean.TRUE.equals(emailVerified)) {
            response.sendError(
                    HttpServletResponse.SC_UNAUTHORIZED,
                    "Google email could not be verified"
            );
            return;
        }

        User user = userRepository.findByEmail(email)
                .orElseGet(User::new);

        user.setName(name);
        user.setEmail(email);
        user.setProvider("GOOGLE");
        user.setProviderId(googleId);

        if (user.getRole() == null) {
            user.setRole("USER");
        }

        userRepository.save(user);

        String token = jwtService.generateToken(email);

        response.sendRedirect(
                "http://localhost:5173/oauth2/success#token=" + token
        );
    }
}
