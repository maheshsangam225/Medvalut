package com.example.demo.Controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import com.example.demo.Entity.EmergencyRequest;
import com.example.demo.Service.EmergencyService;

@RestController
@RequestMapping("/api/emergency")
public class EmergencyController {

    private final EmergencyService emergencyService;

    public EmergencyController(EmergencyService emergencyService) {
        this.emergencyService = emergencyService;
    }

    // 🧠 Patient: create new emergency
    @PostMapping("/create")
    public ResponseEntity<EmergencyRequest> createEmergency(
            @RequestHeader("Authorization") String token,
            @RequestBody(required = false) String description) {
        String jwt = token.substring(7);
        EmergencyRequest saved = emergencyService.createEmergency(jwt, description);
        return ResponseEntity.ok(saved);
    }

    // 🩺 Doctor: get all emergencies
    @GetMapping("/all")
    public ResponseEntity<List<EmergencyRequest>> getAllEmergencies() {
        return ResponseEntity.ok(emergencyService.getAllEmergencies());
    }

    // 👩‍⚕ Doctor: update emergency status
    @PutMapping("/{id}/status")
    public ResponseEntity<EmergencyRequest> updateStatus(
            @PathVariable Long id,
            @RequestParam String status,
            @RequestHeader("Authorization") String token) {
        String jwt = token.substring(7);
        return ResponseEntity.ok(emergencyService.updateStatus(id, status, jwt));
    }

    // 🧍‍♂ Patient: view own emergency requests
    @GetMapping("/patient")
    public ResponseEntity<List<EmergencyRequest>> getByPatient(
            @RequestHeader("Authorization") String token) {
        String jwt = token.substring(7);
        return ResponseEntity.ok(emergencyService.getByPatient(jwt));
    }
}