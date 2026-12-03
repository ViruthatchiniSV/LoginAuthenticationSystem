
package com.example.authsystem.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/user")
public class UserController {

    // Protected profile API
    @GetMapping("/profile")
    public ResponseEntity<?> getProfile(Authentication authentication) {

        String email = authentication.getName();

        return ResponseEntity.ok(
                Map.of(
                        "message", "Profile accessed successfully",
                        "email", email
                )
        );
    }
}
