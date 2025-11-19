package com.example.demo.Controller;

import java.util.List;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import com.example.demo.Entity.Review;
import com.example.demo.Repository.ReviewRepository;
import com.example.demo.Service.ReviewService;

@RestController
@RequestMapping("/api/reviews")
public class ReviewController {

    private final ReviewService reviewService;
    private final ReviewRepository reviewRepository;
    public ReviewController(ReviewService reviewService, ReviewRepository reviewRepository) {
        this.reviewService = reviewService;
        this.reviewRepository = reviewRepository;
    }

    @PostMapping("/add/{appointmentId}")
    public ResponseEntity<?> addReview(
            @RequestHeader("Authorization") String token,
            @PathVariable Long appointmentId,
            @RequestBody Review review) {
        try {
            token = token.substring(7);
            Review saved = reviewService.addReview(token, appointmentId, review);
            return new ResponseEntity<>(saved, HttpStatus.CREATED);
        } catch (Exception e) {
            return new ResponseEntity<>(e.getMessage(), HttpStatus.BAD_REQUEST);
        }
    }

    @GetMapping("/doctor")
    public ResponseEntity<?> getDoctorReviews(@RequestHeader("Authorization") String token) {
        try {
            token = token.substring(7);
            return ResponseEntity.ok(reviewService.getDoctorReviews(token));
        } catch (Exception e) {
            return new ResponseEntity<>(e.getMessage(), HttpStatus.BAD_REQUEST);
        }
    }

    @GetMapping("/average/{doctorId}")
    public ResponseEntity<?> getAverage(@PathVariable Long doctorId) {
        double avg = reviewService.getAverageRating(doctorId);
        return ResponseEntity.ok(avg);
    }
    @GetMapping("/check/{appointmentId}")
    public ResponseEntity<?> checkIfReviewExists(@PathVariable Long appointmentId) {
        boolean exists = reviewRepository.findByAppointmentId(appointmentId).isPresent();
        return ResponseEntity.ok(exists);
    }
}