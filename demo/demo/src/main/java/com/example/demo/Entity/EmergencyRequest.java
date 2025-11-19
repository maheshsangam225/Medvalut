package com.example.demo.Entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

import com.example.demo.Enum.Status;

@Entity
public class EmergencyRequest {

    public EmergencyRequest() {
		super();
	}

	public EmergencyRequest(Long id, String description, Patient patient, Doctor respondedBy, LocalDateTime requestTime,
			Status status) {
		super();
		this.id = id;
		this.description = description;
		this.patient = patient;
		this.respondedBy = respondedBy;
		this.requestTime = requestTime;
		this.status = status;
	}

	@Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String description;

    @ManyToOne
    private Patient patient;

    @ManyToOne
    private Doctor respondedBy;

    private LocalDateTime requestTime = LocalDateTime.now();

    @Enumerated(EnumType.STRING)
    private Status status = Status.PENDING;

	public Long getId() {
		return id;
	}

	public void setId(Long id) {
		this.id = id;
	}

	public String getDescription() {
		return description;
	}

	public void setDescription(String description) {
		this.description = description;
	}

	public Patient getPatient() {
		return patient;
	}

	public void setPatient(Patient patient) {
		this.patient = patient;
	}

	public Doctor getRespondedBy() {
		return respondedBy;
	}

	public void setRespondedBy(Doctor respondedBy) {
		this.respondedBy = respondedBy;
	}

	public LocalDateTime getRequestTime() {
		return requestTime;
	}

	public void setRequestTime(LocalDateTime requestTime) {
		this.requestTime = requestTime;
	}

	public Status getStatus() {
		return status;
	}

	public void setStatus(Status status) {
		this.status = status;
	}

    // getters & setters
}