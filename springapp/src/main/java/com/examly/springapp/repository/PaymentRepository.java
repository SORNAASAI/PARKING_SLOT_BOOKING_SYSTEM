package com.examly.springapp.repository;


import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.examly.springapp.model.Payment;

public interface PaymentRepository extends JpaRepository<Payment,Long>{
     Optional<Payment> findByTransactionId(String transactionId);
    @Query("SELECT p FROM Payment p WHERE p.booking.bookingId = :bookingId")
Payment findByBookingId(@Param("bookingId") Long bookingId);

     boolean existsByTransactionId(String transactionId);

}
