package com.example.demo.Service;

import java.util.List;

import org.springframework.web.multipart.MultipartFile;

import com.example.demo.DTO.PrescriptionRequestDTO;
import com.example.demo.Entity.Prescription;

public interface PrescriptionService {

    Prescription createPrescription(Long appointmentId, PrescriptionRequestDTO dto);

    List<Prescription> getPrescriptionsForPatient(Long patientId);

    List<Prescription> getPrescriptionsForDoctor(Long doctorId);

    Prescription uploadDocument(Long prescriptionId, MultipartFile file);
}

