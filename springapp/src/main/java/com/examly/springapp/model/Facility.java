/*package com.examly.springapp.model;

import java.util.List;

import com.fasterxml.jackson.annotation.JsonManagedReference;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
@Entity
public class Facility {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long facilityId;

    private String facilityName;
    private String location;
    private String description;

    @OneToMany(mappedBy = "facility", cascade = CascadeType.ALL)
    @JsonManagedReference
    private List<ParkingSlot> parkingSlots;

    // Getters and Setters
    public Long getFacilityId() { return facilityId; }
    public void setFacilityId(Long facilityId) { this.facilityId = facilityId; }

    public String getFacilityName() { return facilityName; }
    public void setFacilityName(String facilityName) { this.facilityName = facilityName; }

    public String getLocation() { return location; }
    public void setLocation(String location) { this.location = location; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public List<ParkingSlot> getParkingSlots() { return parkingSlots; }
    public void setParkingSlots(List<ParkingSlot> parkingSlots) { this.parkingSlots = parkingSlots; }
}

*/
/*package com.examly.springapp.model;

import java.util.List;

import com.fasterxml.jackson.annotation.JsonManagedReference;
import jakarta.persistence.*;

@Entity
public class Facility {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long facilityId;

    private String facilityName;
    private String location;
    private String description;

    @OneToMany(mappedBy = "facility", cascade = CascadeType.ALL)
    @JsonManagedReference
    private List<ParkingSlot> parkingSlots;

    // 👇 New relation to User (Facility Manager)
    @ManyToOne
    @JoinColumn(name = "manager_id")
    private User manager;

    // --- Constructors ---
    public Facility() {
        // default no-args constructor (required by JPA)
    }

    public Facility(Long facilityId, String facilityName, String location, String description,
                    List<ParkingSlot> parkingSlots, User manager) {
        this.facilityId = facilityId;
        this.facilityName = facilityName;
        this.location = location;
        this.description = description;
        this.parkingSlots = parkingSlots;
        this.manager = manager;
    }

    public Facility(String facilityName, String location, String description, User manager) {
        this.facilityName = facilityName;
        this.location = location;
        this.description = description;
        this.manager = manager;
    }

    // --- Getters & Setters ---
    public Long getFacilityId() { return facilityId; }
    public void setFacilityId(Long facilityId) { this.facilityId = facilityId; }

    public String getFacilityName() { return facilityName; }
    public void setFacilityName(String facilityName) { this.facilityName = facilityName; }

    public String getLocation() { return location; }
    public void setLocation(String location) { this.location = location; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public List<ParkingSlot> getParkingSlots() { return parkingSlots; }
    public void setParkingSlots(List<ParkingSlot> parkingSlots) { this.parkingSlots = parkingSlots; }

    public User getManager() { return manager; }
    public void setManager(User manager) { this.manager = manager; }
}*/
package com.examly.springapp.model;

import java.util.List;
import com.fasterxml.jackson.annotation.JsonManagedReference;
import com.fasterxml.jackson.annotation.JsonBackReference;


import jakarta.persistence.*;

@Entity
public class Facility {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long facilityId;

    private String facilityName;
    private String location;
    private String description;

    @OneToMany(mappedBy = "facility", cascade = CascadeType.ALL,orphanRemoval = true)
    @JsonManagedReference
    //@JsonIgnoreProperties("facility")
    private List<ParkingSlot> parkingSlots;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "manager_id")
    @JsonBackReference
    private User manager;

    public Facility() {}
    // Getters & Setters
    public Long getFacilityId() { return facilityId; }
    public void setFacilityId(Long facilityId) { this.facilityId = facilityId; }
    public String getFacilityName() { return facilityName; }
    public void setFacilityName(String facilityName) { this.facilityName = facilityName; }
    public String getLocation() { return location; }
    public void setLocation(String location) { this.location = location; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public List<ParkingSlot> getParkingSlots() { return parkingSlots; }
    public void setParkingSlots(List<ParkingSlot> parkingSlots) { this.parkingSlots = parkingSlots; }
    public User getManager() { return manager; }
    public void setManager(User manager) { this.manager = manager; }
    public Facility(Long facilityId, String facilityName, String location, String description,
                    List<ParkingSlot> parkingSlots, User manager) {
        this.facilityId = facilityId;
        this.facilityName = facilityName;
        this.location = location;
        this.description = description;
        this.parkingSlots = parkingSlots;
        this.manager = manager;
    }
    

}

