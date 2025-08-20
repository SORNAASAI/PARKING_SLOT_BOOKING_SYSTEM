import React, { useState } from "react";
import "./Login.css"; // Import CSS file

export default function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const validateForm = () => {
    const { email, password } = formData;

    if (!email || !email.includes("@")) {
      setError("Please enter a valid email address.");
      return false;
    }

    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;
    if (!passwordRegex.test(password)) {
      setError(
        "Password must be at least 8 characters long, contain uppercase, lowercase, a number, and a special character."
      );
      return false;
    }

    setError("");
    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      alert(
        "Login request submitted (this is frontend only, API integration needed)."
      );
    }
  };

  return (
    <div className="login-container">
      <form onSubmit={handleSubmit} className="login-card">
        <h2 className="login-title">Parking Slot Booking Login</h2>

        {error && <div className="login-error">{error}</div>}

        <label className="login-label">Email Address</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Enter your email"
          className="login-input"
          required
        />

        <label className="login-label">Password</label>
        <input
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="Enter your password"
          className="login-input"
          required
        />
        <p className="login-hint">
          Password must be at least 8 characters long and contain uppercase,
          lowercase, number, and special character.
        </p>

        <button type="submit" className="login-button">
          Login
        </button>

        <p className="login-forgot">
          <a href="/forgot-password">Forgot password?</a>
        </p>
      </form>
    </div>
  );
}
