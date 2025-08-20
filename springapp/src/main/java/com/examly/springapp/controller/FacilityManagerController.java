package com.examly.springapp.controller;

import com.examly.springapp.model.User;
import com.examly.springapp.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@RestController
@RequestMapping("/api/facility-managers")   // ✅ plural & matches frontend

public class FacilityManagerController {

    @Autowired
    private UserRepository userRepository;
@GetMapping("/me")
    public User getLoggedInManager(@RequestHeader("userId") Long userId) {
        // In real apps, replace userId header with JWT/session info
        User manager = userRepository.findById(userId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Manager not found"));

        if (!"FACILITY_MANAGER".equals(manager.getRole())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "User is not a Facility Manager");
        }

        return manager; // manager.facility should not be null if assigned
    }
    // ✅ Get all Facility Managers
    @GetMapping
    public List<User> getAllFacilityManagers() {
        return userRepository.findByRole("FACILITY_MANAGER");
    }

    // ✅ Create new Facility Manager
    @PostMapping
    public User createFacilityManager(@RequestBody User manager) {
        manager.setRole("FACILITY_MANAGER");  // enforce role
        manager.setActive(true);
        return userRepository.save(manager);
    }

    // ✅ Get Facility Manager by ID
    @GetMapping("/{id}")
    public User getFacilityManager(@PathVariable Long id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Manager not found"));

        if (!"FACILITY_MANAGER".equals(user.getRole())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "User is not a Facility Manager");
        }

        return user;
    }

    // ✅ Update Facility Manager
    @PutMapping("/{id}")
    public User updateFacilityManager(@PathVariable Long id, @RequestBody User updatedManager) {
        User manager = userRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Manager not found"));

        if (!"FACILITY_MANAGER".equals(manager.getRole())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "User is not a Facility Manager");
        }

        // Update allowed fields
        manager.setFirstName(updatedManager.getFirstName());
        manager.setLastName(updatedManager.getLastName());
        manager.setEmail(updatedManager.getEmail());
        manager.setPhone(updatedManager.getPhone());
        manager.setUsername(updatedManager.getUsername());
        manager.setActive(updatedManager.isActive());

        return userRepository.save(manager);
    }

    // ✅ Delete Facility Manager
    @DeleteMapping("/{id}")
    public String deleteFacilityManager(@PathVariable Long id) {
        User manager = userRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Manager not found"));

        if (!"FACILITY_MANAGER".equals(manager.getRole())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "User is not a Facility Manager");
        }

        userRepository.delete(manager);
        return "Facility Manager deleted successfully";
    }
}
