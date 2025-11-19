package com.example.demo.DTO;

import java.util.List;

import com.example.demo.Entity.Medicine;

import lombok.Data;

@Data
public class PrescriptionRequestDTO {
    public PrescriptionRequestDTO() {
	}
	public PrescriptionRequestDTO(String diagnosis, List<MedicineDTO> medicines, String notes, int durationDays) {
		this.diagnosis = diagnosis;
		this.medicines = medicines;
		this.notes = notes;
		this.durationDays = durationDays;
	}
	private String diagnosis;
    private List<MedicineDTO> medicines;
    private String notes;
    private int durationDays;
	public String getDiagnosis() {
		return diagnosis;
	}
	public void setDiagnosis(String diagnosis) {
		this.diagnosis = diagnosis;
	}
	public List<MedicineDTO> getMedicines() {
		return medicines;
	}
	public void setMedicines(List<MedicineDTO> medicines) {
		this.medicines = medicines;
	}
	public String getNotes() {
		return notes;
	}
	public void setNotes(String notes) {
		this.notes = notes;
	}
	public int getDurationDays() {
		return durationDays;
	}
	public void setDurationDays(int durationDays) {
		this.durationDays = durationDays;
	}
}