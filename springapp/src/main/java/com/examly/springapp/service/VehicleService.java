/*package com.examly.springapp.service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.examly.springapp.model.User;
import com.examly.springapp.model.Vehicle;
import com.examly.springapp.repository.UserRepository;
import com.examly.springapp.repository.VehicleRepository;
@Service
public class VehicleService {
    @Autowired
    private VehicleRepository vehicleRepository;
@Autowired
private UserRepository userRepository;

    // Create
   public Vehicle createVehicle(Long userId, Vehicle vehicle) {
    User user = userRepository.findById(userId)
        .orElseThrow(() -> new RuntimeException("User not found with ID: " + userId));

    vehicle.setUser(user);
    return vehicleRepository.save(vehicle);
}

    // Read all
    public List<Vehicle> getAllVehicles() {
        return vehicleRepository.findAll();
    }

    // Read by ID
    public Optional<Vehicle> getVehicleById(Long id) {
        return vehicleRepository.findById(id);
    }

    // Read by user ID
    public List<Vehicle> getVehiclesByUserId(Long userId) {
        return vehicleRepository.findByUserId(userId);
    }

    // Update
    public Vehicle updateVehicle(Long id, Vehicle vehicleDetails) {
        Vehicle vehicle = vehicleRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Vehicle not found"));

        vehicle.setLicensePlate(vehicleDetails.getLicensePlate());
        vehicle.setVehicleType(vehicleDetails.getVehicleType());
        vehicle.setMake(vehicleDetails.getMake());
        vehicle.setModel(vehicleDetails.getModel());
        vehicle.setColor(vehicleDetails.getColor());
        vehicle.setIsDefault(vehicleDetails.getIsDefault());

        return vehicleRepository.save(vehicle);
    }

    // Delete
    public void deleteVehicle(Long id) {
        vehicleRepository.deleteById(id);
    }
}*/
package com.examly.springapp.service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.examly.springapp.model.User;
import com.examly.springapp.model.Vehicle;
import com.examly.springapp.repository.UserRepository;
import com.examly.springapp.repository.VehicleRepository;

@Service
public class VehicleService {

    @Autowired
    private VehicleRepository vehicleRepository;

    @Autowired
    private UserRepository userRepository;

    // ✅ Create vehicle
    public Vehicle createVehicle(Long userId, Vehicle vehicle) {
        User user = userRepository.findById(userId)
            .orElseThrow(() -> new RuntimeException("User not found with ID: " + userId));
        vehicle.setUser(user);
        return vehicleRepository.save(vehicle);
    }

    // ✅ Read all vehicles
    public List<Vehicle> getAllVehicles() {
        return vehicleRepository.findAll();
    }

    // ✅ Read vehicle by ID
    public Optional<Vehicle> getVehicleById(Long id) {
        return vehicleRepository.findById(id);
    }

    // ✅ Read vehicles by user ID
    public List<Vehicle> getVehiclesByUserId(Long userId) {
        return vehicleRepository.findByUserId(userId);
    }

    // ✅ Update vehicle
    public Vehicle updateVehicle(Long id, Vehicle vehicleDetails) {
        Vehicle vehicle = vehicleRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Vehicle not found"));

        vehicle.setLicensePlate(vehicleDetails.getLicensePlate());
        vehicle.setVehicleType(vehicleDetails.getVehicleType());
        vehicle.setMake(vehicleDetails.getMake());
        vehicle.setModel(vehicleDetails.getModel());
        vehicle.setColor(vehicleDetails.getColor());
        vehicle.setIsDefault(vehicleDetails.getIsDefault());

        return vehicleRepository.save(vehicle);
    }

    // ✅ Delete vehicle
    public void deleteVehicle(Long id) {
        vehicleRepository.deleteById(id);
    }
}

