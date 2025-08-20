package com.examly.springapp.controller;

import com.examly.springapp.model.User;
import com.examly.springapp.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/user")
//@CrossOrigin(origins = "http://localhost:3000") // Allow React frontend
public class AuthController {

    @Autowired
    private UserRepository userRepository;

    // Register a new user
    @PostMapping("/register")
    public User registerUser(@RequestBody User user) {
        return userRepository.save(user);
    }

    // Get all users (optional, e.g., admin view)
    @GetMapping("/all")
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    // Simple login check (no password hashing, no JWT)
    @PostMapping("/login")
    public User loginUser(@RequestBody User loginRequest) {
        return userRepository.findAll().stream()
                .filter(u -> u.getEmail().equals(loginRequest.getEmail()) &&
                             u.getPassword().equals(loginRequest.getPassword()))
                .findFirst()
                .orElse(null);
    }
}
