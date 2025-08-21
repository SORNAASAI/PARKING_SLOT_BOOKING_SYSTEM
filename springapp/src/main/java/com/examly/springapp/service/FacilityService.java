/*package com.examly.springapp.service;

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
*/
package com.examly.springapp.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.examly.springapp.dto.FacilityDTO;
import com.examly.springapp.model.Facility;
import com.examly.springapp.model.User;
import com.examly.springapp.repository.FacilityRepository;
import com.examly.springapp.repository.UserRepository;
import java.util.List;
import java.util.stream.Collectors;
@Service
public class FacilityService {

    @Autowired
    private FacilityRepository facilityRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private NotificationService notificationService; // ✅ Inject NotificationService

    // Convert Entity → DTO
    private FacilityDTO convertToDTO(Facility facility) {
        FacilityDTO dto = new FacilityDTO();
        dto.setFacilityId(facility.getFacilityId());
        dto.setFacilityName(facility.getFacilityName());
        dto.setLocation(facility.getLocation());
        dto.setDescription(facility.getDescription());

        if (facility.getManager() != null) {
            dto.setManagerId(facility.getManager().getId());
            dto.setManagerName(facility.getManager().getFirstName() + " " + facility.getManager().getLastName());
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

        if (dto.getManagerId() != null) {
            User manager = userRepository.findById(dto.getManagerId())
                    .orElseThrow(() -> new RuntimeException("Manager not found with id " + dto.getManagerId()));
            facility.setManager(manager);
        }

        return facility;
    }

    // ✅ Create facility
    public FacilityDTO createFacility(FacilityDTO dto) {
        if (dto.getManagerId() == null) {
            throw new RuntimeException("Manager ID is required");
        }

        Facility facility = convertToEntity(dto);
        Facility saved = facilityRepository.save(facility);

        // 🔔 Send notification to manager
        notificationService.sendNotification(
                saved.getManager().getId(),
                "New facility '" + saved.getFacilityName() + "' has been created.",
                "FACILITY",
                saved.getFacilityId()
        );

        return convertToDTO(saved);
    }

    // ✅ Get all
    public List<FacilityDTO> getAllFacilities() {
        return facilityRepository.findAll()
                .stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    // ✅ Get by id
    public FacilityDTO getFacilityById(Long id) {
        Facility facility = facilityRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Facility not found with id " + id));
        return convertToDTO(facility);
    }

    // ✅ Update
    public FacilityDTO updateFacility(Long id, FacilityDTO dto) {
        Facility facility = facilityRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Facility not found with id " + id));

        facility.setFacilityName(dto.getFacilityName());
        facility.setLocation(dto.getLocation());
        facility.setDescription(dto.getDescription());

        if (dto.getManagerId() != null) {
            User manager = userRepository.findById(dto.getManagerId())
                    .orElseThrow(() -> new RuntimeException("Manager not found with id " + dto.getManagerId()));
            facility.setManager(manager);
        }

        Facility updated = facilityRepository.save(facility);

        // 🔔 Send notification to manager
        notificationService.sendNotification(
                updated.getManager().getId(),
                "Facility '" + updated.getFacilityName() + "' has been updated.",
                "FACILITY",
                updated.getFacilityId()
        );

        return convertToDTO(updated);
    }

    // ✅ Delete
    public void deleteFacility(Long id) {
        Facility facility = facilityRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Facility not found with id " + id));

        // 🔔 Notify manager before deletion
        if (facility.getManager() != null) {
            notificationService.sendNotification(
                    facility.getManager().getId(),
                    "Facility '" + facility.getFacilityName() + "' has been deleted.",
                    "FACILITY",
                    facility.getFacilityId()
            );
        }

        facilityRepository.deleteById(id);
    }
}
