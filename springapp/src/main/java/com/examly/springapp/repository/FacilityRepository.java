package com.examly.springapp.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.examly.springapp.model.Facility;

public  interface FacilityRepository extends JpaRepository<Facility,Long>{
    
}
