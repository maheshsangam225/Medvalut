package com.example.demo.Service;

import org.springframework.web.multipart.MultipartFile;

import com.example.demo.DTO.MedicalRecordRequestDTO;
import com.example.demo.Entity.MedicalRecord;
import java.util.List;

public interface MedicalRecordService {

    MedicalRecord createRecordForPatient(MedicalRecordRequestDTO dto, MultipartFile[] files, String jwt);

    MedicalRecord createRecordForDoctor(Long appointmentId, MedicalRecordRequestDTO dto, MultipartFile[] files, String jwt);

    List<MedicalRecord> getRecordsForPatient(String jwt);

    MedicalRecord getRecordById(Long id);

}