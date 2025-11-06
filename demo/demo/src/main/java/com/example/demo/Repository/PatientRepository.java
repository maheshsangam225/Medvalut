package com.example.demo.Repository;

import java.util.Optional;

import org.springframework.stereotype.Repository;

import com.example.demo.Entity.Doctor;
import com.example.demo.Entity.Patient;

@Repository
public  interface PatientRepository extends UserRepository<Patient>{

	Optional<Patient> findByEmail(String email);

	

}