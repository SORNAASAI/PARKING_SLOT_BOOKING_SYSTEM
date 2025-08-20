/*package com.examly.springapp.controller;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.examly.springapp.model.Facility;
import com.examly.springapp.service.FacilityService;

@RestController
@RequestMapping("/api/facility")
//@CrossOrigin(origins = "http://localhost:3000") // Allow React frontend
public class FacilityController {

    @Autowired
    private FacilityService facilityService;

    @PostMapping("/create")
    public Facility create(@RequestBody Facility facility) {
        return facilityService.createFacility(facility);
    }

    @GetMapping
    public List<Facility> getAll() {
        return facilityService.getAllFacilities();
    }

    @GetMapping("/{id}")
    public Optional<Facility> getById(@PathVariable Long id) {
        return facilityService.getFacilityById(id);
    }

    @PutMapping("/update/{id}")
    public Facility update(@PathVariable Long id, @RequestBody Facility facility) {
        return facilityService.updateFacility(id, facility);
    }

    @DeleteMapping("/delete/{id}")
    public String delete(@PathVariable Long id) {
        facilityService.deleteFacility(id);
        return "Facility with ID " + id + " deleted successfully.";
    }
}*/
/*package com.examly.springapp.controller;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import com.examly.springapp.model.Facility;
import com.examly.springapp.model.User;
import com.examly.springapp.repository.UserRepository;
import com.examly.springapp.service.FacilityService;
import com.examly.springapp.service.UserService;

/*@RestController
@RequestMapping("/api/facilities")
@CrossOrigin(origins = "http://localhost:3000") // allow React frontend
public class FacilityController {

    @Autowired
    private FacilityService facilityService;

    // CREATE
    @PostMapping
    public Facility create(@RequestBody Facility facility) {
        return facilityService.createFacility(facility);
    }

    // READ ALL
    @GetMapping
    public List<Facility> getAll() {
        return facilityService.getAllFacilities();
    }

    // READ ONE
    @GetMapping("/{id}")
    public Optional<Facility> getById(@PathVariable Long id) {
        return facilityService.getFacilityById(id);
    }

    // UPDATE
    @PutMapping("/{id}")
    public Facility update(@PathVariable Long id, @RequestBody Facility facility) {
        return facilityService.updateFacility(id, facility);
    }
 
    // DELETE
    @DeleteMapping("/{id}")
    public String delete(@PathVariable Long id) {
        facilityService.deleteFacility(id);
        return "Facility with ID " + id + " deleted successfully.";
    }
}
*/
/*@RestController
@RequestMapping("/api/facilities")
@CrossOrigin(origins = "http://localhost:3000")
public class FacilityController {

    @Autowired
    private FacilityService facilityService;

    @Autowired
    private UserRepository userRepository;

    // Admin: Get all facilities
    @GetMapping
    public List<Facility> getAll(@RequestHeader("role") String role) {
        if ("ADMIN".equals(role)) {
            return facilityService.getAllFacilities();
        } else if ("FACILITY_MANAGER".equals(role)) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Managers can only view their own facility");
        } else {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid role");
        }
    }

    // Facility Manager: Get own facility
    @GetMapping("/me")
    public Facility getMyFacility(@RequestHeader("userId") Long userId, @RequestHeader("role") String role) {
        if (!"FACILITY_MANAGER".equals(role)) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Only facility managers can access this");
        }

        User manager = userRepository.findById(userId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Manager not found"));

        if (manager.getFacility() == null) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "No facility assigned");
        }

        return manager.getFacility();
    }

    // Update facility
    @PutMapping("/{id}")
    public Facility update(@PathVariable Long id, @RequestBody Facility facility,
                           @RequestHeader("userId") Long userId, @RequestHeader("role") String role) {

        Facility existing = facilityService.getFacilityById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Facility not found"));

        if ("FACILITY_MANAGER".equals(role)) {
            User manager = userRepository.findById(userId)
                    .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Manager not found"));

            if (!existing.getFacilityId().equals(manager.getFacility().getFacilityId())) {
                throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Cannot edit facility you do not own");
            }
        }

        return facilityService.updateFacility(id, facility);
    }

    // Admin: Create new facility
    @PostMapping
    public Facility create(@RequestBody Facility facility, @RequestHeader("role") String role) {
        if (!"ADMIN".equals(role)) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Only admin can create facilities");
        }
        return facilityService.createFacility(facility);
    }

    // Admin: Delete facility
    @DeleteMapping("/{id}")
    public String delete(@PathVariable Long id, @RequestHeader("role") String role) {
        if (!"ADMIN".equals(role)) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Only admin can delete facilities");
        }
        facilityService.deleteFacility(id);
        return "Facility deleted successfully";
    }
}*/


package com.examly.springapp.controller;

import com.examly.springapp.dto.FacilityDTO;
import com.examly.springapp.service.FacilityService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/facilities")
@CrossOrigin(origins = "http://localhost:3000") // allow React frontend
public class FacilityController {

    @Autowired
    private FacilityService facilityService;

    // Create
    @PostMapping
    public ResponseEntity<FacilityDTO> createFacility(@RequestBody FacilityDTO dto) {
        return ResponseEntity.ok(facilityService.createFacility(dto));
    }

    // Get all
    @GetMapping
    public ResponseEntity<List<FacilityDTO>> getAllFacilities() {
        return ResponseEntity.ok(facilityService.getAllFacilities());
    }

    // Get by id
    @GetMapping("/{id}")
    public ResponseEntity<FacilityDTO> getFacilityById(@PathVariable Long id) {
        return ResponseEntity.ok(facilityService.getFacilityById(id));
    }

    // Update
    @PutMapping("/{id}")
    public ResponseEntity<FacilityDTO> updateFacility(
            @PathVariable Long id,
            @RequestBody FacilityDTO dto) {
        return ResponseEntity.ok(facilityService.updateFacility(id, dto));
    }

    // Delete
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteFacility(@PathVariable Long id) {
        facilityService.deleteFacility(id);
        return ResponseEntity.noContent().build();
    }
}
