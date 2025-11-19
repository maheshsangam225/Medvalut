package com.example.demo.Controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.Entity.MedicalRecord;
import com.example.demo.Entity.Patient;
import com.example.demo.Repository.MedicalRecordRepository;
import com.example.demo.Repository.PatientRepository;
import com.example.demo.Service.JwtService;

@RestController
@RequestMapping("/api/patients")
public class PatientController {

    private final PatientRepository patientRepository;
    private final JwtService jwtService;
    private final MedicalRecordRepository medicalRepo;

    public PatientController(PatientRepository patientRepository, JwtService jwtService, MedicalRecordRepository medicalRepo) {
        this.patientRepository = patientRepository;
        this.jwtService = jwtService;
        this.medicalRepo = medicalRepo;
    }

    @GetMapping("/profile")
    public ResponseEntity<?> getPatientProfile(@RequestHeader("Authorization") String token) {
        try {
            String jwt = token.substring(7);
            String email = jwtService.getUserNameFromJwt(jwt);
            Patient patient = patientRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Patient not found"));
            return new ResponseEntity<>(patient, HttpStatus.OK);
        } catch (Exception e) {
            return new ResponseEntity<>(e.getMessage(), HttpStatus.BAD_REQUEST);
        }
    }
    @PutMapping("/update")
    public ResponseEntity<?> updatePatient(@RequestBody Patient updatedPatient, @RequestHeader("Authorization") String token) {
        String email = jwtService.getUserNameFromJwt(token.substring(7));
        Patient existing = patientRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Patient not found"));

        existing.setFirstName(updatedPatient.getFirstName());
        existing.setLastName(updatedPatient.getLastName());
        existing.setGender(updatedPatient.getGender());
        existing.setDateOfBirth(updatedPatient.getDateOfBirth());
        existing.setAddress(updatedPatient.getAddress());
        existing.setPhoneNumber(updatedPatient.getPhoneNumber());
        existing.setEmergencyContact(updatedPatient.getEmergencyContact());

        patientRepository.save(existing);
        return ResponseEntity.ok(existing);
        
    }
    @GetMapping("/health/patient")
    public ResponseEntity<?> getHealthRecord(@RequestHeader("Authorization") String token) {
        String email = jwtService.getUserNameFromJwt(token.substring(7));
        Patient patient = patientRepository.findByEmail(email).orElseThrow();
        MedicalRecord record = medicalRepo.findByPatient(patient)
                .orElseThrow(() -> new RuntimeException("Health record not found"));
        return ResponseEntity.ok(record);
    }
}