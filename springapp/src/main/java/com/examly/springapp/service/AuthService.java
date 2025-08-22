
/* without package com.examly.springapp.service;

import com.examly.springapp.dto.RegisterRequest;
import com.examly.springapp.model.User;
import com.examly.springapp.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.HashMap;
import java.util.Map;

@Service
public class AuthService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;
public Map<String, Object> register(RegisterRequest request) {
    if (userRepository.existsByUsername(request.getUsername())) {
        throw new RuntimeException("Username already exists");
    }
    if (userRepository.existsByEmail(request.getEmail())) {
        throw new RuntimeException("Email already exists");
    }

    // ✅ Only allow one ADMIN in the system
    if ("ADMIN".equalsIgnoreCase(request.getRole()) && userRepository.existsByRole("ADMIN")) {
        throw new RuntimeException("An Admin already exists. Only one Admin account is allowed.");
    }

    User user = new User();
    user.setUsername(request.getUsername());
    user.setEmail(request.getEmail());

    // 🔐 Hash the password before saving
    String hashedPassword = passwordEncoder.encode(request.getPassword());
    System.out.println("DEBUG >>> Raw: " + request.getPassword());
    System.out.println("DEBUG >>> Encoded: " + hashedPassword);
    user.setPassword(hashedPassword);

    user.setFirstName(request.getFirstName());
    user.setLastName(request.getLastName());
    user.setPhone(request.getPhone());
    user.setRole(request.getRole() == null ? "USER" : request.getRole());
    user.setActive(true);

    userRepository.save(user);

    Map<String, Object> response = new HashMap<>();
    response.put("message", "Registration successful");
    response.put("username", user.getUsername());
    response.put("role", user.getRole());
    return response;
}

    // ✅ Register user with hashed password
    /*public Map<String, Object> register(RegisterRequest request) {
        if (userRepository.existsByUsername(request.getUsername())) {
            throw new RuntimeException("Username already exists");
        }
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email already exists");
        }

        User user = new User();
        user.setUsername(request.getUsername());
        user.setEmail(request.getEmail());

        // 🔐 Hash the password before saving
        String hashedPassword = passwordEncoder.encode(request.getPassword());
        System.out.println("DEBUG >>> Raw: " + request.getPassword());
        System.out.println("DEBUG >>> Encoded: " + hashedPassword);
        user.setPassword(hashedPassword);

        user.setFirstName(request.getFirstName());
        user.setLastName(request.getLastName());
        user.setPhone(request.getPhone());
        user.setRole(request.getRole() == null ? "USER" : request.getRole());
        user.setActive(true);

        userRepository.save(user);

        Map<String, Object> response = new HashMap<>();
        response.put("message", "Registration successful");
        response.put("username", user.getUsername());
        response.put("role", user.getRole());
        return response;
    }*/

    // ✅ Login using passwordEncoder.matches()
   /* public Map<String, Object> login(String email, String password) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Invalid email or password"));

        // Compare raw password with hashed password in DB
        if (!passwordEncoder.matches(password, user.getPassword())) {
            throw new RuntimeException("Invalid email or password");
        }

        Map<String, Object> response = new HashMap<>();
        response.put("message", "Login successful");
         response.put("id", user.getId());   
        response.put("username", user.getUsername());
        response.put("email", user.getEmail());
        response.put("role", user.getRole());
        return response;
    }*/
    /*public Map<String, Object> login(String email, String password) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid email or password"));

                System.out.println("DEBUG >>> Trying login with " + email);
System.out.println("DEBUG >>> From DB: " + user.getEmail() + " | " + user.getPassword());
System.out.println("DEBUG >>> Matches? " + passwordEncoder.matches(password, user.getPassword()));
        if (!passwordEncoder.matches(password, user.getPassword())) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid email or password");
        }


        Map<String, Object> response = new HashMap<>();
        response.put("message", "Login successful");
        response.put("id", user.getId());
        response.put("username", user.getUsername());
        response.put("email", user.getEmail());
        response.put("role", user.getRole());
        return response;
    }
}
*/
package com.examly.springapp.service;

import com.examly.springapp.dto.LoginResponse;
import com.examly.springapp.dto.RegisterRequest;
import com.examly.springapp.model.User;
import com.examly.springapp.repository.UserRepository;
import com.examly.springapp.security.JwtUtil; // ✅ import your JwtUtil
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.HashMap;
import java.util.Map;

@Service
public class AuthService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private JwtUtil jwtUtil;   // ✅ inject JwtUtil

    // ✅ Register user
    public Map<String, Object> register(RegisterRequest request) {
        if (userRepository.existsByUsername(request.getUsername())) {
            throw new RuntimeException("Username already exists");
        }
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email already exists");
        }

        // ✅ Only allow one ADMIN in the system
        if ("ADMIN".equalsIgnoreCase(request.getRole()) && userRepository.existsByRole("ADMIN")) {
            throw new RuntimeException("An Admin already exists. Only one Admin account is allowed.");
        }

        User user = new User();
        user.setUsername(request.getUsername());
        user.setEmail(request.getEmail());

        // 🔐 Hash the password
        String hashedPassword = passwordEncoder.encode(request.getPassword());
        user.setPassword(hashedPassword);

        user.setFirstName(request.getFirstName());
        user.setLastName(request.getLastName());
        user.setPhone(request.getPhone());
        user.setRole(request.getRole() == null ? "USER" : request.getRole());
        user.setActive(true);

        userRepository.save(user);

        Map<String, Object> response = new HashMap<>();
        response.put("message", "Registration successful");
        response.put("username", user.getUsername());
        response.put("role", user.getRole());

        // ✅ generate token immediately on register
        String token = jwtUtil.generateToken(user.getUsername(), user.getRole());
        response.put("token", token);

        return response;
    }

    // ✅ Login user with JWT
    /*public Map<String, Object> login(String email, String password) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid email or password"));

        if (!passwordEncoder.matches(password, user.getPassword())) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid email or password");
        }

        // ✅ Generate JWT for this user
        String token = jwtUtil.generateToken(user.getUsername(), user.getRole());

        Map<String, Object> response = new HashMap<>();
        response.put("message", "Login successful");
        response.put("id", user.getId());
        response.put("username", user.getUsername());
        response.put("email", user.getEmail());
        response.put("role", user.getRole());
        response.put("token", token);  // 🔑 add token here

        return response;
    }*/
    public LoginResponse login(String email, String password) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid email or password"));

        if (!passwordEncoder.matches(password, user.getPassword())) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid email or password");
        }

        // 🔑 Generate JWT for this user
        String token = jwtUtil.generateToken(user.getUsername(), user.getRole());

        return new LoginResponse(
                "Login successful",
                user.getId(),
                user.getUsername(),
                user.getEmail(),
                user.getRole(),
                token
        );
    }
}
