package com.example.demo.Repository;
import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;




import org.springframework.stereotype.Repository;

import com.example.demo.Entity.Appointment;
import com.example.demo.Entity.User;

@Repository
public interface AppointmentRepository  extends JpaRepository<Appointment, Long>,JpaSpecificationExecutor<Appointment> {

	List<Appointment> findByDoctor(User doctor);

	List<Appointment> findByDoctorId(Long doctorId);

	List<Appointment> findByPatientId(Long patientId);



}
