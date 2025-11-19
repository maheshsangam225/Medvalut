package com.example.demo.Repository;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;

import com.example.demo.Entity.EmergencyRequest;
import com.example.demo.Entity.Patient;

public interface EmergencyRepository extends JpaRepository<EmergencyRequest, Long>, JpaSpecificationExecutor<EmergencyRequest>{
    List<EmergencyRequest> findByPatient(Patient patient);
}