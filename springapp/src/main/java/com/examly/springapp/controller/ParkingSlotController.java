package com.examly.springapp.controller;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.examly.springapp.model.ParkingSlot;
import com.examly.springapp.service.ParkingSlotService;
@RestController
@RequestMapping("/api/slots")
public class ParkingSlotController {
    @Autowired
    private ParkingSlotService service;

    @PostMapping("/create")
    public ParkingSlot create(@RequestBody ParkingSlot slot) {
        return service.createSlot(slot);
    }

    @GetMapping("/all")
    public List<ParkingSlot> getAll() {
        return service.getAllSlots();
    }

    @GetMapping("/available")
    public List<ParkingSlot> getAvailable() {
        return service.getAvailableSlots();
    }

   /*  @PutMapping("/update/{id}")
    public ParkingSlot update(@PathVariable Long id, @RequestBody ParkingSlot slot) {
        return service.updateSlot(id, slot);
    }*/
   /* @PutMapping("/updateAvailability/{id}")
public ParkingSlot updateAvailability(@PathVariable Long id, @RequestBody Map<String, Boolean> request) {
    boolean available = request.get("available");
    return service.updateSlotAvailability(id, available);
}*/

}

