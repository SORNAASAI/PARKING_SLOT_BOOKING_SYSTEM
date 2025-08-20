/*package com.examly.springapp.model;

import java.time.LocalDateTime;

import com.fasterxml.jackson.annotation.JsonBackReference;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
@Entity
public class Vehicle {
     @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long vehicleId;

    
    @ManyToOne
    @JsonBackReference
    @JoinColumn(name = "user_id")
    private User user;

    
    private String licensePlate;

    
    private String vehicleType; // e.g., CAR, MOTORCYCLE, TRUCK, VAN

    private String make;
    private String model;
    private String color;

    private Boolean isDefault = false;

    private LocalDateTime createdDate = LocalDateTime.now();
public Vehicle(){
    
}
    // Getters and Setters
public Vehicle(User user, String licensePlate, String vehicleType,
               String make, String model, String color, Boolean isDefault) {
    this.user = user;
    this.licensePlate = licensePlate;
    this.vehicleType = vehicleType;
    this.make = make;
    this.model = model;
    this.color = color;
    this.isDefault = isDefault;
    this.createdDate = LocalDateTime.now();
}

    public Long getVehicleId() {
        return vehicleId;
    }

    public void setVehicleId(Long vehicleId) {
        this.vehicleId = vehicleId;
    }
public User getUser() {
    return user;
}

public void setUser(User user) {
    this.user = user;
}


    public String getLicensePlate() {
        return licensePlate;
    }

    public void setLicensePlate(String licensePlate) {
        this.licensePlate = licensePlate;
    }

    public String getVehicleType() {
        return vehicleType;
    }

    public void setVehicleType(String vehicleType) {
        this.vehicleType = vehicleType;
    }

    public String getMake() {
        return make;
    }

    public void setMake(String make) {
        this.make = make;
    }

    public String getModel() {
        return model;
    }

    public void setModel(String model) {
        this.model = model;
    }

    public String getColor() {
        return color;
    }

    public void setColor(String color) {
        this.color = color;
    }

    public Boolean getIsDefault() {
        return isDefault;
    }

    public void setIsDefault(Boolean isDefault) {
        this.isDefault = isDefault;
    }

    public LocalDateTime getCreatedDate() {
        return createdDate;
    }

    public void setCreatedDate(LocalDateTime createdDate) {
        this.createdDate = createdDate;
    }
}
*/
package com.examly.springapp.model;

import com.fasterxml.jackson.annotation.JsonBackReference;
import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
public class Vehicle {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "vehicle_id")  // match your existing DB column
    private Long id;

    private String licensePlate;
    private String vehicleType;
    private String make;
    private String model;
    private String color;
    private Boolean isDefault = false;

    private LocalDateTime createdDate = LocalDateTime.now();

    @ManyToOne
    @JoinColumn(name = "user_id")
    @JsonBackReference
    private User user;

    public Vehicle() {}

    // Constructor for easy initialization
    public Vehicle(User user, String licensePlate, String vehicleType, String make,
                   String model, String color, Boolean isDefault) {
        this.user = user;
        this.licensePlate = licensePlate;
        this.vehicleType = vehicleType;
        this.make = make;
        this.model = model;
        this.color = color;
        this.isDefault = isDefault != null ? isDefault : false;
        this.createdDate = LocalDateTime.now();
    }

    // Getters & Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getLicensePlate() { return licensePlate; }
    public void setLicensePlate(String licensePlate) { this.licensePlate = licensePlate; }

    public String getVehicleType() { return vehicleType; }
    public void setVehicleType(String vehicleType) { this.vehicleType = vehicleType; }

    public String getMake() { return make; }
    public void setMake(String make) { this.make = make; }

    public String getModel() { return model; }
    public void setModel(String model) { this.model = model; }

    public String getColor() { return color; }
    public void setColor(String color) { this.color = color; }

    public Boolean getIsDefault() { return isDefault; }
    public void setIsDefault(Boolean isDefault) { this.isDefault = isDefault; }

    public LocalDateTime getCreatedDate() { return createdDate; }
    public void setCreatedDate(LocalDateTime createdDate) { this.createdDate = createdDate; }

    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }
}
