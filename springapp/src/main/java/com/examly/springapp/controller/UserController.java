/*package com.examly.springapp.controller;

import com.examly.springapp.model.User;
import com.examly.springapp.repository.UserRepository;
import lombok.RequiredArgsConstructor;

import java.util.Map;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/user")
//@CrossOrigin(origins = "http://localhost:3000") // allow React frontend
@RequiredArgsConstructor
public class UserController {

    private final UserRepository userRepository;

    @GetMapping("/{id}")
    public User getProfile(@PathVariable Long id) {
        return userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    @PutMapping("/{id}")
    public User updateProfile(@PathVariable Long id, @RequestBody User updatedUser) {
        User existingUser = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));

        existingUser.setFirstName(updatedUser.getFirstName());
        existingUser.setLastName(updatedUser.getLastName());
        existingUser.setPhone(updatedUser.getPhone());

        return userRepository.save(existingUser);
    }
    @PostMapping("/users/reset-password")
public String resetPassword(@RequestBody Map<String, String> payload) {
    String email = payload.get("email");
    User user = userRepository.findByEmail(email)
        .orElseThrow(() -> new RuntimeException("User not found"));
    // Set a temporary password (for demo)
    String tempPassword = "Temp1234"; 
    user.setPassword(tempPassword); // store as plain text or encoded
    userRepository.save(user);
    return "Temporary password set: " + tempPassword;
}

}
*/
package com.examly.springapp.controller;

import com.examly.springapp.model.User;

import com.examly.springapp.repository.UserRepository;

import com.examly.springapp.service.UserService;

import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import java.util.List;
import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
public class UserController {

    private final UserRepository userRepository;
    private UserService userService;
private PasswordEncoder passwordEncoder;
    /**
     * Get all users
     */
   /*  @GetMapping("/users")
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }*/

    /**
     * Get a user profile by ID
     */
    @GetMapping("/user/{id}")
    public User getProfile(@PathVariable Long id) {
        return userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    /**
     * Update a user profile by ID
     */
    @PutMapping("/user/{id}")
    public User updateProfile(@PathVariable Long id, @RequestBody User updatedUser) {
        User existingUser = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));

        existingUser.setFirstName(updatedUser.getFirstName());
        existingUser.setLastName(updatedUser.getLastName());
        existingUser.setPhone(updatedUser.getPhone());
        existingUser.setRole(updatedUser.getRole()); // role update allowed

        return userRepository.save(existingUser);
    }

    /**
     * Delete a user by ID
     */
    @DeleteMapping("/users/{id}")
    public String deleteUser(@PathVariable Long id) {
        User existingUser = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));
        userRepository.delete(existingUser);
        return "User deleted successfully!";
    }

    /**
     * Reset password by email
     */
    @PostMapping("/user/users/reset-password")
    public String resetPassword(@RequestBody Map<String, String> payload) {
        String email = payload.get("email");
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        // Set a temporary password (for demo only; should be sent by email)
        String tempPassword = "Temp1234";
        user.setPassword(tempPassword); // ideally encode before saving
        userRepository.save(user);

        return "Temporary password set for " + email + ": " + tempPassword;
    }
    @GetMapping("/users/search")
public List<User> searchUsers(@RequestParam(required = false) String role,
                              @RequestParam(required = false) String name) {
    if (role != null) {
        return userRepository.findByRole(role);
    } else if (name != null) {
        return userRepository.findByFirstNameContainingIgnoreCaseOrLastNameContainingIgnoreCaseOrEmailContainingIgnoreCase(
                name, name, name
        );
    } else {
        return userRepository.findAll();
    }
}
/* old @PutMapping("/user/{id}/password")
    public ResponseEntity<String> changePassword(@PathVariable Long id, @RequestBody Map<String, String> payload) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));

        String oldPassword = payload.get("oldPassword");
        String newPassword = payload.get("newPassword");
        
        if (!user.getPassword().equals(oldPassword)) {
            return ResponseEntity.badRequest().body("Old password is incorrect");
        }

        user.setPassword(newPassword); // should encode
        userRepository.save(user);

        return ResponseEntity.ok("Password updated successfully");
    }
*/
@PutMapping("/user/{id}/password")
public ResponseEntity<String> changePassword(@PathVariable Long id, @RequestBody Map<String, String> payload) {
    User user = userRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("User not found"));

    String oldPassword = payload.get("oldPassword");
    String newPassword = payload.get("newPassword");

    // Debugging logs
    System.out.println("Entered Old Password: " + oldPassword);
    System.out.println("Stored Hashed Password: " + user.getPassword());
    System.out.println("Matches? " + passwordEncoder.matches(oldPassword, user.getPassword()));

    if (!passwordEncoder.matches(oldPassword, user.getPassword())) {
        return ResponseEntity.badRequest().body("Old password is incorrect");
    }

    user.setPassword(passwordEncoder.encode(newPassword));
    userRepository.save(user);

    return ResponseEntity.ok("Password updated successfully");
}

   // 🚀 NEW: Deactivate account
    @PutMapping("/user/{id}/deactivate")
    public ResponseEntity<String> deactivateUser(@PathVariable Long id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));

        user.setActive(false); // mark inactive instead of delete
        userRepository.save(user);

        return ResponseEntity.ok("Account deactivated successfully");
    }

    
}