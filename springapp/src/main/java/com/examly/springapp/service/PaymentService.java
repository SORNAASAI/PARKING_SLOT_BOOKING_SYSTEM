/*package com.examly.springapp.service;

import com.examly.springapp.model.Booking;
import com.examly.springapp.model.Payment;
import com.examly.springapp.repository.BookingRepository;
import com.examly.springapp.repository.PaymentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
public class PaymentService {

    @Autowired
    private PaymentRepository paymentRepository;

    @Autowired
    private BookingRepository bookingRepository;

    // Create payment
    public Payment createPayment(Long bookingId, Payment paymentRequest) {
        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new RuntimeException("Booking not found"));

        if (booking.getStatus() == Booking.BookingStatus.CANCELLED) {
            throw new RuntimeException("Cannot make payment for a cancelled booking.");
        }

        // Check existing payment
        Payment existingPayment = paymentRepository.findByBookingId(bookingId);
        if (existingPayment != null) {
            switch (existingPayment.getStatus()) {
                case COMPLETED:
                    throw new RuntimeException("Payment already completed for this booking.");
                case FAILED:
                case REFUNDED:
                    paymentRepository.delete(existingPayment); // remove old payment
                    break;
                case PENDING:
                    return existingPayment; // return existing PENDING payment
            }
        }

        // Create new payment
        Payment newPayment = new Payment();
        newPayment.setAmount(paymentRequest.getAmount());
        newPayment.setPaymentMethod(paymentRequest.getPaymentMethod());
        newPayment.setTransactionId(UUID.randomUUID().toString() + "-" + System.currentTimeMillis());
        newPayment.setPaymentDate(new java.sql.Timestamp(System.currentTimeMillis()));
        newPayment.setStatus(Payment.PaymentStatus.PENDING);
        newPayment.setBooking(booking);

        return paymentRepository.save(newPayment);
    }

    // Refund payment
    public Payment refundPayment(Long bookingId) {
        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new RuntimeException("Booking not found with ID: " + bookingId));

        Payment payment = booking.getPayment();
        if (payment == null || payment.getStatus() != Payment.PaymentStatus.COMPLETED) {
            throw new RuntimeException("No completed payment to refund.");
        }

        payment.setStatus(Payment.PaymentStatus.REFUNDED);
        payment.setRefundAmount(payment.getAmount());
        return paymentRepository.save(payment);
    }

    // Get all payments
    public List<Payment> getAllPayments() {
        return paymentRepository.findAll();
    }
}
*/
package com.examly.springapp.service;

import java.util.List;
import java.util.UUID;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.examly.springapp.model.Booking;
import com.examly.springapp.model.Payment;
import com.examly.springapp.repository.BookingRepository;
import com.examly.springapp.repository.PaymentRepository;

@Service
public class PaymentService {

    @Autowired
    private PaymentRepository paymentRepository;

    @Autowired
    private BookingRepository bookingRepository;

    @Autowired
    private NotificationService notificationService; // ✅ Inject NotificationService

    // ✅ Create payment
    public Payment createPayment(Long bookingId, Payment paymentRequest) {
        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new RuntimeException("Booking not found"));

        if (booking.getStatus() == Booking.BookingStatus.CANCELLED) {
            throw new RuntimeException("Cannot make payment for a cancelled booking.");
        }

        // Check existing payment
        Payment existingPayment = paymentRepository.findByBookingId(bookingId);
        if (existingPayment != null) {
            switch (existingPayment.getStatus()) {
                case COMPLETED:
                    throw new RuntimeException("Payment already completed for this booking.");
                case FAILED:
                case REFUNDED:
                    paymentRepository.delete(existingPayment); // remove old payment
                    break;
                case PENDING:
                    return existingPayment; // return existing PENDING payment
            }
        }

        // Create new payment
        Payment newPayment = new Payment();
        newPayment.setAmount(paymentRequest.getAmount());
        newPayment.setPaymentMethod(paymentRequest.getPaymentMethod());
        newPayment.setTransactionId(UUID.randomUUID().toString() + "-" + System.currentTimeMillis());
        newPayment.setPaymentDate(new java.sql.Timestamp(System.currentTimeMillis()));
        newPayment.setStatus(Payment.PaymentStatus.PENDING);
        newPayment.setBooking(booking);

        Payment savedPayment = paymentRepository.save(newPayment);

        // ✅ Send notification for payment initiation
        notificationService.sendNotification(
                booking.getUser().getId(),
                "Payment of ₹" + savedPayment.getAmount() + " for booking #" + bookingId + " has been initiated.",
                "PAYMENT",
                savedPayment.getPaymentId()
        );

        return savedPayment;
    }

    // ✅ Refund payment
    public Payment refundPayment(Long bookingId) {
        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new RuntimeException("Booking not found with ID: " + bookingId));

        Payment payment = booking.getPayment();
        if (payment == null || payment.getStatus() != Payment.PaymentStatus.COMPLETED) {
            throw new RuntimeException("No completed payment to refund.");
        }

        payment.setStatus(Payment.PaymentStatus.REFUNDED);
        payment.setRefundAmount(payment.getAmount());
        Payment refundedPayment = paymentRepository.save(payment);

        // ✅ Send refund notification
        notificationService.sendNotification(
                booking.getUser().getId(),
                "Your payment of ₹" + refundedPayment.getRefundAmount() + " for booking #" + bookingId + " has been refunded.",
                "PAYMENT",
                refundedPayment.getPaymentId()
        );

        return refundedPayment;
    }

    // ✅ Get all payments
    public List<Payment> getAllPayments() {
        return paymentRepository.findAll();
    }
}
