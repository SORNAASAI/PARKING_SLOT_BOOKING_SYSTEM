/*package com.examly.springapp.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.examly.springapp.model.Booking;
import com.examly.springapp.service.BookingService;

@RestController
@RequestMapping("/api/bookings")
//@CrossOrigin(origins = "http://localhost:3000") // allow React frontend
public class BookingController {

    @Autowired
    private BookingService bookingService;

    // Create booking
    @PostMapping("/create/{userId}/slot/{slotId}")
    public Booking createBooking(@PathVariable Long userId,
                                 @PathVariable Long slotId,
                                 @RequestBody Booking booking) {
        return bookingService.createBooking(userId, slotId, booking);
    }

    // Get all bookings
    @GetMapping
    public List<Booking> getAllBookings() {
        return bookingService.getAllBookings();
    }

    // Get bookings by username
    @GetMapping("/user/{username}")
    public List<Booking> getBookingsByUser(@PathVariable String username) {
        return bookingService.getBookingsByUsername(username);
    }

    // Get booking by ID
    @GetMapping("/{bookingId}")
    public Booking getBookingById(@PathVariable Long bookingId) {
        return bookingService.getBookingById(bookingId);
    }

    // Cancel booking
    @PutMapping("/cancel/{bookingId}")
    public String cancelBooking(@PathVariable Long bookingId) {
        return bookingService.cancelBooking(bookingId);
    }
}
*/
package com.examly.springapp.controller;

import com.examly.springapp.dto.BookingDTO;
import com.examly.springapp.model.Booking;
import com.examly.springapp.service.BookingService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/bookings")  
public class BookingController {

    @Autowired
    private BookingService bookingService;

    // ✅ Create booking (returns entity because React might need bookingId etc.)
    @PostMapping("/create/{userId}/{slotId}")
    public Booking createBooking(@PathVariable Long userId,
                                 @PathVariable Long slotId,
                                 @RequestBody Booking booking) {
        return bookingService.createBooking(userId, slotId, booking);
    }

    // ✅ Get all bookings (returns DTO list)
    @GetMapping
    public List<BookingDTO> getAllBookings() {
        return bookingService.getAllBookings();
    }

    // ✅ Get bookings by username (returns DTO list)
    @GetMapping("/user/{username}")
    public List<BookingDTO> getBookingsByUsername(@PathVariable String username) {
        return bookingService.getBookingsByUsername(username);
    }

    // ✅ Get booking by ID (returns DTO)
    @GetMapping("/{bookingId}")
    public BookingDTO getBookingById(@PathVariable Long bookingId) {
        return bookingService.getBookingById(bookingId);
    }

    // ✅ Cancel booking
    @PutMapping("/cancel/{bookingId}")
    public String cancelBooking(@PathVariable Long bookingId) {
        return bookingService.cancelBooking(bookingId);
    }
    @PutMapping("/update/{bookingId}/{userId}")
    public ResponseEntity<BookingDTO> updateBooking(
            @PathVariable Long bookingId,
            @PathVariable Long userId,
            @RequestBody Booking updatedBooking) {
        try {
            BookingDTO booking = bookingService.updateBooking(bookingId, userId, updatedBooking);
            return ResponseEntity.ok(booking);
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(null);
        }
    }

}
