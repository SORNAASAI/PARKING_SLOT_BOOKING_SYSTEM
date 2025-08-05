package com.examly.springapp.model;



import java.math.BigDecimal;
import java.time.LocalDateTime;

import jakarta.persistence.Entity;

import jakarta.persistence.Id;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
@Entity
public class Booking {
    @Id
@GeneratedValue(strategy=GenerationType.IDENTITY)
private Long bookingId;
private Long userId;
private Long slotId;
private String vehicleNumber;
private LocalDateTime startTime;
private LocalDateTime endTime;
private BigDecimal totalCost;
private String status;
public Booking(){

}
public Booking(Long bookingId,Long userId,Long slotId,String vehicleNumber,LocalDateTime startTime,LocalDateTime endTime,BigDecimal totalCost,String status)
{
    this.bookingId=bookingId;
    this.userId=userId;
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
public Long getUserId() {
    return userId;
}
public void setUserId(Long userId) {
    this.userId = userId;
}
public Long getSlotId() {
    return slotId;
}
public void setSlotId(Long slotId) {
    this.slotId = slotId;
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
public BigDecimal getTotalCost() {
    return totalCost;
}
public void setTotalCost(BigDecimal totalCost) {
    this.totalCost = totalCost;
}
public String getStatus() {
    return status;
}
public void setStatus(String status) {
    this.status = status;
}

 }
