
/*package com.examly.springapp.service;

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

    // ✅ Create a new facility (with slots attached)
    public Facility createFacility(Facility facility) {
        List<ParkingSlot> slots = facility.getParkingSlots();
        if (slots != null) {
            for (ParkingSlot slot : slots) {
                slot.setFacility(facility); // link each slot to the facility
            }
        }
        return facilityRepository.save(facility);
    }

    // ✅ Get all facilities
    public List<Facility> getAllFacilities() {
        return facilityRepository.findAll();
    }

    // ✅ Get a single facility by ID
    public Optional<Facility> getFacilityById(Long id) {
        return facilityRepository.findById(id);
    }

    // ✅ Update facility
    public Facility updateFacility(Long id, Facility updatedFacility) {
        Facility facility = facilityRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Facility not found"));

        facility.setFacilityName(updatedFacility.getFacilityName());
        facility.setLocation(updatedFacility.getLocation());
        facility.setDescription(updatedFacility.getDescription());

        return facilityRepository.save(facility);
    }

    // ✅ Delete facility
    public void deleteFacility(Long id) {
        facilityRepository.deleteById(id);
    }
}*//*package com.examly.springapp.service;

import com.examly.springapp.repository.FacilityRepository;
import com.examly.springapp.repository.UserRepository;
import com.examly.springapp.model.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class FacilityService {

    @Autowired
    private FacilityRepository facilityRepository;
@Autowired
private UserRepository userRepository;
    // CREATE
   // CREATE
public Facility createFacility(Facility facility, Long managerId) {
    if (managerId != null) {
        User manager = userRepository.findById(managerId)
                .orElseThrow(() -> new RuntimeException("Manager not found"));
        facility.setManager(manager); // assign the logged-in manager
    }
    return facilityRepository.save(facility);
}

    // READ ALL
    public List<Facility> getAllFacilities() {
        return facilityRepository.findAll();
    }

    // READ ONE
    public Optional<Facility> getFacilityById(Long id) {
        return facilityRepository.findById(id);
    }

    // UPDATE
    public Facility updateFacility(Long id, Facility facilityDetails) {
        Facility existingFacility = facilityRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Facility not found with ID: " + id));

        existingFacility.setFacilityName(facilityDetails.getFacilityName());
        existingFacility.setLocation(facilityDetails.getLocation());
        existingFacility.setDescription(facilityDetails.getDescription());

        return facilityRepository.save(existingFacility);
    }

    // DELETE
    public void deleteFacility(Long id) {
        facilityRepository.deleteById(id);
    }
    public List<Facility> getFacilitiesByManager(Long managerId) {
    User manager = userRepository.findById(managerId)
            .orElseThrow(() -> new RuntimeException("Manager not found"));
    return facilityRepository.findByManager(manager);
}

}
*/
/*crtpackage com.examly.springapp.service;

import com.examly.springapp.dto.FacilityDTO;
import com.examly.springapp.model.Facility;
import com.examly.springapp.repository.FacilityRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class FacilityService {

    @Autowired
    private FacilityRepository facilityRepository;

    // Convert Entity → DTO
    private FacilityDTO convertToDTO(Facility facility) {
        FacilityDTO dto = new FacilityDTO();
        dto.setFacilityId(facility.getFacilityId());
        dto.setFacilityName(facility.getFacilityName());
        dto.setLocation(facility.getLocation());
        dto.setDescription(facility.getDescription());
        return dto;
    }

    // Convert DTO → Entity
    private Facility convertToEntity(FacilityDTO dto) {
        Facility facility = new Facility();
        facility.setFacilityId(dto.getFacilityId());
        facility.setFacilityName(dto.getFacilityName());
        facility.setLocation(dto.getLocation());
        facility.setDescription(dto.getDescription());
        return facility;
    }

    // Create facility
    public FacilityDTO createFacility(FacilityDTO dto) {
        Facility facility = convertToEntity(dto);
        Facility saved = facilityRepository.save(facility);
        return convertToDTO(saved);
    }

    // Get all
    public List<FacilityDTO> getAllFacilities() {
        return facilityRepository.findAll()
                .stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    // Get by id
    public FacilityDTO getFacilityById(Long id) {
        Facility facility = facilityRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Facility not found with id " + id));
        return convertToDTO(facility);
    }

    // Update
    public FacilityDTO updateFacility(Long id, FacilityDTO dto) {
        Facility facility = facilityRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Facility not found with id " + id));

        facility.setFacilityName(dto.getFacilityName());
        facility.setLocation(dto.getLocation());
        facility.setDescription(dto.getDescription());

        Facility updated = facilityRepository.save(facility);
        return convertToDTO(updated);
    }

    // Delete
    public void deleteFacility(Long id) {
        if (!facilityRepository.existsById(id)) {
            throw new RuntimeException("Facility not found with id " + id);
        }
        facilityRepository.deleteById(id);
    }
}
*/
package com.examly.springapp.service;

