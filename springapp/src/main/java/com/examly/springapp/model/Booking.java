
package com.examly.springapp.model;

import com.fasterxml.jackson.annotation.JsonBackReference;
import com.fasterxml.jackson.annotation.JsonManagedReference;
import com.fasterxml.jackson.annotation.JsonProperty;

import jakarta.persistence.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
public class Booking {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long bookingId;

    @ManyToOne
    @JoinColumn(name = "user_id")
    @JsonBackReference
    private User user;

    @ManyToOne
    @JoinColumn(name = "slot_id", nullable = false)
    @JsonBackReference(value = "slot-bookings")
    private ParkingSlot slot;

    @OneToOne(mappedBy = "booking", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.LAZY)
    @JsonManagedReference
    private Payment payment;

    private String vehicleNumber;
    private LocalDateTime startTime;
    private LocalDateTime endTime;
    private BigDecimal totalCost;

    @Enumerated(EnumType.STRING)
    private BookingStatus status = BookingStatus.PENDING; // default PENDING

    private LocalDateTime createdDate = LocalDateTime.now();
    private LocalDateTime lastModified = LocalDateTime.now();

    private LocalDateTime checkinTime;
    private LocalDateTime checkoutTime;
    private Integer extendedMinutes = 0;

    public enum BookingStatus {
        PENDING, CONFIRMED, ACTIVE, COMPLETED, CANCELLED
    }

    public Booking() {}

    public Booking(Long bookingId, User user, ParkingSlot slot, String vehicleNumber,
                   LocalDateTime startTime, LocalDateTime endTime, BigDecimal totalCost, BookingStatus status) {
        this.bookingId = bookingId;
        this.user = user;
        this.slot = slot;
        this.vehicleNumber = vehicleNumber;
        this.startTime = startTime;
        this.endTime = endTime;
        this.totalCost = totalCost;
        this.status = status;
    }

    // ======= STATUS CONTROL METHODS =======
    public void confirmBooking() {
        if (this.status != BookingStatus.PENDING) {
            throw new IllegalStateException("Only pending bookings can be confirmed.");
        }
        this.status = BookingStatus.CONFIRMED;
    }

    public void markPending() {
        this.status = BookingStatus.PENDING;
    }

    public void cancelBooking() {
        this.status = BookingStatus.CANCELLED;
    }

    // ======= GETTERS & SETTERS =======
    public Long getBookingId() { return bookingId; }
    public void setBookingId(Long bookingId) { this.bookingId = bookingId; }

    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }

    public ParkingSlot getSlot() { return slot; }
    public void setSlot(ParkingSlot slot) { this.slot = slot; }

    public Payment getPayment() { return payment; }
    public void setPayment(Payment payment) {
        this.payment = payment;
        if (payment != null) {
            payment.setBooking(this); // maintain both sides
        }
    }
@JsonProperty("slotNumber")
public String getSlotNumber() {
    return slot != null ? slot.getSlotNumber() : null;
}

@JsonProperty("slotType")
public String getSlotType() {
    return slot != null ? slot.getSlotType() : null;
}

@JsonProperty("location")
public String getSlotLocation() {
    return slot != null ? slot.getLocation() : null;
}


@JsonProperty("status")
public String getStatusString() {
    return status != null ? status.name() : null;
}

    public String getVehicleNumber() { return vehicleNumber; }
    public void setVehicleNumber(String vehicleNumber) { this.vehicleNumber = vehicleNumber; }

    public LocalDateTime getStartTime() { return startTime; }
    public void setStartTime(LocalDateTime startTime) { this.startTime = startTime; }

    public LocalDateTime getEndTime() { return endTime; }
    public void setEndTime(LocalDateTime endTime) { this.endTime = endTime; }

    public BigDecimal getTotalCost() { return totalCost; }
    public void setTotalCost(BigDecimal totalCost) { this.totalCost = totalCost; }

    public BookingStatus getStatus() { return status; }
    public void setStatus(BookingStatus status) { this.status = status; }

    public LocalDateTime getCreatedDate() { return createdDate; }
    public void setCreatedDate(LocalDateTime createdDate) { this.createdDate = createdDate; }

    public LocalDateTime getLastModified() { return lastModified; }
    public void setLastModified(LocalDateTime lastModified) { this.lastModified = lastModified; }

    public LocalDateTime getCheckinTime() { return checkinTime; }
    public void setCheckinTime(LocalDateTime checkinTime) { this.checkinTime = checkinTime; }

    public LocalDateTime getCheckoutTime() { return checkoutTime; }
    public void setCheckoutTime(LocalDateTime checkoutTime) { this.checkoutTime = checkoutTime; }

    public Integer getExtendedMinutes() { return extendedMinutes; }
    public void setExtendedMinutes(Integer extendedMinutes) { this.extendedMinutes = extendedMinutes; }
}
