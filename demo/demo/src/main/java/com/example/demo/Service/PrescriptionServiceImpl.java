package com.example.demo.Service;

import java.nio.file.Files;
import java.nio.file.Paths;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

import org.apache.naming.java.javaURLContextFactory;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import com.example.demo.DTO.MedicineDTO;
import com.example.demo.DTO.PrescriptionRequestDTO;
import com.example.demo.Entity.Appointment;
import com.example.demo.Entity.Doctor;
import com.example.demo.Entity.Medicine;
import com.example.demo.Entity.Patient;
import com.example.demo.Entity.Prescription;
import com.example.demo.Repository.AppointmentRepository;
import com.example.demo.Repository.DoctorRepository;
import com.example.demo.Repository.MedicineRepository;
import com.example.demo.Repository.PatientRepository;
import com.example.demo.Repository.PrescriptionRepository;

import jakarta.persistence.criteria.Path;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class PrescriptionServiceImpl implements PrescriptionService {

   

	public PrescriptionServiceImpl(PrescriptionRepository prescriptionRepo, MedicineRepository medicineRepo,
			AppointmentRepository appointmentRepo, DoctorRepository doctorRepo, PatientRepository patientRepo,EmailService emailService) {
		this.prescriptionRepo = prescriptionRepo;
		this.medicineRepo = medicineRepo;
		this.appointmentRepo = appointmentRepo;
		this.doctorRepo = doctorRepo;
		this.patientRepo = patientRepo;
		this.emailService = emailService;
	}

	private final PrescriptionRepository prescriptionRepo;
    private final MedicineRepository medicineRepo;
    private final AppointmentRepository appointmentRepo;
    private final DoctorRepository doctorRepo;
    private final PatientRepository patientRepo;
private final EmailService emailService;
    @Transactional
    public Prescription createPrescription(Long appointmentId, PrescriptionRequestDTO dto) {

        Appointment appointment = appointmentRepo.findById(appointmentId)
                .orElseThrow(() -> new RuntimeException("Appointment not found"));

        Doctor doctor = appointment.getDoctor();
        Patient patient = appointment.getPatient();

        Prescription prescription = new Prescription();
        prescription.setDiagnosis(dto.getDiagnosis());
        prescription.setNotes(dto.getNotes());
        prescription.setCreatedAt(LocalDateTime.now());
        prescription.setDoctor(doctor);
        prescription.setPatient(patient);
        prescription.setAppointment(appointment);

        Prescription saved = prescriptionRepo.save(prescription);

        // Save medicines
        for (MedicineDTO med : dto.getMedicines()) {
            Medicine m = new Medicine();
            m.setName(med.getName());
            m.setDosage(med.getDosage());
            m.setFrequency(med.getFrequency());
            m.setDuration(med.getDurationDays());
            m.setPrescription(saved);

            medicineRepo.save(m);
        }
        
        
        
        String to = patient.getEmail();
    	String subject = "New Prescription from Dr."+ doctor.getFirstName();
    	String doctorFullName = doctor.getFirstName() +" "+ doctor.getLastName();

    String body = String.format(""" 
    		Hello %s, 
    	    We would like to inform you that Dr.%s has added a new prescription to your treatment plan  .
    		
            To View the full list of medication , instructions, and any update on your treatment, please visit MedValut Patient portal.
    		
    		Regards, 
    		MedVault Team.
    		
    		""", patient.getFirstName(), doctorFullName);
    		
    emailService.sendEmail(to, subject, body);

    

        return saved;
    }

    public List<Prescription> getPrescriptionsForPatient(Long patientId) {
        return prescriptionRepo.findByPatientId(patientId);
    }

    public List<Prescription> getPrescriptionsForDoctor(Long doctorId) {
        return prescriptionRepo.findByDoctorId(doctorId);
    }

    public Prescription uploadDocument(Long prescriptionId, MultipartFile file) {
        try {
            String fileName = System.currentTimeMillis() + "-" + file.getOriginalFilename();
             java.nio.file.Path path = Paths.get("prescriptions/" + fileName);

            Files.createDirectories(path.getParent());
            Files.write(path, file.getBytes());

            Prescription pres = prescriptionRepo.findById(prescriptionId)
                    .orElseThrow(() -> new RuntimeException("Prescription not found"));

            pres.setDocumentPath("/files/" + fileName);

            return prescriptionRepo.save(pres);

        } catch (Exception e) {
            throw new RuntimeException("File upload failed: " + e.getMessage());
        }
    }
}