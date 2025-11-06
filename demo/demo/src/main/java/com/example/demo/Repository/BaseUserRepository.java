package com.example.demo.Repository;

import org.springframework.context.annotation.Primary;
import org.springframework.data.repository.NoRepositoryBean;

import org.springframework.stereotype.Repository;

import com.example.demo.Entity.User;
import java.util.List;
import java.util.Optional;


@Repository
@Primary

public interface BaseUserRepository  extends UserRepository<User>{
	Optional<User> findByEmail(String email);
	
	

}
