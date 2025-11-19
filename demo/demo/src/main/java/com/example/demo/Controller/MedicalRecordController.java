package com.example.demo.Controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import com.example.demo.DTO.MedicalRecordRequestDTO;
import com.example.demo.Service.MedicalRecordService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/medical-record")
@RequiredArgsConstructor
public class MedicalRecordController {

    public MedicalRecordController(MedicalRecordService recordService) {
		this.recordService = recordService;
	}

	private final MedicalRecordService recordService;

    // Patient creates own record (multipart)
    @PostMapping(
        value = "/patient/create",
        consumes = "multipart/form-data"
    )
    public ResponseEntity<?> createOwnRecord(
            @RequestPart("data") MedicalRecordRequestDTO dto,
            @RequestPart(value = "files", required = false) MultipartFile[] files,
            @RequestHeader("Authorization") String token) {

        String jwt = token.substring(7);
        return ResponseEntity.ok(recordService.createRecordForPatient(dto, files, jwt));
    }

    // Doctor creates via appointment
    @PostMapping(
        value = "/doctor/create/{appointmentId}",
        consumes = "multipart/form-data"
    )
    public ResponseEntity<?> createByDoctor(
            @PathVariable Long appointmentId,
            @RequestPart("data") MedicalRecordRequestDTO dto,
            @RequestPart(value = "files", required = false) MultipartFile[] files,
            @RequestHeader("Authorization") String token) {

        String jwt = token.substring(7);
        return ResponseEntity.ok(recordService.createRecordForDoctor(appointmentId, dto, files, jwt));
    }

    @GetMapping("/patient")
    public ResponseEntity<?> getPatientRecords(@RequestHeader("Authorization") String token) {
        String jwt = token.substring(7);
        return ResponseEntity.ok(recordService.getRecordsForPatient(jwt));
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getRecordById(@PathVariable Long id) {
        return ResponseEntity.ok(recordService.getRecordById(id));
    }

}