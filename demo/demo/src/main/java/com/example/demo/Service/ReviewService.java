package com.example.demo.Service;

import java.util.List;
import org.springframework.stereotype.Service;
import com.example.demo.Entity.*;
import com.example.demo.Repository.*;

@Service
public class ReviewService {

    private final ReviewRepository reviewRepository;
    private final AppointmentRepository appointmentRepository;
    private final JwtService jwtService;
    private final DoctorRepository doctorRepository;
    private final PatientRepository patientRepository;

    public ReviewService(ReviewRepository reviewRepository, AppointmentRepository appointmentRepository,
                         JwtService jwtService, DoctorRepository doctorRepository, PatientRepository patientRepository) {
        this.reviewRepository = reviewRepository;
        this.appointmentRepository = appointmentRepository;
        this.jwtService = jwtService;
        this.doctorRepository = doctorRepository;
        this.patientRepository = patientRepository;
    }

    public Review addReview(String jwt, Long appointmentId, Review review) {
        String email = jwtService.getUserNameFromJwt(jwt);
        Patient patient = patientRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Patient not found"));

        
        
        
        Appointment appointment = appointmentRepository.findById(appointmentId)
                .orElseThrow(() -> new RuntimeException("Appointment not found"));

        
        if (reviewRepository.findByAppointmentId(appointmentId).isPresent())
            throw new RuntimeException("Review already exists for this appointment.");
        
        if (!appointment.getPatient().getId().equals(patient.getId()))
            throw new RuntimeException("You can only review your own appointments.");

        if (!appointment.getStatus().name().equals("COMPLETED"))
            throw new RuntimeException("You can only review completed appointments.");

        if (reviewRepository.findByAppointmentId(appointmentId).isPresent())
            throw new RuntimeException("Review already exists for this appointment.");

        review.setAppointment(appointment);
        review.setDoctor(appointment.getDoctor());
        review.setPatient(patient);
        return reviewRepository.save(review);
        
    }

    public List<Review> getDoctorReviews(String jwt) {
        String email = jwtService.getUserNameFromJwt(jwt);
        Doctor doctor = doctorRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Doctor not found"));
        return reviewRepository.findByDoctorId(doctor.getId());
    }

    public double getAverageRating(Long doctorId) {
        List<Review> reviews = reviewRepository.findByDoctorId(doctorId);
        if (reviews.isEmpty()) return 0.0;
        return reviews.stream().mapToInt(Review::getRating).average().orElse(0.0);
    }
}