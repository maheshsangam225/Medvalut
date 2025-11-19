package com.example.demo.DTO;

import lombok.Data;

@Data
public class MedicalRecordRequestDTO {

    public MedicalRecordRequestDTO(String fullName, String gender, String maritalStatus, String bloodGroup, Integer age,
			String address, String adharNumber, String insuranceNumber, Double height, Double weight,
			String bloodPressure, String smokingStatus, String alcoholStatus, String foodType, String sleepHours,
			String stressLevel, String medicalHistory) {
		this.fullName = fullName;
		this.gender = gender;
		this.maritalStatus = maritalStatus;
		this.bloodGroup = bloodGroup;
		this.age = age;
		this.address = address;
		this.adharNumber = adharNumber;
		this.insuranceNumber = insuranceNumber;
		this.height = height;
		this.weight = weight;
		this.bloodPressure = bloodPressure;
		this.smokingStatus = smokingStatus;
		this.alcoholStatus = alcoholStatus;
		this.foodType = foodType;
		this.sleepHours = sleepHours;
		this.stressLevel = stressLevel;
		this.medicalHistory = medicalHistory;
	}

	// Personal Info
    private String fullName;
    private String gender;
    private String maritalStatus;
    private String bloodGroup;
    private Integer age;
    private String address;

    // Identification
    private String adharNumber;
    private String insuranceNumber;

    // Health
    private Double height;
    private Double weight;
    private String bloodPressure;

    // Lifestyle
    private String smokingStatus;
    private String alcoholStatus;
    private String foodType;
    private String sleepHours;
    private String stressLevel;

    // Medical history
    private String medicalHistory;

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

	public String getAddress() {
		return address;
	}

	public void setAddress(String address) {
		this.address = address;
	}

	public String getAdharNumber() {
		return adharNumber;
	}

	public void setAdharNumber(String adharNumber) {
		this.adharNumber = adharNumber;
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
}