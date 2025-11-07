package com.example.demo.Service;

import com.example.demo.Entity.Doctor;
import com.example.demo.Entity.Patient;
import com.example.demo.Entity.User;
import com.example.demo.Repository.DoctorRepository;
import com.example.demo.Repository.PatientRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.Map;
import java.util.function.Consumer;

@Service
public class ProfileService {

    private final PatientRepository patientRepository;
    private final DoctorRepository doctorRepository;

    public ProfileService(PatientRepository patientRepository, DoctorRepository doctorRepository) {
        this.patientRepository = patientRepository;
        this.doctorRepository = doctorRepository;
    }

    /**
     * This is the main method called by the ProfileController.
     * It checks the user's role and calls the correct private update method.
     */
    @Transactional // Ensures the update is a single, safe database operation
    public User updateProfile(User currentUser, Map<String, Object> updates) {
        
        if (currentUser instanceof Patient) {
            return updatePatientProfile((Patient) currentUser, updates);
        } else if (currentUser instanceof Doctor) {
            return updateDoctorProfile((Doctor) currentUser, updates);
        } else {
            throw new IllegalArgumentException("User type not supported for profile updates.");
        }
    }

    /**
     * Updates fields for a Patient entity.
     */
    private Patient updatePatientProfile(Patient patient, Map<String, Object> updates) {
        // Use the helper method to safely set new values from the map
        updateField(updates, "firstName", patient::setFirstName);
        updateField(updates, "lastName", patient::setLastName);
        updateField(updates, "dob", val -> patient.setDateOfBirth(LocalDate.parse(val))); // HTML date input provides "YYYY-MM-DD"
        updateField(updates, "gender", patient::setGender);
        updateField(updates, "phone", patient::setPhoneNumber);
        updateField(updates, "emergencyContact", patient::setEmergencyContact);
        updateField(updates, "address", patient::setAddress);

        return patientRepository.save(patient);
    }

    /**
     * Updates fields for a Doctor entity.
     */
    private Doctor updateDoctorProfile(Doctor doctor, Map<String, Object> updates) {
        updateField(updates, "firstName", doctor::setFirstName);
        updateField(updates, "lastName", doctor::setLastName);
        updateField(updates, "dob", val -> doctor.setDateOfBirth(LocalDate.parse(val)));
        updateField(updates, "gender", doctor::setGender);
        updateField(updates, "hospitalName", doctor::setHospitalName);
        
        // Note: Specialization and License No are set to readonly on the frontend,
        // so we do not include update logic for them here.

        return doctorRepository.save(doctor);
    }

    /**
     * A helper method to safely update a field.
     * It checks if the key exists in the map and is not null
     * before applying the update using a Consumer.
     */
    private void updateField(Map<String, Object> updates, String key, Consumer<String> setter) {
        if (updates.containsKey(key) && updates.get(key) != null) {
            setter.accept(updates.get(key).toString());
        }
    }
}