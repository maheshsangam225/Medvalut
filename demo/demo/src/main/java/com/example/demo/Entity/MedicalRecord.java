package com.example.demo.Entity;

import java.security.PrivateKey;
import java.time.LocalDate;
import java.time.LocalTime;

import org.antlr.v4.runtime.misc.TestRig;

import jakarta.annotation.Generated;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;

@Entity
public class MedicalRecord {
	public MedicalRecord(String fileName, String fileURL, String recordType, LocalDate uploadDate, String description,
			Patient patient, Appointment appointment) {
		super();
		this.fileName = fileName;
		this.fileURL = fileURL;
		this.recordType = recordType;
		this.uploadDate = uploadDate;
		this.description = description;
		this.patient = patient;
		this.appointment = appointment;
	}
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	
	private Long id;
	
	private String fileName;
	private String fileURL;
	private String recordType;
    private LocalDate uploadDate;
    private String description;
    @ManyToOne
    @JoinColumn(name = "patient_id")
    private Patient patient;
    @ManyToOne
    @JoinColumn(name = "appointment_id")
    private Appointment appointment;
	public String getFileName() {
		return fileName;
	}
	public void setFileName(String fileName) {
		this.fileName = fileName;
	}
	public String getFileURL() {
		return fileURL;
	}
	public void setFileURL(String fileURL) {
		this.fileURL = fileURL;
	}
	public String getRecordType() {
		return recordType;
	}
	public void setRecordType(String recordType) {
		this.recordType = recordType;
	}
	public LocalDate getUploadDate() {
		return uploadDate;
	}
	public void setUploadDate(LocalDate uploadDate) {
		this.uploadDate = uploadDate;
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
	public Appointment getAppointment() {
		return appointment;
	}
	public void setAppointment(Appointment appointment) {
		this.appointment = appointment;
	}
	public Long getId() {
		return id;
	}
	public void setId(Long id) {
		this.id = id;
	}
    
    
    
    
    
	
	
	

}
