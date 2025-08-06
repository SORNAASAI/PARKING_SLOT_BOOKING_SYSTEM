package com.examly.springapp.service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.examly.springapp.model.User;
import com.examly.springapp.repository.UserRepository;
@Service
public class UserService {
   @Autowired
    private UserRepository userRepository;

    // Create
    /*public User createUser(User user) {
        if (user.getBookings() != null) {
        for (var booking : user.getBookings()) {
            booking.setUser(user);
        }
    }
        return userRepository.save(user);
    }*/
public User createUser(User user) {
    if (user.getBookings() != null) {
        for (var booking : user.getBookings()) {
            booking.setUser(user);
        }
    }

    if (user.getVehicles() != null) {
        for (var vehicle : user.getVehicles()) {
            vehicle.setUser(user);
        }
    }

    return userRepository.save(user);
}

    // Read all
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    // Read by ID
    public Optional<User> getUserById(Long id) {
        return userRepository.findById(id);
    }

    // Update
    public User updateUser(Long id, User updatedUser) {
        User existingUser = userRepository.findById(id).orElseThrow(() -> new RuntimeException("User not found"));
        existingUser.setUsername(updatedUser.getUsername());
        existingUser.setEmail(updatedUser.getEmail());
        existingUser.setPassword(updatedUser.getPassword());
        existingUser.setFirstName(updatedUser.getFirstName());
        existingUser.setLastName(updatedUser.getLastName());
        existingUser.setPhone(updatedUser.getPhone());
        existingUser.setRole(updatedUser.getRole());
        existingUser.setActive(updatedUser.getActive());
        existingUser.setLastLogin(updatedUser.getLastLogin());
        existingUser.setEmailVerified(updatedUser.getEmailVerified());
        return userRepository.save(existingUser);
    }

    // Delete
    public void deleteUser(Long id) {
        userRepository.deleteById(id);
    }
}

