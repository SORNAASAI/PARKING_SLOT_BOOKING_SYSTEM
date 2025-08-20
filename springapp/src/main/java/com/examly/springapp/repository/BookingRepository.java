package com.examly.springapp.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.examly.springapp.model.Booking;

public interface BookingRepository extends JpaRepository<Booking,Long> {
    List<Booking> findByUser_Id(Long userId);
    List<Booking> findByUserUsername(String username);

}
