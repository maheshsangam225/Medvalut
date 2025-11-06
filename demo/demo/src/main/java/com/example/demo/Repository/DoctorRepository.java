package com.example.demo.Repository;

import java.util.Optional;

import org.springframework.stereotype.Repository;

import com.example.demo.Entity.Doctor;

import java.util.List;


@Repository
public  interface DoctorRepository extends UserRepository<Doctor> {

  List<Doctor> findAll();

 Optional<Doctor>  findByEmail(String email);
  
}