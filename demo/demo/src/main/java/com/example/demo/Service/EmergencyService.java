package com.example.demo.Service;

import java.util.List;

import org.springframework.stereotype.Service;
import com.example.demo.Entity.*;
import com.example.demo.Enum.Status;
import com.example.demo.Repository.*;


@Service
public class EmergencyService {

    private final EmergencyRepository emergencyRepo;
    private final JwtService jwtService;
    private final PatientRepository patientRepo;
    private final DoctorRepository doctorRepo;

    public EmergencyService(EmergencyRepository emergencyRepo, JwtService jwtService, 
                            PatientRepository patientRepo, DoctorRepository doctorRepo) {
        this.emergencyRepo = emergencyRepo;
        this.jwtService = jwtService;
        this.patientRepo = patientRepo;
        this.doctorRepo = doctorRepo;
    }

    // 🧍 Patient creates request
    public EmergencyRequest createEmergency(String jwt, String description) {
        String email = jwtService.getUserNameFromJwt(jwt);
        Patient patient = patientRepo.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Patient not found"));
        EmergencyRequest req = new EmergencyRequest();
        req.setPatient(patient);
        req.setDescription(description);
        req.setStatus(Status.PENDING);
        return emergencyRepo.save(req);
    }

    // 👩‍⚕ Doctor: view all emergencies
    public List<EmergencyRequest> getAllEmergencies() {
        return emergencyRepo.findAll();
    }

    // 👩‍⚕ Doctor: update emergency status
    public EmergencyRequest updateStatus(Long id, String status, String jwt) {
        EmergencyRequest req = emergencyRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Emergency not found"));

        // Ownership logic
        if (req.getStatus() == Status.PENDING && "RESPONDED".equalsIgnoreCase(status)) {
            String email = jwtService.getUserNameFromJwt(jwt);
            Doctor doctor = doctorRepo.findByEmail(email)
                    .orElseThrow(() -> new RuntimeException("Doctor not found"));
            req.setRespondedBy(doctor);
            req.setStatus(Status.RESPONDED);
        } else if (req.getStatus() == Status.RESPONDED && "RESOLVED".equalsIgnoreCase(status)) {
            req.setStatus(Status.RESOLVED);
        } else {
            throw new RuntimeException("Invalid status transition");
        }

        return emergencyRepo.save(req);
    }

    // 🧍‍♂ Patient: view own emergencies
    public List<EmergencyRequest> getByPatient(String jwt) {
        String email = jwtService.getUserNameFromJwt(jwt);
        Patient patient = patientRepo.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Patient not found"));
        return emergencyRepo.findByPatient(patient);
    }
}