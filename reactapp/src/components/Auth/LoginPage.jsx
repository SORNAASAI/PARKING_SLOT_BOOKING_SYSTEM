/*import React, { useState } from "react";
import { Container, Paper, Typography, TextField, Button } from "@mui/material";
import axios from "axios";

const Login = ({ onLogin }) => { // optional onLogin callback to lift state
  const [form, setForm] = useState({ email: "", password: "" });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async () => {
    try {
      const res = await axios.post("http://localhost:8080/api/user/login", form);
      
      alert("Login successful!");
      
      // Store user info in localStorage for session
      localStorage.setItem("user", JSON.stringify(res.data));
      
      console.log(res.data); // contains username, role, etc.

      // Call optional callback
      if (onLogin) onLogin(res.data);
    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
      console.error(err);
    }
  };

  return (
    <Container maxWidth="sm">
      <Paper sx={{ padding: 4, marginTop: 8 }}>
        <Typography variant="h5" gutterBottom>Login</Typography>
        <TextField
          label="Email"
          name="email"
          fullWidth
          margin="normal"
          value={form.email}
          onChange={handleChange}
        />
        <TextField
          label="Password"
          type="password"
          name="password"
          fullWidth
          margin="normal"
          value={form.password}
          onChange={handleChange}
        />
        <Button variant="contained" fullWidth sx={{ mt: 2 }} onClick={handleSubmit}>
          Login
        </Button>
      </Paper>
    </Container>
  );
};

export default Login;*/
/* perfect import React, { useState } from "react";
import { Container, Paper, Typography, TextField, Button } from "@mui/material";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Login = ({ onLogin }) => {
  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async () => {
    try {
      const res = await axios.post("http://localhost:8080/api/user/login", form);
      const user = res.data;

      alert("Login successful!");
      localStorage.setItem("user", JSON.stringify(user));
      if (onLogin) onLogin(user);

      // ✅ Navigate based on role
      if (user.role === "ADMIN") {
        navigate("/admin");
      } else if (user.role === "USER") {
        navigate("/user");
      } else if (user.role === "FACILITY_MANAGER") {
        navigate("/facility");
      } else {
        alert("Unknown role, cannot redirect");
      }
    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
      console.error(err);
    }
  };

  return (
    
    <Container maxWidth="sm" >
      <Paper sx={{ padding: 4, marginTop: 20,backgroundColor: "#f1e7c4ff"}}>
        <Typography variant="h5" gutterBottom>
          Login
        </Typography>
        <TextField
          label="Email"
          name="email"
          fullWidth
          margin="normal"
          value={form.email}
          onChange={handleChange}
        />
        <TextField
          label="Password"
          type="password"
          name="password"
          fullWidth
          margin="normal"
          value={form.password}
          onChange={handleChange}
        />
        <Button
          variant="contained"
          fullWidth
          sx={{ mt: 2 ,backgroundColor: "#004030", borderColor: "#DCD0A8", color: "white"}}

          onClick={handleSubmit}
        >
          Login
        </Button>
      </Paper>
    </Container>
    
  );
};

export default Login;*/

//above perfect

import React, { useState } from "react";
import { Container, Paper, Typography, TextField, Button } from "@mui/material";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Login = ({ onLogin }) => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const validate = () => {
    let tempErrors = {};

    if (!form.email) {
      tempErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      tempErrors.email = "Enter a valid email";
    }

    if (!form.password) {
      tempErrors.password = "Password is required";
    } else if (form.password.length < 6) {
      tempErrors.password = "Password must be at least 6 characters";
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;

    try {
      const res = await axios.post("http://localhost:8080/api/user/login", form);
      const user = res.data;
console.log(" Backend response:", user);
      alert("Login successful!");

      // ✅ Store full user and userId separately
      localStorage.setItem("user", JSON.stringify(user));
      if (user.id) {
        localStorage.setItem("userId", user.id);  // store userId separately
      }

      if (onLogin) onLogin(user);

      // ✅ Navigate based on role
      if (user.role === "ADMIN") {
        navigate("/admin");
      } else if (user.role === "USER") {
        navigate("/user");
      } else if (user.role === "FACILITY_MANAGER") {
        navigate("/facility");
      } else {
        alert("Unknown role, cannot redirect");
      }
    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
      console.error(err);
    }
  };

  return (
    <Container maxWidth="sm">
      <Paper sx={{ padding: 4, marginTop: 20, backgroundColor: "#f1e7c4ff" }}>
        <Typography variant="h5" gutterBottom>
          Login
        </Typography>
        <TextField
          label="Email"
          name="email"
          fullWidth
          margin="normal"
          value={form.email}
          onChange={handleChange}
          error={!!errors.email}
          helperText={errors.email}
        />
        <TextField
          label="Password"
          type="password"
          name="password"
          fullWidth
          margin="normal"
          value={form.password}
          onChange={handleChange}
          error={!!errors.password}
          helperText={errors.password}
        />
        <Button
          variant="contained"
          fullWidth
          sx={{ mt: 2, backgroundColor: "#004030", borderColor: "#DCD0A8", color: "white" }}
          onClick={handleSubmit}
        >
          Login
        </Button>
      </Paper>
    </Container>
  );
};

export default Login;

