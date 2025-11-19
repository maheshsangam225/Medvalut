package com.example.demo.Service;


import java.util.List;
import java.util.Optional;

import javax.management.RuntimeErrorException;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.stereotype.Service;
import com.example.demo.Controller.AppointmentController;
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

    private final SecurityFilterChain securityFilterChain;

    private final EmailService emailService;

    
	public AppointmentService(AppointmentRepository appointmentRepository, JwtService jwtService,
			DoctorRepository doctorRepository,PatientRepository patientRepository, EmailService emailService, SecurityFilterChain securityFilterChain) {
		super();
		this.appointmentRepository = appointmentRepository;
		this.jwtService = jwtService;
		this.doctorRepository = doctorRepository;
		this.patientRepository = patientRepository;
		this.emailService = emailService;
		this.securityFilterChain = securityFilterChain;
		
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
		 appointmentRepository.save(appointment);
		 Long doctorId = appointment.getDoctor().getId();
		 Doctor doctor = doctorRepository.findById(doctorId).orElseThrow(()-> new RuntimeException("doctor not found"));
         Patient patient = appointment.getPatient();
         
         String to = patient.getEmail();
         String subject = "Appointment Booked Sucessfully";
         String doctorFullName = doctor.getFirstName() +" "+ doctor.getLastName();
    
         String body = String.format(""" 
         		Hello %s, 
         		Your appointment is successfully booked.
         		Doctor: %s
         		Date: %s
         		Time: %s
         		
         		Regards, 
         		MedVault Team.
         		
         		""", appointment.getPatient().getFirstName(), doctorFullName, appointment.getAppointmentDate(), appointment.getTime());
         		
         String doctorEmail = doctor.getEmail();
         String doctorSubject = "New Appointment Request";
         String patientFullName = patient.getFirstName()+" " + patient.getLastName();
         
         String doctorBody = String.format(""" 
         		Hello Dr.%s,
         		You have one new appointment request.
         	    Patient: %s
         		Date: %s
                Time: %s
                Reason: %s
                
                Regards,
                MedValut Team.
         		""", doctor.getFirstName(), patientFullName,appointment.getAppointmentDate(), appointment.getTime(), appointment.getReason());  
        emailService.sendEmail(to, subject, body);
        emailService.sendEmail(doctorEmail, doctorSubject, doctorBody);
        
         return appointment;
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

Patient patient = appointment.getPatient();


if(status!=Status.NO_SHOW) {
	String to = patient.getEmail();
	String subject = "Appointment "+status+" sucessfully";
	String doctorFullName = doctor.getFirstName() +" "+ doctor.getLastName();

String body = String.format(""" 
		Hello %s, 
		Your Appointment has been %s.
		Doctor: %s
		Date: %s
		Time: %s
		
		Regards, 
		MedVault Team.
		
		""", appointment.getPatient().getFirstName(),status, doctorFullName, appointment.getAppointmentDate(), appointment.getTime());
		
String doctorEmail = doctor.getEmail();
String doctorSubject = "Regarding Appointment Status";
String patientFullName = patient.getFirstName()+" " + patient.getLastName();

String doctorBody = String.format(""" 
		Hello Dr.%s,
		The appointment with %s has been %s.
	    Patient: %s
		Date: %s
       Time: %s
       Reason: %s
       
       Regards,
       MedValut Team.
		""", doctor.getFirstName(),patientFullName,status, patientFullName,appointment.getAppointmentDate(), appointment.getTime(), appointment.getReason());  
emailService.sendEmail(to, subject, body);
emailService.sendEmail(doctorEmail, doctorSubject, doctorBody);
}
else {
	String to = patient.getEmail();

	String doctorFullName = doctor.getFirstName() +" "+ doctor.getLastName();
	String subject = "Missed Appointment-" + doctorFullName;

String body = String.format(""" 
		Hello %s, 
		We noticed that you were unable to attend your appointment scheduled on %s at %s with %s. We Hope Everything is alright.
		 
		Please Contact us at your earliest convenience to Reschedule your visit, lets us know if u need assistance.
		 
		Doctor: %s
		Date: %s
		Time: %s
		
		Regards, 
		MedVault Team.
		
		""", appointment.getPatient().getFirstName(),appointment.getAppointmentDate(),appointment.getTime(),doctorFullName, doctorFullName, appointment.getAppointmentDate(), appointment.getTime());
		
String doctorEmail = doctor.getEmail();

String patientFullName = patient.getFirstName()+" " + patient.getLastName();
String doctorSubject = "No-Show Notification-"+ patientFullName + ", "+appointment.getAppointmentDate();

String doctorBody = String.format(""" 
		Hello Dr.%s,
		This is inform you that %s didnt attend the scheduled appointment on %s at %s. 
	    Patient: %s
		Date: %s
       Time: %s
      
       
       Regards,
       MedValut Team.
		""", doctor.getFirstName(), patientFullName,appointment.getAppointmentDate(), appointment.getTime(), patientFullName,appointment.getAppointmentDate(),appointment.getTime());  
emailService.sendEmail(to, subject, body);
emailService.sendEmail(doctorEmail, doctorSubject, doctorBody);
	
}
return appointmentRepository.save(appointment);
		
	}

}
