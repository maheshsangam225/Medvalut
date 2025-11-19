package com.example.demo.Service;
import java.util.Base64;
import java.util.Date;

import javax.crypto.SecretKey;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Component;

import com.example.demo.Entity.User;
import com.example.demo.Repository.DoctorRepository;
import com.example.demo.Repository.PatientRepository;

import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import jakarta.annotation.PostConstruct;
import jakarta.servlet.http.HttpServletRequest;

@Component
public class JwtService {
	
    public JwtService(DoctorRepository doctorRepository, PatientRepository patientRepository) {
		super();
		this.doctorRepository = doctorRepository;
		this.patientRepository = patientRepository;
	}

	@Value("${jwt.secret}")
    private String str;
    private SecretKey secretKey;
    byte[] byteKey;
    private final DoctorRepository doctorRepository;
    private final PatientRepository patientRepository;
    @PostConstruct
    public void init() {
        try {
            if(str == null ||  str.isEmpty()) {
                throw new RuntimeException("secret key must be configured");
            }
            byteKey = Base64.getDecoder().decode(str);
            if(byteKey.length < 32) {
                throw new RuntimeException("secret key is too short");

            }
            this.secretKey = Keys.hmacShaKeyFor(byteKey);

        } catch (Exception e) {
            throw new RuntimeException(e);
        }

    }

    public String GenerateToken(Authentication authentication) {

        String email = authentication.getName();

        // fetch the user (doctor or patient)
        User user = doctorRepository.findByEmail(email)
                        .map(d -> (User)d)
                        .orElseGet(() -> patientRepository.findByEmail(email)
                        .map(p -> (User)p)
                        .orElseThrow(() -> new RuntimeException("User not found")));

        return Jwts.builder()
                .subject(email)
                .claim("id", user.getId())
                .claim("role", user.getRole().name())
                .claim("name", user.getFirstName())
                .issuedAt(new Date(System.currentTimeMillis()))
                .expiration(new Date(System.currentTimeMillis() + 1000 * 60 * 60 * 10))
                .signWith(secretKey)
                .compact();
    }

    public String getUserNameFromJwt(String token) {
        return Jwts
        		.parser()
        		.verifyWith(secretKey)
        		.build()
        		.parseSignedClaims(token)
        		.getPayload()
        		.getSubject();
        		


    }
    public boolean ValidateToken(String token) {
            try {
                Jwts
                        .parser()
                        .verifyWith(secretKey)
                        .build()
                        .parseSignedClaims(token);
                return true;

            }
            catch (Exception e) {
                return  false;
            }
        }
    public SecretKey getSecretKey() {
    	return secretKey;
    }
    public Long extractUserId(String token) {
        return Long.valueOf(
            Jwts.parser()
                .verifyWith(secretKey)
                .build()
                .parseSignedClaims(token)
                .getPayload()
                .get("id").toString()
        );
    }

    public String extractUserRole(String token) {
        return (String) Jwts.parser()
                .verifyWith(secretKey)
                .build()
                .parseSignedClaims(token)
                .getPayload()
                .get("role");
    }
    public String extractToken(HttpServletRequest request) {
        String header = request.getHeader("Authorization");
        if (header != null && header.startsWith("Bearer "))
            return header.substring(7);
        return null;
    }

}
