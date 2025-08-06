package com.examly.springapp.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.examly.springapp.model.Vehicle;

public interface VehicleRepository extends JpaRepository<Vehicle,Long>{
     List<Vehicle> findByUserId(Long userId);
}
