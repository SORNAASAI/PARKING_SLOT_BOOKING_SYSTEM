package com.examly.springapp;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.security.crypto.password.PasswordEncoder;

@SpringBootApplication
public class ParkingSlotBookingSystemApplication {

	public static void main(String[] args) {
		SpringApplication.run(ParkingSlotBookingSystemApplication.class, args);
	}
 
}
