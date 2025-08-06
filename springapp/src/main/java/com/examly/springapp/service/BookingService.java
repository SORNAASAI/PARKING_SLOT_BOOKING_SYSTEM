/*package com.examly.springapp.service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.examly.springapp.model.Booking;
import com.examly.springapp.repository.BookingRepository;
@Service
public class BookingService {
    @Autowired
    private BookingRepository bookingRepo;

    public Booking createBooking(Booking booking) {
        booking.setStatus("CONFIRMED");
        return bookingRepo.save(booking);
    }

    public List<Booking> getBookingsByUser(Long userId) {
        return bookingRepo.findByUserId(userId);
    }

    public String cancelBooking(Long bookingId) {
        Optional<Booking> optionalBooking = bookingRepo.findById(bookingId);
        if (optionalBooking.isPresent()) {
            Booking booking = optionalBooking.get();
            booking.setStatus("CANCELLED");
            bookingRepo.save(booking);
            return "Booking cancelled successfully.";
        } else {
            return "Booking not found.";
        }
    }
}*/
/*package com.examly.springapp.service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.examly.springapp.model.Booking;
import com.examly.springapp.model.User;
import com.examly.springapp.repository.BookingRepository;
import com.examly.springapp.repository.UserRepository;
@Service
public class BookingService {
    @Autowired
    private BookingRepository bookingRepo;
@Autowired
private UserRepository userRepo;

   public Booking createBooking(Long userId, Booking booking) {
    User user = userRepo.findById(userId)
        .orElseThrow(() -> new RuntimeException("User not found"));

    booking.setUser(user);
    booking.setStatus("CONFIRMED");

    return bookingRepo.save(booking);
}


    public List<Booking> getBookingsByUser(Long userId) {
        return bookingRepo.findByUserId(userId);
    }

    public String cancelBooking(Long bookingId) {
        Optional<Booking> optionalBooking = bookingRepo.findById(bookingId);
        if (optionalBooking.isPresent()) {
            Booking booking = optionalBooking.get();
            booking.setStatus("CANCELLED");
            bookingRepo.save(booking);
            return "Booking cancelled successfully.";
        } else {
            return "Booking not found.";
        }
    }
     public List<Booking> getAllBookings() {
        return bookingRepo.findAll();
    }
}*/
package com.examly.springapp.service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import com.examly.springapp.model.Booking;
import com.examly.springapp.model.ParkingSlot;
import com.examly.springapp.model.User;
import com.examly.springapp.repository.BookingRepository;
import com.examly.springapp.repository.ParkingSlotRepository;
import com.examly.springapp.repository.UserRepository;
@Service
public class BookingService {
    @Autowired
    private BookingRepository bookingRepo;
@Autowired
private UserRepository userRepo;
@Autowired
private ParkingSlotRepository slotRepository;

  
/*public Booking createBooking(Long userId, Booking booking) {
    Optional<User> userOpt = userRepo.findById(userId);
    Optional<ParkingSlot> slotOpt = slotRepository.findById(booking.getSlot().getSlotId());

    if (userOpt.isPresent() && slotOpt.isPresent()) {
        booking.setUser(userOpt.get());
        booking.setSlot(slotOpt.get());
        booking.setStatus("CONFIRMED");
        return bookingRepo.save(booking);
    } else {
        throw new RuntimeException("User or Slot not found");
    }
}*/
/*public Booking createBooking(Long userId, Booking booking) {
    Optional<User> userOpt = userRepo.findById(userId);
    Optional<ParkingSlot> slotOpt = slotRepository.findById(booking.getSlot().getSlotId());

    if (userOpt.isEmpty() || slotOpt.isEmpty()) {
        throw new RuntimeException("User or Slot not found");
    }

    ParkingSlot slot = slotOpt.get();

    if (!slot.isAvailable()) {
        throw new RuntimeException("Slot is already booked");
    }

    // Proceed to book
    slot.setAvailable(false); // Mark the slot as unavailable
    slotRepository.save(slot); // Save updated slot availability

    booking.setUser(userOpt.get());
    booking.setSlot(slot);
    booking.setStatus("CONFIRMED");

    return bookingRepo.save(booking);
}
*/


/*public Booking createBooking(Long userId, Booking booking) {
    Optional<User> userOpt = userRepo.findById(userId);
    Optional<ParkingSlot> slotOpt = slotRepository.findById(booking.getSlot().getSlotId());

    if (userOpt.isEmpty() || slotOpt.isEmpty()) {
        // ❗ This will return 404 Not Found in the API response
        throw new ResponseStatusException(HttpStatus.NOT_FOUND, "User or Slot not found");
    }

    ParkingSlot slot = slotOpt.get();

    if (!slot.isAvailable()) {
        // ❗ This will return 409 Conflict with a custom message
        throw new ResponseStatusException(HttpStatus.CONFLICT, "Slot is already booked");
    }

    // ✅ Proceed to book
    slot.setAvailable(false); // Mark as unavailable
    slotRepository.save(slot); // Save change

    booking.setUser(userOpt.get());
    booking.setSlot(slot);
    booking.setStatus("CONFIRMED");

    return bookingRepo.save(booking);
}*/
public Booking createBooking(Long userId, Long slotId, Booking booking) {
        // Check user exists
        User user = userRepo.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found with ID: " + userId));

        // Check parking slot exists
        ParkingSlot slot = slotRepository.findById(slotId)
                .orElseThrow(() -> new RuntimeException("Parking slot not found with ID: " + slotId));

        // Check if slot is available
        if (!slot.isAvailable()) {
            throw new RuntimeException("Parking slot is not available.");
        }

        // Set relationships
        booking.setUser(user);
        booking.setSlot(slot);

        // Mark slot as unavailable
        slot.setAvailable(false);
        slotRepository.save(slot);

        // Save booking
        return bookingRepo.save(booking);
    }

    public List<Booking> getBookingsByUser(Long userId) {
        return bookingRepo.findByUser_Id(userId);
    }

    /*public String cancelBooking(Long bookingId) {
        Optional<Booking> optionalBooking = bookingRepo.findById(bookingId);
        if (optionalBooking.isPresent()) {
            Booking booking = optionalBooking.get();
            booking.setStatus("CANCELLED");
            bookingRepo.save(booking);
            return "Booking cancelled successfully.";
        } else {
            return "Booking not found.";
        }
    }*/
    public String cancelBooking(Long bookingId) {
    Optional<Booking> optionalBooking = bookingRepo.findById(bookingId);
    if (optionalBooking.isPresent()) {
        Booking booking = optionalBooking.get();
        booking.setStatus("CANCELLED");
        bookingRepo.save(booking);

        // Make slot available again
        ParkingSlot slot = booking.getSlot();
        slot.setAvailable(true);
        slotRepository.save(slot);

        return "Booking cancelled successfully.";
    } else {
        return "Booking not found.";
    }
}

     public List<Booking> getAllBookings() {
        return bookingRepo.findAll();
    }
}