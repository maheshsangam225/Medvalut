package com.example.demo.Service;
import java.util.Collections;

import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import com.example.demo.Entity.User;
import com.example.demo.Repository.BaseUserRepository;
import com.example.demo.Repository.DoctorRepository;
import com.example.demo.Repository.PatientRepository;
import com.example.demo.Repository.UserRepository;

import lombok.NoArgsConstructor;
import lombok.RequiredArgsConstructor;

@Service
@NoArgsConstructor
@RequiredArgsConstructor
public class UserDetailServiceImpl implements UserDetailsService {

    
public UserDetailServiceImpl(DoctorRepository doctorRepository, PatientRepository patientRepository) {
	
		super();
		this.patientRepository = patientRepository;
		this.doctorRepository = doctorRepository; 
	}
private  PatientRepository patientRepository;
private DoctorRepository doctorRepository;
@Override
    public UserDetails loadUserByUsername(String email) throws UsernameNotFoundException {
   User user = doctorRepository.findByEmail(email)
		   .map(d->(User)  d)
		   .orElseGet(()-> patientRepository.findByEmail(email)
				   .map(p ->(User) p)
				   .orElseThrow(()-> new UsernameNotFoundException("user not found")));
    return new org.springframework.security.core.userdetails.User(
            user.getEmail(),
            user.getPassword(),
            Collections.singleton(new SimpleGrantedAuthority(user.getRole().name()))
    );
}
    }