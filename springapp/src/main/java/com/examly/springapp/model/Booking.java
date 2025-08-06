/*package com.examly.springapp.model;




import java.time.LocalDateTime;

import com.fasterxml.jackson.annotation.JsonBackReference;

import jakarta.persistence.Entity;

import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
@Entity
public class Booking {
    @Id
@GeneratedValue(strategy=GenerationType.IDENTITY)
private Long bookingId;
@ManyToOne
@JoinColumn(name = "user_id")
@JsonBackReference
private User user;


private Long slotId;
private String vehicleNumber;
private LocalDateTime startTime;
private LocalDateTime endTime;
private Double totalCost;
private String status;
public Booking(){

}
public Booking(Long bookingId,Long userId,Long slotId,String vehicleNumber,LocalDateTime startTime,LocalDateTime endTime,Double totalCost,String status)
{
    this.bookingId=bookingId;
   
    this.slotId=slotId;
    this.vehicleNumber=vehicleNumber;
    this.startTime=startTime;
    this.endTime=endTime;
    this.totalCost=totalCost;
    this.status=status;
}
public Long getBookingId() {
    return bookingId;
}
public void setBookingId(Long bookingId) {
    this.bookingId = bookingId;
}
 public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }
public Long getSlotId() {
    return slotId;
}
public void setSlotId(Long slot) {
    this.slotId = slot;
}
public String getVehicleNumber() {
    return vehicleNumber;
}
public void setVehicleNumber(String vehicleNumber) {
    this.vehicleNumber = vehicleNumber;
}
public LocalDateTime getStartTime() {
    return startTime;
}
public void setStartTime(LocalDateTime startTime) {
    this.startTime = startTime;
}
public LocalDateTime getEndTime() {
    return endTime;
}
public void setEndTime(LocalDateTime endTime) {
    this.endTime = endTime;
}
public Double getTotalCost() {
    return totalCost;
}
public void setTotalCost(Double totalCost) {
    this.totalCost = totalCost;
}
public String getStatus() {
    return status;
}
public void setStatus(String status) {
    this.status = status;
}

 }*/
package com.examly.springapp.model;




import java.time.LocalDateTime;

import com.fasterxml.jackson.annotation.JsonBackReference;

import jakarta.persistence.Entity;

import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
@Entity
public class Booking {
    @Id
@GeneratedValue(strategy=GenerationType.IDENTITY)
private Long bookingId;
@ManyToOne
@JoinColumn(name = "user_id")
@JsonBackReference
private User user;
@ManyToOne
@JoinColumn(name = "slot_id", nullable = false)
@JsonBackReference(value = "slot-bookings")
private ParkingSlot slot;


private String vehicleNumber;
private LocalDateTime startTime;
private LocalDateTime endTime;
private Double totalCost;
private String status;
public Booking(){

}
public Booking(Long bookingId,User user, ParkingSlot slot,String vehicleNumber,LocalDateTime startTime,LocalDateTime endTime,Double totalCost,String status)
{
    this.bookingId=bookingId;
   
    this.user = user;
    this.slot = slot;
    this.vehicleNumber=vehicleNumber;
    this.startTime=startTime;
    this.endTime=endTime;
    this.totalCost=totalCost;
    this.status=status;
}
public ParkingSlot getSlot() {
    return slot;
}

public void setSlot(ParkingSlot slot) {
    this.slot = slot;
}

public Long getBookingId() {
    return bookingId;
}
public void setBookingId(Long bookingId) {
    this.bookingId = bookingId;
}
 public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }

public String getVehicleNumber() {
    return vehicleNumber;
}
public void setVehicleNumber(String vehicleNumber) {
    this.vehicleNumber = vehicleNumber;
}
public LocalDateTime getStartTime() {
    return startTime;
}
public void setStartTime(LocalDateTime startTime) {
    this.startTime = startTime;
}
public LocalDateTime getEndTime() {
    return endTime;
}
public void setEndTime(LocalDateTime endTime) {
    this.endTime = endTime;
}
public Double getTotalCost() {
    return totalCost;
}
public void setTotalCost(Double totalCost) {
    this.totalCost = totalCost;
}
public String getStatus() {
    return status;
}
public void setStatus(String status) {
    this.status = status;
}

 }
