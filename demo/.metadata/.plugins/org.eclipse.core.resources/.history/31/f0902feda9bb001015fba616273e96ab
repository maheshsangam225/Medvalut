package com.example.demo.Controller;

import com.example.demo.Entity.Doctor;
import com.example.demo.Entity.User;
import com.example.demo.Repository.DoctorRepository;
import com.example.demo.Service.DoctorService;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/doctors")
public class DoctorController {

    public DoctorController(DoctorService doctorService) {
		super();
		this.doctorService = doctorService;
	}


	private final DoctorService doctorService;

  
    // This is the new endpoint your JavaScript will call
	
    @GetMapping("/list")
    public ResponseEntity<?> getAllDoctors() {
        List<Doctor> doctors = doctorService.getDoctors();
        return ResponseEntity.ok(doctors);
    }
}