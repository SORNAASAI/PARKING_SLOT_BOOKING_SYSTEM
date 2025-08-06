package com.examly.springapp.controller;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.examly.springapp.model.Facility;
import com.examly.springapp.service.FacilityService;
@RestController
@RequestMapping("/api/facility")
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
}
