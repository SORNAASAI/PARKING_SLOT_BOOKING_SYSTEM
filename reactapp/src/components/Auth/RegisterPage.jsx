/*import React, { useState } from "react";
import { Container, Paper, Typography, TextField, Button, MenuItem } from "@mui/material";
import axios from "axios";

const RegisterPage = () => {
  const [formData, setFormData] = useState({
    username: "",
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    role: "USER" // default role
  });

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleRegister = async () => {
    try {
      await axios.post("http://localhost:8080/api/user/register", formData);
      alert("Registration successful");
      window.location.href = "/login";
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <Container maxWidth="sm">
      <Paper sx={{ padding: 4, marginTop: 8 ,backgroundColor: "#f1e7c4ff"}}>
        <Typography variant="h5" gutterBottom>Register</Typography>

        <TextField
          label="Username"
          name="username"
          fullWidth
          margin="normal"
          value={formData.username}
          onChange={handleChange}
        />
        <TextField
          label="First Name"
          name="firstName"
          fullWidth
          margin="normal"
          value={formData.firstName}
          onChange={handleChange}
        />
        <TextField
          label="Last Name"
          name="lastName"
          fullWidth
          margin="normal"
          value={formData.lastName}
          onChange={handleChange}
        />
        <TextField
          label="Email"
          name="email"
          fullWidth
          margin="normal"
          value={formData.email}
          onChange={handleChange}
        />
        <TextField
          label="Phone"
          name="phone"
          fullWidth
          margin="normal"
          value={formData.phone}
          onChange={handleChange}
        />
        <TextField
          label="Password"
          type="password"
          name="password"
          fullWidth
          margin="normal"
          value={formData.password}
          onChange={handleChange}
        />

        <TextField
          select
          label="Role"
          name="role"
          fullWidth
          margin="normal"
          value={formData.role}
          onChange={handleChange}
        >
          <MenuItem value="USER">User</MenuItem>
          <MenuItem value="FACILITY_MANAGER">Facility Manager</MenuItem>
           <MenuItem value="ADMIN">Admin</MenuItem>
        </TextField>

        <Button variant="contained" fullWidth  sx={{ mt: 2 ,backgroundColor: "#004030", borderColor: "#DCD0A8", color: "white"}} onClick={handleRegister}>
          Register
        </Button>
        <Button variant="text" fullWidth sx={{ mt: 1 ,color:"#004030" }} href="/login">
          Already have an account? Login
        </Button>
      </Paper>
    </Container>
  );
};

export default RegisterPage;*/

import React, { useState } from "react";
import { Container, Paper, Typography, TextField, Button, MenuItem } from "@mui/material";
import axios from "axios";

const RegisterPage = () => {
  const [formData, setFormData] = useState({
    username: "",
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    role: "USER" // default role
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  // 🔹 Validation rules
  const validate = () => {
    let tempErrors = {};

    if (!formData.username || formData.username.length < 3) {
      tempErrors.username = "Username must be at least 3 characters";
    }
    if (!formData.firstName) {
      tempErrors.firstName = "First name is required";
    }
    if (!formData.lastName) {
      tempErrors.lastName = "Last name is required";
    }
    if (!formData.email) {
      tempErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = "Enter a valid email address";
    }
    if (!formData.phone) {
      tempErrors.phone = "Phone number is required";
    } else if (!/^\d{10}$/.test(formData.phone)) {
      tempErrors.phone = "Enter a valid 10-digit phone number";
    }
    if (!formData.password) {
      tempErrors.password = "Password is required";
    } else if (
      formData.password.length < 6 ||
      !/[A-Za-z]/.test(formData.password) ||
      !/\d/.test(formData.password)
    ) {
      tempErrors.password =
        "Password must be at least 6 characters and contain letters & numbers";
    }
    if (!formData.role) {
      tempErrors.role = "Role is required";
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleRegister = async () => {
    if (!validate()) return; // ❌ stop if invalid

    try {
      await axios.post("http://localhost:8080/api/user/register", formData);
      alert("Registration successful");
      window.location.href = "/login";
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <Container maxWidth="sm">
      <Paper sx={{ padding: 4, marginTop: 8, backgroundColor: "#f1e7c4ff" }}>
        <Typography variant="h5" gutterBottom>
          Register
        </Typography>

        <TextField
          label="Username"
          name="username"
          fullWidth
          margin="normal"
          value={formData.username}
          onChange={handleChange}
          error={!!errors.username}
          helperText={errors.username}
        />
        <TextField
          label="First Name"
          name="firstName"
          fullWidth
          margin="normal"
          value={formData.firstName}
          onChange={handleChange}
          error={!!errors.firstName}
          helperText={errors.firstName}
        />
        <TextField
          label="Last Name"
          name="lastName"
          fullWidth
          margin="normal"
          value={formData.lastName}
          onChange={handleChange}
          error={!!errors.lastName}
          helperText={errors.lastName}
        />
        <TextField
          label="Email"
          name="email"
          fullWidth
          margin="normal"
          value={formData.email}
          onChange={handleChange}
          error={!!errors.email}
          helperText={errors.email}
        />
        <TextField
          label="Phone"
          name="phone"
          fullWidth
          margin="normal"
          value={formData.phone}
          onChange={handleChange}
          error={!!errors.phone}
          helperText={errors.phone}
        />
        <TextField
          label="Password"
          type="password"
          name="password"
          fullWidth
          margin="normal"
          value={formData.password}
          onChange={handleChange}
          error={!!errors.password}
          helperText={errors.password}
        />

        <TextField
          select
          label="Role"
          name="role"
          fullWidth
          margin="normal"
          value={formData.role}
          onChange={handleChange}
          error={!!errors.role}
          helperText={errors.role}
        >
          <MenuItem value="USER">User</MenuItem>
          <MenuItem value="FACILITY_MANAGER">Facility Manager</MenuItem>
          <MenuItem value="ADMIN">Admin</MenuItem>
        </TextField>

        <Button
          variant="contained"
          fullWidth
          sx={{
            mt: 2,
            backgroundColor: "#004030",
            borderColor: "#DCD0A8",
            color: "white"
          }}
          onClick={handleRegister}
        >
          Register
        </Button>
        <Button
          variant="text"
          fullWidth
          sx={{ mt: 1, color: "#004030" }}
          href="/login"
        >
          Already have an account? Login
        </Button>
      </Paper>
    </Container>
  );
};

export default RegisterPage;
