package com.example.demo.Service;

import java.io.File;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.ArrayList;
import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import com.example.demo.DTO.MedicalRecordRequestDTO;
import com.example.demo.Entity.Appointment;
import com.example.demo.Entity.MedicalRecord;
import com.example.demo.Entity.Patient;
import com.example.demo.Repository.AppointmentRepository;
import com.example.demo.Repository.MedicalRecordRepository;
import com.example.demo.Repository.PatientRepository;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class MedicalRecordServiceImpl implements MedicalRecordService {

    public MedicalRecordServiceImpl(PatientRepository patientRepo, AppointmentRepository appointmentRepo,
			MedicalRecordRepository recordRepo, JwtService jwtService) {
		this.patientRepo = patientRepo;
		this.appointmentRepo = appointmentRepo;
		this.recordRepo = recordRepo;
		this.jwtService = jwtService;
	}

	private final PatientRepository patientRepo;
    private final AppointmentRepository appointmentRepo;
    private final MedicalRecordRepository recordRepo;
    private final JwtService jwtService;

    private final String UPLOAD_DIR = "uploads/medical/";

    @Override
    @Transactional
    public MedicalRecord createRecordForPatient(MedicalRecordRequestDTO dto, MultipartFile[] files, String jwt) {

        String email = jwtService.getUserNameFromJwt(jwt);
        Patient patient = patientRepo.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Patient not found"));

        return saveRecord(dto, files, patient);
    }

    @Override
    @Transactional
    public MedicalRecord createRecordForDoctor(Long appointmentId, MedicalRecordRequestDTO dto, MultipartFile[] files, String jwt) {

        Appointment appt = appointmentRepo.findById(appointmentId)
                .orElseThrow(() -> new RuntimeException("Appointment not found"));

        Patient patient = appt.getPatient();

        return saveRecord(dto, files, patient);
    }

    private MedicalRecord saveRecord(MedicalRecordRequestDTO dto, MultipartFile[] files, Patient patient) {

        MedicalRecord record = new MedicalRecord();
        record.setPatient(patient);
        record.setFullName(dto.getFullName());
        record.setGender(dto.getGender());
        record.setMaritalStatus(dto.getMaritalStatus());
        record.setBloodGroup(dto.getBloodGroup());
        record.setAge(dto.getAge());
        record.setAdharNumber(dto.getAdharNumber());
        record.setInsuranceNumber(dto.getInsuranceNumber());
        record.setHeight(dto.getHeight());
        record.setWeight(dto.getWeight());
        record.setBloodPressure(dto.getBloodPressure());
        record.setSmokingStatus(dto.getSmokingStatus());
        record.setAlcoholStatus(dto.getAlcoholStatus());
        record.setFoodType(dto.getFoodType());
        record.setSleepHours(dto.getSleepHours());
        record.setStressLevel(dto.getStressLevel());
        record.setMedicalHistory(dto.getMedicalHistory());

        // Save now so we get ID
        record = recordRepo.save(record);

        if (files != null && files.length > 0) {
            List<String> fileUrls = new ArrayList<>();

            try {
                Files.createDirectories(Paths.get(UPLOAD_DIR));

                for (MultipartFile file : files) {
                    String fileName = record.getId() + "_" + file.getOriginalFilename();
                    Path filePath = Paths.get(UPLOAD_DIR + fileName);
                    Files.write(filePath, file.getBytes());
                    fileUrls.add("/" + UPLOAD_DIR + fileName);
                }

                // Store only first file for now or join list
                record.setMedicalFileUrl(String.join(",", fileUrls));

            } catch (Exception e) {
                throw new RuntimeException("File upload failed: " + e.getMessage());
            }
        }

        return recordRepo.save(record);
    }

    @Override
    public List<MedicalRecord> getRecordsForPatient(String jwt) {
        String email = jwtService.getUserNameFromJwt(jwt);
        Patient patient = patientRepo.findByEmail(email).orElseThrow(() -> new RuntimeException("Patient not found"));
        return recordRepo.findByPatientId(patient.getId());
    }

    @Override
    public MedicalRecord getRecordById(Long id) {
        return recordRepo.findById(id).orElseThrow(() -> new RuntimeException("Record not found"));
    }
}