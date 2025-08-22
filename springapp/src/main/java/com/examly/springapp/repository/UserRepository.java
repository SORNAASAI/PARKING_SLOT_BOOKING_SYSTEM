package com.examly.springapp.repository;

import java.util.List;

/* backend import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.examly.springapp.model.User;

public interface UserRepository extends JpaRepository<User,Long>{
    Optional<User> findByUsername(String username);
   Optional<User> findByEmail(String email);
   
}*/

import java.util.Optional;

import org.springframework.data.domain.Page;

import org.springframework.data.domain.Pageable;


import org.springframework.data.jpa.repository.JpaRepository;
import com.examly.springapp.model.User;

public interface UserRepository extends JpaRepository<User, Long> {
   Optional<User> findByEmail(String email);
boolean existsByEmail(String email);
 boolean existsByUsername(String username);
  Optional<User> findByUsername(String username);
  List<User> findByRole(String role);
  

    List<User> findByFirstNameContainingIgnoreCaseOrLastNameContainingIgnoreCaseOrEmailContainingIgnoreCase(
        String firstName, String lastName, String email
    );
    Page<User> findByFirstNameContainingIgnoreCaseOrLastNameContainingIgnoreCase(String firstName, String lastName, Pageable pageable);
    Page<User> findByRole(String role, Pageable pageable);
    boolean existsByRole(String role);
}
