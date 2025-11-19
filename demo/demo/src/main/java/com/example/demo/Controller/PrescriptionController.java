package com.example.demo.Controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import com.example.demo.DTO.PrescriptionRequestDTO;
import com.example.demo.Entity.Doctor;
import com.example.demo.Entity.Patient;
import com.example.demo.Entity.Prescription;
import com.example.demo.Repository.DoctorRepository;
import com.example.demo.Repository.PatientRepository;
import com.example.demo.Service.JwtService;
import com.example.demo.Service.PrescriptionService;

import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/prescriptions")
@RequiredArgsConstructor
public class PrescriptionController {

    public PrescriptionController(PrescriptionService prescriptionService, JwtService jwtService,
			DoctorRepository doctorRepo, PatientRepository patientRepo) {
		this.prescriptionService = prescriptionService;
		this.jwtService = jwtService;
		this.doctorRepo = doctorRepo;
		this.patientRepo = patientRepo;
	}

	private final PrescriptionService prescriptionService;
    private final JwtService jwtService;  
    private final DoctorRepository doctorRepo;
    private final PatientRepository patientRepo;

    // -----------------------------------------
    //  1️⃣ DOCTOR CREATES PRESCRIPTION
    // -----------------------------------------
    @PostMapping("/create/{appointmentId}")
    public ResponseEntity<?> createPrescription(
            @PathVariable Long appointmentId,
            @RequestBody PrescriptionRequestDTO dto,
            HttpServletRequest request) {

        String token = extractToken(request);
        String email = jwtService.getUserNameFromJwt(token);

        Doctor doctor = doctorRepo.findByEmail(email)
                .orElse(null);

        if (doctor == null) {
            return ResponseEntity.status(403).body("Only doctors can create prescriptions");
        }

        Prescription p = prescriptionService.createPrescription(appointmentId, dto);
        return ResponseEntity.ok(p);
    }

    // -----------------------------------------
    //  2️⃣ Upload prescription PDF / Image
    // -----------------------------------------
    @PostMapping("/upload/{prescriptionId}")
    public ResponseEntity<?> uploadDocument(
            @PathVariable Long prescriptionId,
            @RequestParam("file") MultipartFile file) {

        if (file.isEmpty()) {
            return ResponseEntity.badRequest().body("File cannot be empty");
        }

        return ResponseEntity.ok(prescriptionService.uploadDocument(prescriptionId, file));
    }

    // -----------------------------------------
    //  3️⃣ PATIENT: view my prescriptions
    // -----------------------------------------
    @GetMapping("/patient")
    public ResponseEntity<?> getPatientPrescriptions(HttpServletRequest request) {

        String token = extractToken(request);
        String email = jwtService.getUserNameFromJwt(token);

        Patient patient = patientRepo.findByEmail(email).orElse(null);
        if (patient == null) {
            return ResponseEntity.status(403).body("Only patients can view their prescriptions");
        }

        List<Prescription> prescriptions =
                prescriptionService.getPrescriptionsForPatient(patient.getId());

        return ResponseEntity.ok(prescriptions);
    }

    // -----------------------------------------
    //  4️⃣ DOCTOR: view prescriptions I wrote
    // -----------------------------------------
    @GetMapping("/doctor")
    public ResponseEntity<?> getDoctorPrescriptions(HttpServletRequest request) {

        String token = extractToken(request);
        String email = jwtService.getUserNameFromJwt(token);

        Doctor doctor = doctorRepo.findByEmail(email).orElse(null);
        if (doctor == null) {
            return ResponseEntity.status(403).body("Only doctors can view doctor prescriptions");
        }

        List<Prescription> prescriptions =
                prescriptionService.getPrescriptionsForDoctor(doctor.getId());

        return ResponseEntity.ok(prescriptions);
    }

    // -----------------------------------------
    //  Helper: Extract Bearer token
    // -----------------------------------------
    private String extractToken(HttpServletRequest request) {
        String bearer = request.getHeader("Authorization");
        if (bearer != null && bearer.startsWith("Bearer ")) {
            return bearer.substring(7);
        }
        return null;
    }
}