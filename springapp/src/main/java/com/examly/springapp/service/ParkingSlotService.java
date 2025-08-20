
/*package com.examly.springapp.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.examly.springapp.model.Facility;
import com.examly.springapp.model.ParkingSlot;
import com.examly.springapp.repository.FacilityRepository;
import com.examly.springapp.repository.ParkingSlotRepository;

@Service
public class ParkingSlotService {

    @Autowired
    private ParkingSlotRepository repo;

    @Autowired
    private FacilityRepository facilityRepo;

   
    public ParkingSlot createSlot(ParkingSlot slot) {
        if (slot.getFacility() != null && slot.getFacility().getFacilityId() != null) {
            Facility facility = facilityRepo.findById(slot.getFacility().getFacilityId())
                    .orElseThrow(() -> new RuntimeException("Facility not found"));
            slot.setFacility(facility);
        }
        return repo.save(slot);
    }

    
    public List<ParkingSlot> getAllSlots() {
        return repo.findAll();
    }

    public List<ParkingSlot> getAvailableSlots() {
        return repo.findByAvailableTrue();
    }

    public ParkingSlot getSlotById(Long id) {
        return repo.findById(id).orElseThrow(() -> new RuntimeException("Slot not found"));
    }

    public List<ParkingSlot> getSlotsByFacility(Long facilityId) {
        Facility facility = facilityRepo.findById(facilityId)
                .orElseThrow(() -> new RuntimeException("Facility not found"));
        return repo.findByFacility(facility);
    }

    
    public ParkingSlot updateSlot(Long id, ParkingSlot updatedSlot) {
        ParkingSlot slot = repo.findById(id)
                .orElseThrow(() -> new RuntimeException("Slot not found"));

        // Update slot fields
        slot.setSlotNumber(updatedSlot.getSlotNumber());
        slot.setSlotType(updatedSlot.getSlotType());
        slot.setAvailable(updatedSlot.isAvailable());
        slot.setHourlyRate(updatedSlot.getHourlyRate());
        slot.setLocation(updatedSlot.getLocation());

        // Update facility if provided
        if (updatedSlot.getFacility() != null && updatedSlot.getFacility().getFacilityId() != null) {
            Facility facility = facilityRepo.findById(updatedSlot.getFacility().getFacilityId())
                    .orElseThrow(() -> new RuntimeException("Facility not found"));
            slot.setFacility(facility);
        }

        return repo.save(slot);
    }

    
    public void deleteSlot(Long id) {
        if (!repo.existsById(id)) {
            throw new RuntimeException("Slot not found");
        }
        repo.deleteById(id);
    }
}
*/
/*crtpackage com.examly.springapp.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.examly.springapp.model.Facility;
import com.examly.springapp.model.ParkingSlot;
import com.examly.springapp.repository.FacilityRepository;
import com.examly.springapp.repository.ParkingSlotRepository;
@Service
public class ParkingSlotService {

    @Autowired
    private ParkingSlotRepository repo;

    @Autowired
    private FacilityRepository facilityRepo;

    // Create slot
    public ParkingSlot createSlot(ParkingSlot slot) {
        if (slot.getFacility() != null && slot.getFacility().getFacilityId() != null) {
            Facility facility = facilityRepo.findById(slot.getFacility().getFacilityId())
                    .orElseThrow(() -> new RuntimeException("Facility not found"));
            slot.setFacility(facility);
        }
        return repo.save(slot);
    }

    // Get all slots
    public List<ParkingSlot> getAllSlots() {
        return repo.findAll();
    }

    // Get available slots
    public List<ParkingSlot> getAvailableSlots() {
        return repo.findByAvailableTrue();
    }

    // Get slot by ID
    public ParkingSlot getSlotById(Long id) {
        return repo.findById(id)
                .orElseThrow(() -> new RuntimeException("Slot not found"));
    }

    // Get slots by facility
    public List<ParkingSlot> getSlotsByFacility(Long facilityId) {
        Facility facility = facilityRepo.findById(facilityId)
                .orElseThrow(() -> new RuntimeException("Facility not found"));
        return repo.findByFacility(facility);
    }

    // Update slot (checks can be done in controller)
    public ParkingSlot updateSlot(Long id, ParkingSlot updatedSlot) {
        ParkingSlot slot = repo.findById(id)
                .orElseThrow(() -> new RuntimeException("Slot not found"));

        // Update slot fields
        slot.setSlotNumber(updatedSlot.getSlotNumber());
        slot.setSlotType(updatedSlot.getSlotType());
        slot.setAvailable(updatedSlot.isAvailable());
        slot.setHourlyRate(updatedSlot.getHourlyRate());
        slot.setLocation(updatedSlot.getLocation());

        // Update facility if provided
        if (updatedSlot.getFacility() != null && updatedSlot.getFacility().getFacilityId() != null) {
            Facility facility = facilityRepo.findById(updatedSlot.getFacility().getFacilityId())
                    .orElseThrow(() -> new RuntimeException("Facility not found"));
            slot.setFacility(facility);
        }

        return repo.save(slot);
    }

    // Delete slot
    public void deleteSlot(Long id) {
        if (!repo.existsById(id)) {
            throw new RuntimeException("Slot not found");
        }
        repo.deleteById(id);
    }
}*/



package com.examly.springapp.service;

