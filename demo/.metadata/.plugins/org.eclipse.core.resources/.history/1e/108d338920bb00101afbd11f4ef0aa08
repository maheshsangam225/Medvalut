package com.example.demo.Controller;
import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.HttpStatusCode;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.Entity.Appointment;
import com.example.demo.Repository.AppointmentRepository;
import com.example.demo.Service.AppointmentService;
import com.example.demo.Service.JwtService;

@RestController
@RequestMapping("/api/appointments")
public class AppointmentController {


    
	public AppointmentController(JwtService jwtService, AppointmentService appointmentService) {
		super();
		this.jwtService = jwtService;
		this.appointmentService = appointmentService;
		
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
public ResponseEntity<?> createAppointments(@RequestBody Appointment appointment) {
	try {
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
}

