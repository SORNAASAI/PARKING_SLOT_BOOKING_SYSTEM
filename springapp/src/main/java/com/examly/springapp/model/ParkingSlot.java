package com.examly.springapp.model;

import java.util.List;

import com.fasterxml.jackson.annotation.JsonBackReference;
import com.fasterxml.jackson.annotation.JsonManagedReference;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;

@Entity
public class ParkingSlot {
    @Id
    @GeneratedValue(strategy=GenerationType.IDENTITY)
    private Long slotId;
    private String slotNumber;
    private String slotType;         // e.g. Compact, Large, Handicapped
    private boolean available;
    private double hourlyRate;
    private String location;

@ManyToOne
@JoinColumn(name = "facility_id")
@JsonBackReference
private Facility facility;
    // Constructors
    public ParkingSlot() {}

    public ParkingSlot(Long slotId, String slotNumber, String slotType, boolean available, double hourlyRate, String location,Facility facility) {
        this.slotId = slotId;
        this.slotNumber = slotNumber;
        this.slotType = slotType;
        this.available = available;
        this.hourlyRate = hourlyRate;
        this.location = location;
        this.facility = facility;
    }


    // Getters and Setters

    public Long getSlotId() {
        return slotId;
    }

    public void setSlotId(Long slotId) {
        this.slotId = slotId;
    }

    public String getSlotNumber() {
        return slotNumber;
    }

    public void setSlotNumber(String slotNumber) {
        this.slotNumber = slotNumber;
    }

    public String getSlotType() {
        return slotType;
    }

    public void setSlotType(String slotType) {
        this.slotType = slotType;
    }

    public boolean isAvailable() {
        return available;
    }

    public void setAvailable(boolean available) {
       this. available = available;
    }

    public double getHourlyRate() {
        return hourlyRate;
    }

    public void setHourlyRate(double hourlyRate) {
        this.hourlyRate = hourlyRate;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }
   public Facility getFacility() {
        return facility;
    }

    public void setFacility(Facility facility) {
        this.facility = facility;
    }
    
}
