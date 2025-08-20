package com.examly.springapp.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.examly.springapp.model.Facility;
import com.examly.springapp.model.User;

public  interface FacilityRepository extends JpaRepository<Facility,Long>{
    List<Facility> findByManager_Id(Long managerId);
List<Facility> findByManager(User manager);

}
