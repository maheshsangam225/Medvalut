package com.example.demo.DTO;

import lombok.Data;

@Data
public class MedicineDTO {
    public MedicineDTO() {
	}
	public MedicineDTO(String name, String dosage, String frequency, int durationDays) {
		this.name = name;
		this.dosage = dosage;
		this.frequency = frequency;
		this.durationDays = durationDays;
	}
	private String name;
    private String dosage;
    private String frequency;
    private int durationDays;
	public String getName() {
		return name;
	}
	public void setName(String name) {
		this.name = name;
	}
	public String getDosage() {
		return dosage;
	}
	public void setDosage(String dosage) {
		this.dosage = dosage;
	}
	public String getFrequency() {
		return frequency;
	}
	public void setFrequency(String frequency) {
		this.frequency = frequency;
	}
	public int getDurationDays() {
		return durationDays;
	}
	public void setDurationDays(int durationDays) {
		this.durationDays = durationDays;
	}
}