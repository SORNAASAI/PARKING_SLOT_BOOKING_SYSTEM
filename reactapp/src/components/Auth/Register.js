import React, { useState } from "react";
import "./Register.css";

export default function Register() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    username: "",
    password: "",
    confirmPassword: "",
    role: "USER",
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  // Field change handler
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({ ...formData, [name]: value });

    // Live validation for specific fields
    if (name === "email") validateEmail(value);
    if (name === "phone") validatePhone(value);
    if (name === "password") validatePassword(value);
    if (name === "confirmPassword") validateConfirmPassword(value, formData.password);
  };

  // Validation functions
  const validateEmail = (value) => {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      setErrors((prev) => ({ ...prev, email: "Invalid email format." }));
    } else {
      setErrors((prev) => ({ ...prev, email: "" }));
    }
  };

  const validatePhone = (value) => {
    if (!/^\d{10}$/.test(value)) {
      setErrors((prev) => ({ ...prev, phone: "Phone number must be exactly 10 digits." }));
    } else {
      setErrors((prev) => ({ ...prev, phone: "" }));
    }
  };

  const validatePassword = (value) => {
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;
    if (!passwordRegex.test(value)) {
      setErrors((prev) => ({
        ...prev,
        password: "Password must be 8+ chars, include upper, lower, number & special char.",
      }));
    } else {
      setErrors((prev) => ({ ...prev, password: "" }));
    }
  };

  const validateConfirmPassword = (value, password) => {
    if (value !== password) {
      setErrors((prev) => ({ ...prev, confirmPassword: "Passwords do not match." }));
    } else {
      setErrors((prev) => ({ ...prev, confirmPassword: "" }));
    }
  };

  // On submit — check all required fields
  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = {};
    Object.keys(formData).forEach((field) => {
      if (!formData[field] && field !== "role") {
        newErrors[field] = "This field is required.";
      }
    });

    if (Object.values(newErrors).some((msg) => msg !== "")) {
      setErrors(newErrors);
      return;
    }

    if (Object.values(errors).some((msg) => msg !== "")) {
      return; // stop if any existing validation errors
    }

    setSuccess("✅ Registration successful! (API integration needed)");
    console.log("Form Data:", formData);
  };

  return (
    <div className="register-container">
      <form onSubmit={handleSubmit} className="register-card">
        <h2 className="register-title">Create Account</h2>

        {success && <div className="register-success">{success}</div>}

        {/* First Name */}
        <label className="register-label">First Name</label>
        <input
          type="text"
          name="firstName"
          value={formData.firstName}
          onChange={handleChange}
          className="register-input"
        />
        {errors.firstName && <p className="error-text">{errors.firstName}</p>}

        {/* Last Name */}
        <label className="register-label">Last Name</label>
        <input
          type="text"
          name="lastName"
          value={formData.lastName}
          onChange={handleChange}
          className="register-input"
        />
        {errors.lastName && <p className="error-text">{errors.lastName}</p>}

        {/* Email */}
        <label className="register-label">Email</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          className="register-input"
        />
        {errors.email && <p className="error-text">{errors.email}</p>}

        {/* Phone */}
        <label className="register-label">Phone</label>
        <input
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          className="register-input"
        />
        {errors.phone && <p className="error-text">{errors.phone}</p>}

        {/* Username */}
        <label className="register-label">Username</label>
        <input
          type="text"
          name="username"
          value={formData.username}
          onChange={handleChange}
          className="register-input"
        />
        {errors.username && <p className="error-text">{errors.username}</p>}

        {/* Password */}
        <label className="register-label">Password</label>
        <input
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          className="register-input"
        />
        {errors.password && <p className="error-text">{errors.password}</p>}

        {/* Confirm Password */}
        <label className="register-label">Confirm Password</label>
        <input
          type="password"
          name="confirmPassword"
          value={formData.confirmPassword}
          onChange={handleChange}
          className="register-input"
        />
        {errors.confirmPassword && <p className="error-text">{errors.confirmPassword}</p>}

        {/* Role */}
        <label className="register-label">Role</label>
        <select
          name="role"
          value={formData.role}
          onChange={handleChange}
          className="register-input"
        >
          <option value="USER">User</option>
          <option value="FACILITY_MANAGER">Facility Manager</option>
          <option value="ADMIN">Admin</option>
        </select>

        <button type="submit" className="register-button">Register</button>

        <p className="register-login-link">
          Already have an account? <a href="/login">Login</a>
        </p>
      </form>
    </div>
  );
}
