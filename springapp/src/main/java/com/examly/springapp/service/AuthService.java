
/*login package com.examly.springapp.service;

import com.examly.springapp.dto.RegisterRequest;
import com.examly.springapp.model.User;
import com.examly.springapp.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;

@Service
public class AuthService {

    @Autowired
    private UserRepository userRepository;

    // Register user (no roles enforced, no security)
    public Map<String, Object> register(RegisterRequest request) {
        if (userRepository.existsByUsername(request.getUsername())) {
            throw new RuntimeException("Username already exists");
        }
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email already exists");
        }

        User user = new User();
        user.setUsername(request.getUsername());
        user.setEmail(request.getEmail());
        user.setPassword(request.getPassword()); // plain text
        user.setFirstName(request.getFirstName());
        user.setLastName(request.getLastName());
        user.setPhone(request.getPhone());
        user.setRole(request.getRole()); // stored, but not used for authorization
        user.setActive(true); // optional

        userRepository.save(user);

        Map<String, Object> response = new HashMap<>();
        response.put("message", "Registration successful");
        response.put("username", user.getUsername());
        response.put("role", user.getRole()); // info only
        return response;
    }

    // Login (plain text check, no JWT/security)
    public Map<String, Object> login(String email, String password) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Invalid email or password"));

        if (!password.equals(user.getPassword())) {
            throw new RuntimeException("Invalid email or password");
        }

        Map<String, Object> response = new HashMap<>();
        response.put("message", "Login successful");
        response.put("username", user.getUsername());
        response.put("role", user.getRole()); // info only
        return response;
    }
}
*/
/*package com.examly.springapp.service;

import com.examly.springapp.dto.RegisterRequest;
import com.examly.springapp.model.User;
import com.examly.springapp.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;

@Service
public class AuthService {

    @Autowired
    private UserRepository userRepository;

    // Hardcoded single admin credentials
    private static final String ADMIN_EMAIL = "sai@gmail.com";
    private static final String ADMIN_PASSWORD = "12345QWERTasdfgZXCVB";

    // Register user
    public Map<String, Object> register(RegisterRequest request) {
        if (userRepository.existsByUsername(request.getUsername())) {
            throw new RuntimeException("Username already exists");
        }
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email already exists");
        }

        // ❌ Prevent anyone else from registering as ADMIN
        if ("ADMIN".equalsIgnoreCase(request.getRole())) {
            throw new RuntimeException("You cannot create a new ADMIN. Only the system-defined admin exists.");
        }

        User user = new User();
        user.setUsername(request.getUsername());
        user.setEmail(request.getEmail());
        user.setPassword(request.getPassword()); // plain text for now
        user.setFirstName(request.getFirstName());
        user.setLastName(request.getLastName());
        user.setPhone(request.getPhone());
        user.setRole(request.getRole() == null ? "USER" : request.getRole()); // default USER if null
        user.setActive(true);

        userRepository.save(user);

        Map<String, Object> response = new HashMap<>();
        response.put("message", "Registration successful");
        response.put("username", user.getUsername());
        response.put("role", user.getRole());
        return response;
    }

    // Login
    public Map<String, Object> login(String email, String password) {
        // ✅ Special case for ADMIN login
        if (ADMIN_EMAIL.equalsIgnoreCase(email)) {
            if (ADMIN_PASSWORD.equals(password)) {
                Map<String, Object> response = new HashMap<>();
                response.put("message", "Admin login successful");
                response.put("username", "Admin");
                response.put("role", "ADMIN");
                return response;
            } else {
                throw new RuntimeException("Invalid email or password for admin");
            }
        }

        // ✅ Normal USER / FACILITY_MANAGER login
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Invalid email or password"));

        if (!password.equals(user.getPassword())) {
            throw new RuntimeException("Invalid email or password");
        }

        Map<String, Object> response = new HashMap<>();
        response.put("message", "Login successful");
        response.put("username", user.getUsername());
        response.put("role", user.getRole());
        return response;
    }
}*/
/*package com.examly.springapp.service;

import com.examly.springapp.dto.RegisterRequest;
import com.examly.springapp.model.User;
import com.examly.springapp.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;

@Service
public class AuthService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    // Hardcoded admin (hashed password)
    private static final String ADMIN_EMAIL = "sai@gmail.com";
    private static final String ADMIN_PASSWORD_HASH =
            "$2a$10$QyT8lA2jsi9QeYXPLk6l0OJHq3K9fUczdlz7YT1Do1B4ezgmO6ij2";  
            // hash for "12345QWERTasdfgZXCVB"

    // Register user
    public Map<String, Object> register(RegisterRequest request) {
        if (userRepository.existsByUsername(request.getUsername())) {
            throw new RuntimeException("Username already exists");
        }
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email already exists");
        }

        if ("ADMIN".equalsIgnoreCase(request.getRole())) {
            throw new RuntimeException("You cannot create a new ADMIN. Only the system-defined admin exists.");
        }

        User user = new User();
        user.setUsername(request.getUsername());
        user.setEmail(request.getEmail());
        // 🔐 Hash the password
        user.setPassword(passwordEncoder.encode(request.getPassword()));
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

    // Login
   public Map<String, Object> login(String email, String password) {
        // ✅ Hardcoded admin check (with hash)
        if (ADMIN_EMAIL.equalsIgnoreCase(email)) {
            if (passwordEncoder.matches(password, ADMIN_PASSWORD_HASH)) {
                Map<String, Object> response = new HashMap<>();
                response.put("message", "Admin login successful");
                response.put("username", "Admin");
                response.put("role", "ADMIN");
                return response;
            } else {
                throw new RuntimeException("Invalid email or password for admin");
            }
        }

        // ✅ Normal user login
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Invalid email or password"));

        if (!passwordEncoder.matches(password, user.getPassword())) {
            throw new RuntimeException("Invalid email or password");
        }

        Map<String, Object> response = new HashMap<>();
        response.put("message", "Login successful");
        response.put("username", user.getUsername());
        response.put("role", user.getRole());
        return response;
    } 
}
*/
package com.examly.springapp.service;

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
    public Map<String, Object> login(String email, String password) {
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