import com.examly.springapp.dto.ParkingSlotDTO;
import com.examly.springapp.model.Facility;
import com.examly.springapp.model.ParkingSlot;
import com.examly.springapp.repository.FacilityRepository;
import com.examly.springapp.repository.ParkingSlotRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class ParkingSlotService {

    @Autowired
    private ParkingSlotRepository slotRepository;

    @Autowired
    private FacilityRepository facilityRepository;

    // Convert entity → DTO
    public ParkingSlotDTO toDTO(ParkingSlot slot) {
        ParkingSlotDTO dto = new ParkingSlotDTO();
        dto.setId(slot.getId());
        dto.setSlotNumber(slot.getSlotNumber());
        dto.setSlotType(slot.getSlotType());
        dto.setAvailable(slot.isAvailable());
        dto.setLocation(slot.getLocation());
        dto.setHourlyRate(slot.getHourlyRate());
        if (slot.getFacility() != null)
        { System.out.println("Facility for slot " + slot.getId() +
        " => " + slot.getFacility().getFacilityId() + " / " + slot.getFacility().getFacilityName());
            dto.setFacilityId(slot.getFacility().getFacilityId());
        dto.setFacilityName(slot.getFacility().getFacilityName());};
        return dto;
    }

    // Convert DTO → entity
    private ParkingSlot toEntity(ParkingSlotDTO dto) {
        ParkingSlot slot = new ParkingSlot();
        slot.setId(dto.getId());
        slot.setSlotNumber(dto.getSlotNumber());
        slot.setSlotType(dto.getSlotType());
        slot.setAvailable(dto.getAvailable() != null ? dto.getAvailable() : true); // default free
        slot.setLocation(dto.getLocation());
        slot.setHourlyRate(dto.getHourlyRate());

        Facility facility = facilityRepository.findById(dto.getFacilityId())
                .orElseThrow(() -> new RuntimeException("Facility not found with id " + dto.getFacilityId()));
        slot.setFacility(facility);
        return slot;
    }

    // --- CREATE SLOT ---
    public ParkingSlotDTO create(ParkingSlotDTO dto, String userRole, Long userFacilityId) {
        if ("MANAGER".equals(userRole) && !dto.getFacilityId().equals(userFacilityId)) {
            throw new RuntimeException("Access denied: Cannot create slot for other facilities");
        }
        ParkingSlot slot = toEntity(dto);
        return toDTO(slotRepository.save(slot));
    }

    // --- LIST SLOTS BY FACILITY ---
    public List<ParkingSlotDTO> listByFacility(Long facilityId, String userRole, Long userFacilityId) {
        if ("MANAGER".equals(userRole) && !facilityId.equals(userFacilityId)) {
            throw new RuntimeException("Access denied: Cannot view other facilities");
        }
        return slotRepository.findByFacility_FacilityId(facilityId)
                .stream().map(this::toDTO).collect(Collectors.toList());
    }

    // --- UPDATE SLOT ---
    public ParkingSlotDTO update(Long id, ParkingSlotDTO dto, String userRole, Long userFacilityId) {
        ParkingSlot existing = slotRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Slot not found with id " + id));

        if ("MANAGER".equals(userRole) && !existing.getFacility().getFacilityId().equals(userFacilityId)) {
            throw new RuntimeException("Access denied: Cannot update slot from other facilities");
        }

        existing.setSlotNumber(dto.getSlotNumber());
        existing.setSlotType(dto.getSlotType());
        existing.setLocation(dto.getLocation());
        existing.setHourlyRate(dto.getHourlyRate());
        existing.setAvailable(dto.getAvailable() != null ? dto.getAvailable() : existing.isAvailable());

        Facility facility = facilityRepository.findById(dto.getFacilityId())
                .orElseThrow(() -> new RuntimeException("Facility not found with id " + dto.getFacilityId()));

        if ("MANAGER".equals(userRole) && !facility.getFacilityId().equals(userFacilityId)) {
            throw new RuntimeException("Access denied: Cannot assign slot to other facilities");
        }
        existing.setFacility(facility);

        return toDTO(slotRepository.save(existing));
    }

    // --- DELETE SLOT ---
    public void delete(Long id, String userRole, Long userFacilityId) {
        ParkingSlot slot = slotRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Slot not found with id " + id));

        if ("MANAGER".equals(userRole) && !slot.getFacility().getFacilityId().equals(userFacilityId)) {
            throw new RuntimeException("Access denied: Cannot delete slot from other facilities");
        }
        slotRepository.delete(slot);
    }

    // --- BOOK SLOT ---
    public ParkingSlotDTO bookSlot(Long id) {
        ParkingSlot slot = slotRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Slot not found"));
        if (!slot.isAvailable()) throw new RuntimeException("Slot already booked");
        slot.setAvailable(false);
        return toDTO(slotRepository.save(slot));
    }

    // --- RELEASE SLOT ---
    public ParkingSlotDTO releaseSlot(Long id) {
        ParkingSlot slot = slotRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Slot not found"));
        if (slot.isAvailable()) throw new RuntimeException("Slot is already free");
        slot.setAvailable(true);
        return toDTO(slotRepository.save(slot));
    }
    // --- LIST ONLY AVAILABLE SLOTS BY FACILITY ---
public List<ParkingSlotDTO> listAvailableSlotsByFacility(Long facilityId, String userRole, Long userFacilityId) {
    if ("MANAGER".equals(userRole) && !facilityId.equals(userFacilityId)) {
        throw new RuntimeException("Access denied: Cannot view other facilities");
    }

    return slotRepository.findByFacility_FacilityIdAndAvailableTrue(facilityId)
            .stream()
            .map(this::toDTO)
            .collect(Collectors.toList());
}

}
