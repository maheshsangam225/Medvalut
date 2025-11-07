package com.example.demo.Controller;

import com.example.demo.Entity.Doctor;
import com.example.demo.Entity.Patient;
import com.example.demo.Entity.User;
import com.example.demo.Service.ProfileService; // You will need to create this service
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/profile")

public class ProfileController {
    
    // You must create a service to handle the update logic
    private final ProfileService profileService;

    // Inject the new service
    public ProfileController(ProfileService profileService) {
        this.profileService = profileService;
    }

    @GetMapping("/me")
    @PreAuthorize("hasAnyRole('DOCTOR','PATIENT')")
    public ResponseEntity<?> getMyProfile(Authentication authentication) {
        Object principal = authentication.getPrincipal();
        if (principal instanceof User) {
            return ResponseEntity.ok(principal);
        }
        return ResponseEntity.status(401).body("User not authenticated");
    }

    // --- ADD THIS NEW METHOD ---
    @PutMapping("/me")
    @PreAuthorize("hasAnyRole('DOCTOR','PATIENT')")
    public ResponseEntity<?> updateMyProfile(Authentication authentication, @RequestBody Map<String, Object> updates) {
        try {
            // Get the currently logged-in user
            User currentUser = (User) authentication.getPrincipal();
            
            // Delegate the update logic to a service
            // The service will check if it's a Patient or Doctor and update accordingly
            User updatedUser = profileService.updateProfile(currentUser, updates);
            
            return ResponseEntity.ok(updatedUser);

        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error updating profile: " + e.getMessage());
        }
    }
}