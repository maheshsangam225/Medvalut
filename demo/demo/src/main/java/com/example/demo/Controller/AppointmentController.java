package com.example.demo.Controller;
import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.HttpStatusCode;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.Entity.Appointment;
import com.example.demo.Entity.Patient;
import com.example.demo.Enum.Status;
import com.example.demo.Repository.AppointmentRepository;
import com.example.demo.Repository.PatientRepository;
import com.example.demo.Service.AppointmentService;
import com.example.demo.Service.JwtService;

@RestController
@RequestMapping("/api/appointments")
public class AppointmentController {

private final PatientRepository patientRepository;
    
	public AppointmentController(JwtService jwtService, AppointmentService appointmentService, PatientRepository patientRepository) {
		super();
		this.jwtService = jwtService;
		this.appointmentService = appointmentService;
		this.patientRepository = patientRepository;
	}


	private final JwtService jwtService;
	 private final AppointmentService appointmentService;

	 
	@GetMapping("/doctor")
	public ResponseEntity<?> getAppointments(@RequestHeader("Authorization") String token) {
		try {
			String token1 = token.substring(7);
			List<Appointment> appointments = appointmentService.getAppointments(token1);
		
		return new ResponseEntity<>(appointments, HttpStatus.OK);
		}
		catch (Exception e) {
			return new ResponseEntity<>(e.getMessage(),HttpStatus.BAD_REQUEST);
			// TODO: handle exception
		}
		
		
	}
	


@PostMapping("/create")
public ResponseEntity<?> createAppointments(@RequestBody Appointment appointment, @RequestHeader("Authorization") String jwt) {
	try {
		jwt = jwt.substring(7);
		String email = jwtService.getUserNameFromJwt(jwt);
		Patient patient = patientRepository.findByEmail(email).orElseThrow(()-> new RuntimeException("patient not found"));
		appointment.setPatient(patient);
	Appointment createdAppointment = appointmentService.createAppointment(appointment);
	
	return new ResponseEntity<>(createdAppointment,HttpStatus.CREATED);
	}
	catch (Exception e) {
		return new ResponseEntity<>(e.getMessage(),HttpStatus.BAD_REQUEST);
		
	}
}
@GetMapping("/patient")
public  ResponseEntity<?> getAppointmentByPatient(@RequestHeader("Authorization") String token) {
	try {
		String token1 = token.substring(7);
 		List<Appointment> appointments = appointmentService.getAppointmentsByPatient(token1);
		
		return new ResponseEntity<>(appointments, HttpStatus.OK);
	}
	catch (Exception e) {
		return new ResponseEntity<>(e.getMessage(),HttpStatus.BAD_REQUEST);
	
	}
}
@PutMapping("/{id}/status")
public ResponseEntity<?> updateAppointmentStatus(
		@PathVariable Long id,
		@RequestParam("status") Status status,
		@RequestHeader("Authorization") String token
		
		) {
	try {
		String jwt = token.substring(7);
		Appointment appointment = appointmentService.updateAppointmentStatus(id, status, jwt);
		return new ResponseEntity<>(appointment, HttpStatus.OK);
		
	}
	catch (Exception e) {
		return new ResponseEntity<>(e.getMessage(), HttpStatus.BAD_REQUEST);
		// TODO: handle exception
	}
}

}

