/*package com.examly.springapp.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.examly.springapp.model.ParkingSlot;
import com.examly.springapp.model.User;
import com.examly.springapp.service.ParkingSlotService;
import com.examly.springapp.service.UserService;

/*@RestController
@RequestMapping("/api/slots")
//@CrossOrigin(origins = "http://localhost:3000") // allow React frontend
public class ParkingSlotController {

    @Autowired
    private ParkingSlotService service;

    // Create slot
    @PostMapping
    public ParkingSlot create(@RequestBody ParkingSlot slot) {
        return service.createSlot(slot);
    }

    // Get all slots (optionally filter by facilityId)
    @GetMapping
    public List<ParkingSlot> getAll(@RequestParam(required = false) Long facilityId) {
        if (facilityId != null) {
            return service.getSlotsByFacility(facilityId);
        } else {
            return service.getAllSlots();
        }
    }

    // Get available slots
    @GetMapping("/available")
    public List<ParkingSlot> getAvailable() {
        return service.getAvailableSlots();
    }

    // Update slot
    @PutMapping("/{id}")
    public ParkingSlot update(@PathVariable Long id, @RequestBody ParkingSlot slot) {
        return service.updateSlot(id, slot);
    }

    // Delete slot
    @DeleteMapping("/{id}")
    public String delete(@PathVariable Long id) {
        service.deleteSlot(id);
        return "Parking slot with ID " + id + " deleted successfully.";
    }
}*/
/*crtpackage com.examly.springapp.controller;

import com.examly.springapp.model.ParkingSlot;
import com.examly.springapp.model.User;
import com.examly.springapp.service.ParkingSlotService;
import com.examly.springapp.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/slots")
public class ParkingSlotController {

    @Autowired
    private ParkingSlotService service;

    @Autowired
    private UserService userService;

    // Get all slots (Admin sees all, Manager sees only their facility)
    @GetMapping
    public List<ParkingSlot> getAll(@RequestParam(required = false) Long facilityId) {
        User loggedIn = userService.getLoggedInUser();

        if (loggedIn == null) {
            throw new RuntimeException("No logged-in user");
        }

        if ("ADMIN".equals(loggedIn.getRole())) {
            // Admin can filter by facility or get all
            if (facilityId != null) {
                return service.getSlotsByFacility(facilityId);
            } else {
                return service.getAllSlots();
            }
        } else if ("FACILITY_MANAGER".equals(loggedIn.getRole())) {
            if (loggedIn.getFacility() == null) {
                throw new RuntimeException("Facility Manager has no assigned facility");
            }
            Long managerFacilityId = loggedIn.getFacility().getFacilityId();
            return service.getSlotsByFacility(managerFacilityId);
        } else {
            throw new RuntimeException("Access denied");
        }
    }

    // Create slot
    @PostMapping
    public ParkingSlot create(@RequestBody ParkingSlot slot) {
        User loggedIn = userService.getLoggedInUser();

        if (loggedIn == null) {
            throw new RuntimeException("No logged-in user");
        }

        if ("ADMIN".equals(loggedIn.getRole())) {
            return service.createSlot(slot);
        } else if ("FACILITY_MANAGER".equals(loggedIn.getRole())) {
            if (loggedIn.getFacility() == null) {
                throw new RuntimeException("Facility Manager has no assigned facility");
            }
            // Ensure manager assigns only to their facility
            slot.setFacility(loggedIn.getFacility());
            return service.createSlot(slot);
        } else {
            throw new RuntimeException("Access denied");
        }
    }

    // Update slot
    @PutMapping("/{id}")
    public ParkingSlot update(@PathVariable Long id, @RequestBody ParkingSlot slot) {
        User loggedIn = userService.getLoggedInUser();
        ParkingSlot existingSlot = service.getSlotById(id);

        if (loggedIn == null) {
            throw new RuntimeException("No logged-in user");
        }

        boolean isAdmin = "ADMIN".equals(loggedIn.getRole());
        boolean isManagerOwnFacility = "FACILITY_MANAGER".equals(loggedIn.getRole())
                && loggedIn.getFacility() != null
                && existingSlot.getFacility().getFacilityId().equals(loggedIn.getFacility().getFacilityId());

        if (isAdmin || isManagerOwnFacility) {
            return service.updateSlot(id, slot);
        } else {
            throw new RuntimeException("Access denied");
        }
    }

    // Delete slot
    @DeleteMapping("/{id}")
    public String delete(@PathVariable Long id) {
        User loggedIn = userService.getLoggedInUser();
        ParkingSlot existingSlot = service.getSlotById(id);

        if (loggedIn == null) {
            throw new RuntimeException("No logged-in user");
        }

        boolean isAdmin = "ADMIN".equals(loggedIn.getRole());
        boolean isManagerOwnFacility = "FACILITY_MANAGER".equals(loggedIn.getRole())
                && loggedIn.getFacility() != null
                && existingSlot.getFacility().getFacilityId().equals(loggedIn.getFacility().getFacilityId());

        if (isAdmin || isManagerOwnFacility) {
            service.deleteSlot(id);
            return "Parking slot deleted successfully";
        } else {
            throw new RuntimeException("Access denied");
        }
    }
}*/
package com.examly.springapp.controller;

