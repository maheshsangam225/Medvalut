package com.example.demo.Entity;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.Currency;

import com.example.demo.Enum.Role;

import jakarta.persistence.DiscriminatorValue;
import jakarta.persistence.Entity;
import jakarta.validation.Payload;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = true)



public  class Doctor extends User {
	public Doctor() {
		
	}

    @NotBlank
    private String specialisation;
    @NotBlank
    private String licenseNo;
    @NotBlank
    private String hospitalName;
    
    
//    private double pay;
    Currency currency = Currency.getInstance("INR");
    BigDecimal pay;
    
    

    public Doctor(String firstName, String lastName, String email, String password, String gender, LocalDate dateOfBirth, String specialisation, String licenseNo, String hospitalName)
            {

        super( firstName, lastName, email, password, Role.ROLE_DOCTOR, gender, dateOfBirth);
        this.specialisation = specialisation;
        this.licenseNo = licenseNo;
        this.hospitalName = hospitalName;
            }

	public String getSpecialisation() {
		return specialisation;
	}

	public void setSpecialisation(String specialisation) {
		this.specialisation = specialisation;
	}

	public String getLicenseNo() {
		return licenseNo;
	}

	public void setLicenseNo(String licenseNo) {
		this.licenseNo = licenseNo;
	}

	public String getHospitalName() {
		return hospitalName;
	}

	public void setHospitalName(String hospitalName) {
		this.hospitalName = hospitalName;
	}

	public String getPay() {
		
		return currency + " " + pay;
	}

	public void setPay(BigDecimal pay) {
		this.pay = pay;
	}
}