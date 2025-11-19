package com.example.demo.Entity;

import java.time.LocalDate;
import java.util.Optional;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;

@Entity
public class MedicalRecord {

    public MedicalRecord() {
		super();
	}

	public MedicalRecord(Long id, Patient patient, String fullName, String gender, String maritalStatus,
			String bloodGroup, Integer age, String adharNumber, Long pId, String insuranceNumber, Double height,
			Double weight, Double bmi, String bloodPressure, String smokingStatus, String alcoholStatus,
			String foodType, String sleepHours, String stressLevel, String medicalHistory, String medicalFileUrl,
			LocalDate createdAt) {
		super();
		this.id = id;
		this.patient = patient;
		this.fullName = fullName;
		this.gender = gender;
		this.maritalStatus = maritalStatus;
		this.bloodGroup = bloodGroup;
		this.age = age;
		this.adharNumber = adharNumber;
		this.pId = pId;
		this.insuranceNumber = insuranceNumber;
		this.height = height;
		this.weight = weight;
		this.bmi = bmi;
		this.bloodPressure = bloodPressure;
		this.smokingStatus = smokingStatus;
		this.alcoholStatus = alcoholStatus;
		this.foodType = foodType;
		this.sleepHours = sleepHours;
		this.stressLevel = stressLevel;
		this.medicalHistory = medicalHistory;
		this.medicalFileUrl = medicalFileUrl;
		this.createdAt = createdAt;
	}

	@Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "patient_id", nullable = false)
    private Patient patient;

    private String fullName;
    private String gender;
    private String maritalStatus;
    private String bloodGroup;
    private Integer age;

    // Identification
    private String adharNumber;
    private Long pId;
    private String insuranceNumber;

    // Current Health
    private Double height;
    private Double weight;
    private Double bmi;
    private String bloodPressure;

    // Lifestyle
    private String smokingStatus;
    private String alcoholStatus;
    private String foodType;
    private String sleepHours;
    private String stressLevel;

    // Medical history description
    private String medicalHistory;

    // Uploaded file path
    private String medicalFileUrl;

    private LocalDate createdAt = LocalDate.now();

	public Long getId() {
		return id;
	}

	public void setId(Long id) {
		this.id = id;
	}

	public Patient getPatient() {
		return patient;
	}

	public void setPatient(Patient patient) {
		this.patient = patient;
	}

	public String getFullName() {
		return fullName;
	}

	public void setFullName(String fullName) {
		this.fullName = fullName;
	}

	public String getGender() {
		return gender;
	}

	public void setGender(String gender) {
		this.gender = gender;
	}

	public String getMaritalStatus() {
		return maritalStatus;
	}

	public void setMaritalStatus(String maritalStatus) {
		this.maritalStatus = maritalStatus;
	}

	public String getBloodGroup() {
		return bloodGroup;
	}

	public void setBloodGroup(String bloodGroup) {
		this.bloodGroup = bloodGroup;
	}

	public Integer getAge() {
		return age;
	}

	public void setAge(Integer age) {
		this.age = age;
	}

	public String getAdharNumber() {
		return adharNumber;
	}

	public void setAdharNumber(String adharNumber) {
		this.adharNumber = adharNumber;
	}

	public Long getpId() {
		return pId;
	}

	public void setpId(Long pId) {
		this.pId = pId;
	}

	public String getInsuranceNumber() {
		return insuranceNumber;
	}

	public void setInsuranceNumber(String insuranceNumber) {
		this.insuranceNumber = insuranceNumber;
	}

	public Double getHeight() {
		return height;
	}

	public void setHeight(Double height) {
		this.height = height;
	}

	public Double getWeight() {
		return weight;
	}

	public void setWeight(Double weight) {
		this.weight = weight;
	}

	public Double getBmi() {
		return bmi;
	}

	public void setBmi(Double bmi) {
		this.bmi = bmi;
	}

	public String getBloodPressure() {
		return bloodPressure;
	}

	public void setBloodPressure(String bloodPressure) {
		this.bloodPressure = bloodPressure;
	}

	public String getSmokingStatus() {
		return smokingStatus;
	}

	public void setSmokingStatus(String smokingStatus) {
		this.smokingStatus = smokingStatus;
	}

	public String getAlcoholStatus() {
		return alcoholStatus;
	}

	public void setAlcoholStatus(String alcoholStatus) {
		this.alcoholStatus = alcoholStatus;
	}

	public String getFoodType() {
		return foodType;
	}

	public void setFoodType(String foodType) {
		this.foodType = foodType;
	}

	public String getSleepHours() {
		return sleepHours;
	}

	public void setSleepHours(String sleepHours) {
		this.sleepHours = sleepHours;
	}

	public String getStressLevel() {
		return stressLevel;
	}

	public void setStressLevel(String stressLevel) {
		this.stressLevel = stressLevel;
	}

	public String getMedicalHistory() {
		return medicalHistory;
	}

	public void setMedicalHistory(String medicalHistory) {
		this.medicalHistory = medicalHistory;
	}

	public String getMedicalFileUrl() {
		return medicalFileUrl;
	}

	public void setMedicalFileUrl(String medicalFileUrl) {
		this.medicalFileUrl = medicalFileUrl;
	}

	public LocalDate getCreatedAt() {
		return createdAt;
	}

	public void setCreatedAt(LocalDate createdAt) {
		this.createdAt = createdAt;
	}

	
}