import com.examly.springapp.dto.ParkingSlotDTO;
import com.examly.springapp.model.ParkingSlot;
import com.examly.springapp.service.ParkingSlotService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/slots")
public class ParkingSlotController {

    private final ParkingSlotService slotService;

    public ParkingSlotController(ParkingSlotService slotService) {
        this.slotService = slotService;
    }

    // --- CREATE SLOT ---
    @PostMapping
    public ResponseEntity<ParkingSlotDTO> createSlot(
            @RequestBody ParkingSlotDTO dto,
            @RequestParam String userRole,
            @RequestParam(required = false) Long userFacilityId) {
        return ResponseEntity.ok(slotService.create(dto, userRole, userFacilityId));
    }

    // --- GET SLOTS BY FACILITY ---
    @GetMapping("/facility/{facilityId}")
    public ResponseEntity<List<ParkingSlotDTO>> getSlotsByFacility(
            @PathVariable Long facilityId,
            @RequestParam String userRole,
            @RequestParam(required = false) Long userFacilityId) {
        return ResponseEntity.ok(slotService.listByFacility(facilityId, userRole, userFacilityId));
    }

    // --- UPDATE SLOT ---
    @PutMapping("/{id}")
    public ResponseEntity<ParkingSlotDTO> updateSlot(
            @PathVariable Long id,
            @RequestBody ParkingSlotDTO dto,
            @RequestParam String userRole,
            @RequestParam(required = false) Long userFacilityId) {
        return ResponseEntity.ok(slotService.update(id, dto, userRole, userFacilityId));
    }

    // --- DELETE SLOT ---
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteSlot(
            @PathVariable Long id,
            @RequestParam String userRole,
            @RequestParam(required = false) Long userFacilityId) {
        slotService.delete(id, userRole, userFacilityId);
        return ResponseEntity.noContent().build();
    }

    // --- BOOK SLOT ---
    @PostMapping("/book/{id}")
    public ResponseEntity<ParkingSlotDTO> bookSlot(@PathVariable Long id) {
        return ResponseEntity.ok(slotService.bookSlot(id));
    }

    // --- RELEASE SLOT ---
    @PostMapping("/release/{id}")
    public ResponseEntity<ParkingSlotDTO> releaseSlot(@PathVariable Long id) {
        return ResponseEntity.ok(slotService.releaseSlot(id));
    }
    // --- GET AVAILABLE SLOTS BY FACILITY ---
@GetMapping("/facility/{facilityId}/available")
public ResponseEntity<List<ParkingSlotDTO>> getAvailableSlotsByFacility(
        @PathVariable Long facilityId,
        @RequestParam String userRole,
        @RequestParam(required = false) Long userFacilityId) {
    return ResponseEntity.ok(slotService.listAvailableSlotsByFacility(facilityId, userRole, userFacilityId));
}

}
