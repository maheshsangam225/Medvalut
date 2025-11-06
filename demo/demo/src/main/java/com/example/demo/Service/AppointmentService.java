package com.example.demo.Service;


import java.util.List;
import java.util.Optional;

import javax.management.RuntimeErrorException;

import org.springframework.stereotype.Service;

import com.example.demo.Entity.Appointment;
import com.example.demo.Entity.Doctor;
import com.example.demo.Entity.Patient;
import com.example.demo.Entity.User;
import com.example.demo.Enum.Status;
import com.example.demo.Repository.AppointmentRepository;
import com.example.demo.Repository.DoctorRepository;
import com.example.demo.Repository.PatientRepository;

import jakarta.transaction.Transactional;


@Service
public class AppointmentService {
	public AppointmentService(AppointmentRepository appointmentRepository, JwtService jwtService,
			DoctorRepository doctorRepository,PatientRepository patientRepository) {
		super();
		this.appointmentRepository = appointmentRepository;
		this.jwtService = jwtService;
		this.doctorRepository = doctorRepository;
		this.patientRepository = patientRepository;
	}

	private final AppointmentRepository appointmentRepository;
	private final JwtService jwtService;
	private final DoctorRepository doctorRepository;
private final PatientRepository patientRepository;


	public List<Appointment> getAppointments(String token) {
//		if(!jwtService.ValidateToken(token)) {
//			throw new RuntimeException("Invalid token");
//		}
		String email = jwtService.getUserNameFromJwt(token);
		Doctor  doctor = doctorRepository.findByEmail(email).orElseThrow(()->new RuntimeException("Doctor Not Found"));
		Long doctorId = doctor.getId();
		List<Appointment> appointments = appointmentRepository.findByDoctorId(doctorId);
		if(appointments.isEmpty()) {
			throw new RuntimeException("appointments not found");
			
		}
		
		return appointments;
	}
@Transactional
	public Appointment createAppointment(Appointment appointment) {
		// TODO Auto-generated method stub
		return appointmentRepository.save(appointment);
	}

	public List<Appointment> getAppointmentsByPatient(String token) {
		
	       if(!jwtService.ValidateToken(token)) {
	    	   throw new RuntimeException("Invalid token");
	       }
	       String  email = jwtService.getUserNameFromJwt(token);
	       Patient patient = patientRepository.findByEmail(email).orElseThrow(()->new RuntimeException("Patient Not Found"));
	       Long patientId = patient.getId();
	       List<Appointment> appointments = appointmentRepository.findByPatientId(patientId);
	       if(appointments.isEmpty()) {
	    	   throw new RuntimeException("No Appointments ");
	       }
	       return appointments;

	}
	public Appointment updateAppointmentStatus(Long id, Status status, String jwt) {
		// TODO Auto-generated method stub
String email = jwtService.getUserNameFromJwt(jwt);
Doctor doctor = doctorRepository.findByEmail(email).orElseThrow(()-> new RuntimeException("doctor not found"));
Appointment appointment = appointmentRepository.findById(id).orElseThrow(()-> new RuntimeException("appointment not found"));
if(!appointment.getDoctor().getId().equals(doctor.getId())) {
	throw new RuntimeException("you are not authorized to update this appointment");
	
}
appointment.setStatus(status);
return appointmentRepository.save(appointment);
		
	}

}
