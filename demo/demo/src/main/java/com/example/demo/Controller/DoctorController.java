package com.example.demo.Controller;

import com.example.demo.DemoApplication;
import com.example.demo.Entity.Doctor;
import com.example.demo.Entity.Patient;
import com.example.demo.Entity.User;
import com.example.demo.Repository.DoctorRepository;
import com.example.demo.Service.DoctorService;
import com.example.demo.Service.JwtService;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/doctors")
public class DoctorController {

    private final DemoApplication demoApplication;


    public DoctorController(DoctorService doctorService, JwtService jwtService,DoctorRepository doctorRepository, DemoApplication demoApplication) {
		super();
		this.doctorService = doctorService;
		this.jwtService = jwtService;
		this.doctorRepository = doctorRepository;
		this.demoApplication = demoApplication;
		
	}


	private final DoctorService doctorService;
	private final JwtService jwtService;
	private DoctorRepository doctorRepository;
	
	@GetMapping("/profile")
	public ResponseEntity<?> getDoctorProfile(@RequestHeader("Authorization") String token) {
	   try {
		   String jwt = token.substring(7);
		   String email = jwtService.getUserNameFromJwt(jwt);
		   
		   Doctor doctor = doctorRepository.findByEmail(email).orElseThrow(()->new RuntimeException("doctor not found"));
		   return new ResponseEntity<>(doctor, HttpStatus.OK);
	   }
	   catch (Exception e) {
		   return new ResponseEntity<>(e.getMessage(), HttpStatus.BAD_REQUEST);
		// TODO: handle exception
	}
	}

  
    // This is the new endpoint your JavaScript will call
	
    @GetMapping("/list")
    public ResponseEntity<?> getAllDoctors() {
        List<Doctor> doctors = doctorService.getDoctors();
        return ResponseEntity.ok(doctors);
    }
    @PutMapping("/update")
    public ResponseEntity<?> updatePatient(@RequestBody Doctor  updatedDoctor, @RequestHeader("Authorization") String token) {
        String email = jwtService.getUserNameFromJwt(token.substring(7));
        Doctor existing = doctorRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("doctor  not found"));

        existing.setFirstName(updatedDoctor.getFirstName());
        existing.setLastName(updatedDoctor.getLastName());
        existing.setGender(updatedDoctor.getGender());
        existing.setDateOfBirth(updatedDoctor.getDateOfBirth());
//        existing.setAddress(updatedPatient.getAddress());
//        existing.setPhoneNumber(updatedPatient.getPhoneNumber());
//        existing.setEmergencyContact(updatedPatient.getEmergencyContact());
        existing.setSpecialisation(updatedDoctor.getSpecialisation());
        existing.setLicenseNo(updatedDoctor.getLicenseNo());
        existing.setHospitalName(updatedDoctor.getHospitalName());

        doctorRepository.save(existing);
        return ResponseEntity.ok(existing);
    }
}