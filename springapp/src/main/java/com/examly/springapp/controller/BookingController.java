package com.examly.springapp.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.examly.springapp.model.Booking;
import com.examly.springapp.service.BookingService;
@RestController
@RequestMapping("/api/bookings")
public class BookingController {
     @Autowired
    private BookingService bookingService;

    /*@PostMapping("/create")
    public Booking createBooking(@RequestBody Booking booking) {
        return bookingService.createBooking(booking);
    }*/
     /*@PostMapping("/create/{userId}")
public Booking createBooking(@PathVariable Long userId, @RequestBody Booking booking) {
    return bookingService.createBooking(userId, booking);
}*/

@PostMapping("/create/{userId}/slot/{slotId}")
public Booking createBooking(@PathVariable Long userId, @PathVariable Long slotId, @RequestBody Booking booking) {
    return bookingService.createBooking(userId, slotId, booking);
}


@GetMapping
public List<Booking> getAllBookings() {
    return bookingService.getAllBookings();
}

    @GetMapping("/user/{userId}")
    public List<Booking> getBookingsByUser(@PathVariable Long userId) {
        return bookingService.getBookingsByUser(userId);
    }

    @PutMapping("/cancel/{bookingId}")
    public String cancelBooking(@PathVariable Long bookingId) {
        return bookingService.cancelBooking(bookingId);
    }
}
