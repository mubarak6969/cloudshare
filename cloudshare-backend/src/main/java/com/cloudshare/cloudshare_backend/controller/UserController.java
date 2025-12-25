package com.cloudshare.cloudshare_backend.controller;

import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class UserController {

    @GetMapping("/api/me")
    public String getCurrentUser(
            @AuthenticationPrincipal Jwt jwt
    ) {
        String clerkUserId = jwt.getSubject();
        return "Authenticated Clerk User ID: " + clerkUserId;
    }
}
