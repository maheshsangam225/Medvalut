package com.example.demo.DTO;

import com.example.demo.Enum.Role;

//import com.medvault.model.Role; // Import Role
import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class LoginResponseDTO {
    public LoginResponseDTO(String token, String role, String firstName) {
		super();
		this.token = token;
		this.role = role;
		this.firstName = firstName;
	}
	private String token;
    private String role; // ADD THIS
    private String firstName; // ADD THIS
	public String getToken() {
		return token;
	}
	public void setToken(String token) {
		this.token = token;
	}
	public String getRole() {
		return role;
	}
	public void setRole(String role) {
		this.role = role;
	}
	public String getFirstName() {
		return firstName;
	}
	public void setFirstName(String firstName) {
		this.firstName = firstName;
	}
}