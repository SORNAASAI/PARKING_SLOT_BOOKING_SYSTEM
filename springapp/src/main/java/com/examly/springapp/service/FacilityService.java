package com.examly.springapp.service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.examly.springapp.model.Facility;
import com.examly.springapp.model.ParkingSlot;
import com.examly.springapp.repository.FacilityRepository;
@Service
public class FacilityService {
    @Autowired
    private FacilityRepository facilityRepository;

    // Create a new facility
   /*  public Facility createFacility(Facility facility) {
        return facilityRepository.save(facility);
    }*/
public Facility createFacility(Facility facility) {
        List<ParkingSlot> slots = facility.getParkingSlots();
        if (slots != null) {
            for (ParkingSlot slot : slots) {
                slot.setFacility(facility);  // Important: set the facility in each slot
            }
        }
        return facilityRepository.save(facility);
    }

    // Get all facilities
    public List<Facility> getAllFacilities() {
        return facilityRepository.findAll();
    }

    // Get a single facility by ID
    public Optional<Facility> getFacilityById(Long id) {
        return facilityRepository.findById(id);
    }

    // Update facility
    public Facility updateFacility(Long id, Facility updatedFacility) {
        Facility facility = facilityRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Facility not found"));

        facility.setFacilityName(updatedFacility.getFacilityName());
        facility.setLocation(updatedFacility.getLocation());
        facility.setDescription(updatedFacility.getDescription());

        return facilityRepository.save(facility);
    }

    // Delete facility
    public void deleteFacility(Long id) {
        facilityRepository.deleteById(id);
    }

}
