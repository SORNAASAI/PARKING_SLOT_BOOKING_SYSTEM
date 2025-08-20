package com.examly.springapp.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.examly.springapp.model.Payment;
import com.examly.springapp.service.PaymentService;

@RestController
@RequestMapping("/api/payments")
//@CrossOrigin(origins = "http://localhost:3000") // allow React frontend
public class PaymentController {

    @Autowired
    private PaymentService paymentService;

    /**
     * Create a new payment for a booking (status will be PENDING)
     */
    @PostMapping("/booking/{bookingId}")
    public ResponseEntity<Payment> createPayment(
            @PathVariable Long bookingId,
            @RequestBody Payment paymentRequest) {
        Payment payment = paymentService.createPayment(bookingId, paymentRequest);
        return ResponseEntity.ok(payment);
    }

    /**
     * Refund a payment for a booking
     */
    @PostMapping("/booking/{bookingId}/refund")
    public ResponseEntity<Payment> refundPayment(@PathVariable Long bookingId) {
        Payment refundedPayment = paymentService.refundPayment(bookingId);
        return ResponseEntity.ok(refundedPayment);
    }

    /**
     * Get all payments
     */
    @GetMapping
    public ResponseEntity<List<Payment>> getAllPayments() {
        List<Payment> payments = paymentService.getAllPayments();
        return ResponseEntity.ok(payments);
    }
}
