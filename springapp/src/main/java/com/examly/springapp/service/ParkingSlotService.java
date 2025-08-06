/*package com.examly.springapp.service;


import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.examly.springapp.model.ParkingSlot;
import com.examly.springapp.repository.ParkingSlotRepository;
@Service
public class ParkingSlotService {
    @Autowired
    private ParkingSlotRepository repo;

   public ParkingSlot createSlot(ParkingSlot slot) {
    return repo.save(slot);
}


    public List<ParkingSlot> getAllSlots() {
        return repo.findAll();
    }

    public List<ParkingSlot> getAvailableSlots() {
        return repo.findByAvailableTrue();
    }

    /*public ParkingSlot updateSlot(Long id, ParkingSlot updatedSlot) {
        Optional<ParkingSlot> optional = repo.findById(id);
        if (optional.isPresent()) {
            ParkingSlot slot = optional.get();
            slot.setSlotNumber(updatedSlot.getSlotNumber());
            slot.setSlotType(updatedSlot.getSlotType());
            slot.setAvailable(updatedSlot.isAvailable());
            slot.setHourlyRate(updatedSlot.getHourlyRate());
            slot.setLocation(updatedSlot.getLocation());
            return repo.save(slot);
        }
        return null;
    }*/
   /*  public ParkingSlot updateSlotAvailability(Long id, boolean available) {
    Optional<ParkingSlot> optional = repo.findById(id);
    if (optional.isPresent()) {
        ParkingSlot slot = optional.get();
        slot.setAvailable(available);
        return repo.save(slot);
    }
    throw new RuntimeException("Parking slot not found with ID: " + id);
}
*/
package com.examly.springapp.service;


import java.util.List;
import java.util.Optional;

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
    private FacilityRepository facilityRepo;  // ✅ Added for facility validation

    // ✅ Create slot with facility check (optional, but safer)
    public ParkingSlot createSlot(ParkingSlot slot) {
        if (slot.getFacility() == null || slot.getFacility().getFacilityId() == null) {
            throw new RuntimeException("Facility must be specified.");
        }

        Facility facility = facilityRepo.findById(slot.getFacility().getFacilityId())
                .orElseThrow(() -> new RuntimeException("Facility not found with ID: " + slot.getFacility().getFacilityId()));

        slot.setFacility(facility); // ensure it's attached
        return repo.save(slot);
    }

    public List<ParkingSlot> getAllSlots() {
        return repo.findAll();
    }

    public List<ParkingSlot> getAvailableSlots() {
        return repo.findByAvailableTrue();
    }

   /*  public ParkingSlot updateSlotAvailability(Long id, boolean available) {
        Optional<ParkingSlot> optional = repo.findById(id);
        if (optional.isPresent()) {
            ParkingSlot slot = optional.get();
            slot.setAvailable(available);
            return repo.save(slot);
        }
        throw new RuntimeException("Parking slot not found with ID: " + id);
    }*/

    // ✅ Delete method if you need it
    public String deleteSlot(Long id) {
        if (repo.existsById(id)) {
            repo.deleteById(id);
            return "Slot with ID " + id + " deleted successfully.";
        } else {
            return "Slot with ID " + id + " not found.";
        }
    }

    // ✅ Optional: get slots by facility
    public List<ParkingSlot> getSlotsByFacility(Long facilityId) {
        return repo.findByFacilityFacilityId(facilityId);
    }
}
