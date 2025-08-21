
/*package com.examly.springapp.service;

import com.examly.springapp.model.Booking;
import com.examly.springapp.model.ParkingSlot;
import com.examly.springapp.model.User;
import com.examly.springapp.repository.BookingRepository;
import com.examly.springapp.repository.ParkingSlotRepository;
import com.examly.springapp.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class BookingService {

    @Autowired
    private BookingRepository bookingRepo;

    @Autowired
    private UserRepository userRepo;

    @Autowired
    private ParkingSlotRepository slotRepo;

    // ✅ Create booking
    public Booking createBooking(Long userId, Long slotId, Booking booking) {
        User user = userRepo.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found with ID: " + userId));

        ParkingSlot slot = slotRepo.findById(slotId)
                .orElseThrow(() -> new RuntimeException("Parking slot not found with ID: " + slotId));

        if (!slot.isAvailable()) {
            throw new RuntimeException("Parking slot is not available.");
        }

        booking.setUser(user);
        booking.setSlot(slot);
        booking.setStatus(Booking.BookingStatus.PENDING);
        booking.setCreatedDate(LocalDateTime.now());
        booking.setLastModified(LocalDateTime.now());

        slot.setAvailable(false);
        slotRepo.save(slot);

        return bookingRepo.save(booking);
    }

    // ✅ Get all bookings
    public List<Booking> getAllBookings() {
        return bookingRepo.findAll();
    }

    // ✅ Get bookings by username
    public List<Booking> getBookingsByUsername(String username) {
        return bookingRepo.findByUserUsername(username);
    }

    // ✅ Get booking by ID
    public Booking getBookingById(Long bookingId) {
        return bookingRepo.findById(bookingId)
                .orElseThrow(() -> new RuntimeException("Booking not found with ID: " + bookingId));
    }

    // ✅ Cancel booking
    public String cancelBooking(Long bookingId) {
        Booking booking = bookingRepo.findById(bookingId)
                .orElseThrow(() -> new RuntimeException("Booking not found with ID: " + bookingId));

        booking.setStatus(Booking.BookingStatus.CANCELLED);
        booking.setLastModified(LocalDateTime.now());
        bookingRepo.save(booking);

        // Make the slot available again
        ParkingSlot slot = booking.getSlot();
        slot.setAvailable(true);
        slotRepo.save(slot);

        return "Booking cancelled successfully";
    }
}
*/
package com.examly.springapp.service;

import com.examly.springapp.dto.BookingDTO;
import com.examly.springapp.model.Booking;
import com.examly.springapp.model.ParkingSlot;
import com.examly.springapp.model.User;
import com.examly.springapp.repository.BookingRepository;
import com.examly.springapp.repository.ParkingSlotRepository;
import com.examly.springapp.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class BookingService {

    @Autowired
    private BookingRepository bookingRepo;

    @Autowired
    private UserRepository userRepo;

    @Autowired
    private ParkingSlotRepository slotRepo;
@Autowired
private NotificationService notificationService;
    // ✅ Create booking (returns entity because we need to persist it)
    public Booking createBooking(Long userId, Long slotId, Booking booking) {
        User user = userRepo.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found with ID: " + userId));

        ParkingSlot slot = slotRepo.findById(slotId)
                .orElseThrow(() -> new RuntimeException("Parking slot not found with ID: " + slotId));

        if (!slot.isAvailable()) {
            throw new RuntimeException("Parking slot is not available.");
        }

        booking.setUser(user);
        booking.setSlot(slot);
        booking.setStatus(Booking.BookingStatus.PENDING);
        booking.setCreatedDate(LocalDateTime.now());
        booking.setLastModified(LocalDateTime.now());

        slot.setAvailable(false);
        slotRepo.save(slot);
Booking savedBooking = bookingRepo.save(booking);

        // ✅ Send notification
        notificationService.sendNotification(
                user.getId(),
                "Your booking #" + savedBooking.getBookingId() + " is confirmed.",
                "BOOKING",
                savedBooking.getBookingId()
        );
        return bookingRepo.save(booking);
    }

    // ✅ Get all bookings (returns DTO list)
    public List<BookingDTO> getAllBookings() {
        return bookingRepo.findAll()
                .stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    // ✅ Get bookings by username (returns DTO list)
    public List<BookingDTO> getBookingsByUsername(String username) {
        return bookingRepo.findByUserUsername(username)
                .stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    // ✅ Get booking by ID (returns DTO)
    public BookingDTO getBookingById(Long bookingId) {
        Booking booking = bookingRepo.findById(bookingId)
                .orElseThrow(() -> new RuntimeException("Booking not found with ID: " + bookingId));
        return toDTO(booking);
    }

    // ✅ Cancel booking (returns message string)
    public String cancelBooking(Long bookingId) {
        Booking booking = bookingRepo.findById(bookingId)
                .orElseThrow(() -> new RuntimeException("Booking not found with ID: " + bookingId));

        booking.setStatus(Booking.BookingStatus.CANCELLED);
        booking.setLastModified(LocalDateTime.now());
        bookingRepo.save(booking);

        // Make the slot available again
        ParkingSlot slot = booking.getSlot();
        slot.setAvailable(true);
        slotRepo.save(slot);
 notificationService.sendNotification(
                booking.getUser().getId(),
                "Your booking #" + booking.getBookingId() + " has been cancelled.",
                "BOOKING",
                bookingId
        );
        return "Booking cancelled successfully";
    }

    // ✅ Helper: Convert Entity → DTO
    private BookingDTO toDTO(Booking booking) {
        BookingDTO dto = new BookingDTO();
        dto.setBookingId(booking.getBookingId());
        dto.setVehicleNumber(booking.getVehicleNumber());
        dto.setStatus(booking.getStatus().name());
        dto.setTotalCost(booking.getTotalCost());
        dto.setStartTime(booking.getStartTime());
        dto.setEndTime(booking.getEndTime());

        if (booking.getSlot() != null) {
            dto.setSlotNumber(booking.getSlot().getSlotNumber());
            dto.setSlotType(booking.getSlot().getSlotType());
            dto.setLocation(booking.getSlot().getLocation());

            if (booking.getSlot().getFacility() != null) {
                dto.setFacilityName(booking.getSlot().getFacility().getFacilityName());
            }
        }

        return dto;
    }
    public BookingDTO updateBooking(Long bookingId, Long userId, Booking updatedBooking) {
        Booking existing = bookingRepo.findById(bookingId)
                .orElseThrow(() -> new RuntimeException("Booking not found with ID: " + bookingId));

        if (!existing.getUser().getId().equals(userId)) {
            throw new RuntimeException("You can only edit your own bookings");
        }

        // Only allow updates if booking is not completed or cancelled
        if (existing.getStatus() == Booking.BookingStatus.COMPLETED ||
            existing.getStatus() == Booking.BookingStatus.CANCELLED) {
            throw new RuntimeException("Cannot edit completed or cancelled bookings");
        }

        // Update fields
        existing.setVehicleNumber(updatedBooking.getVehicleNumber());
        existing.setStartTime(updatedBooking.getStartTime());
        existing.setEndTime(updatedBooking.getEndTime());
        existing.setTotalCost(updatedBooking.getTotalCost());

        // Save and return DTO
        Booking saved = bookingRepo.save(existing);
        return toDTO(saved);
    }
    
}