import com.examly.springapp.dto.FacilityDTO;
import com.examly.springapp.repository.FacilityRepository;
import com.examly.springapp.repository.UserRepository;
import com.examly.springapp.model.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class FacilityService {

    @Autowired
    private FacilityRepository facilityRepository;

    @Autowired
    private UserRepository userRepository;

    // Convert Entity → DTO
    private FacilityDTO convertToDTO(Facility facility) {
        FacilityDTO dto = new FacilityDTO();
        dto.setFacilityId(facility.getFacilityId());
        dto.setFacilityName(facility.getFacilityName());
        dto.setLocation(facility.getLocation());
        dto.setDescription(facility.getDescription());

        // Include managerId in DTO (optional, useful for frontend)
        if(facility.getManager() != null){
            dto.setManagerId(facility.getManager().getId());
            
        }

        return dto;
    }

    // Convert DTO → Entity
    private Facility convertToEntity(FacilityDTO dto) {
        Facility facility = new Facility();
        facility.setFacilityId(dto.getFacilityId());
        facility.setFacilityName(dto.getFacilityName());
        facility.setLocation(dto.getLocation());
        facility.setDescription(dto.getDescription());

        // Set manager if managerId is provided
        if(dto.getManagerId() != null) {
            User manager = userRepository.findById(dto.getManagerId())
                    .orElseThrow(() -> new RuntimeException("Manager not found with id " + dto.getManagerId()));
            facility.setManager(manager); // <-- foreign key
        }

        return facility;
    }

    // Create facility
    public FacilityDTO createFacility(FacilityDTO dto) {
        if(dto.getManagerId() == null) {
            throw new RuntimeException("Manager ID is required");
        }

        Facility facility = convertToEntity(dto);
        Facility saved = facilityRepository.save(facility);
        return convertToDTO(saved);
    }

    // Get all
    public List<FacilityDTO> getAllFacilities() {
        return facilityRepository.findAll()
                .stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    // Get by id
    public FacilityDTO getFacilityById(Long id) {
        Facility facility = facilityRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Facility not found with id " + id));
        return convertToDTO(facility);
    }

    // Update
    public FacilityDTO updateFacility(Long id, FacilityDTO dto) {
        Facility facility = facilityRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Facility not found with id " + id));

        facility.setFacilityName(dto.getFacilityName());
        facility.setLocation(dto.getLocation());
        facility.setDescription(dto.getDescription());

        // Optionally update manager
        if(dto.getManagerId() != null){
            User manager = userRepository.findById(dto.getManagerId())
                    .orElseThrow(() -> new RuntimeException("Manager not found with id " + dto.getManagerId()));
            facility.setManager(manager);
        }

        Facility updated = facilityRepository.save(facility);
        return convertToDTO(updated);
    }

    // Delete
    public void deleteFacility(Long id) {
        if (!facilityRepository.existsById(id)) {
            throw new RuntimeException("Facility not found with id " + id);
        }
        facilityRepository.deleteById(id);
    }
}

