/* without import React, { useState } from "react";
import axios from "axios";
import { TextField, Button, Box } from "@mui/material";
import { useAuth } from "../../context/AuthContext"; // adjust path as per your project

const VehicleForm = ({ onSuccess }) => {
  const { user } = useAuth(); 
  console.log("🚗 Current logged-in user:", user);// ✅ get logged-in user from context
  const userId = user?.id;


  const [formData, setFormData] = useState({
    licensePlate: "",
    vehicleType: "",
    make: "",
    model: "",
    color: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!userId) {
      console.error("❌ User not logged in or userId missing");
      return;
    }

    try {
      const response = await axios.post(
        `http://localhost:8080/api/vehicles/create/${userId}`,
        formData
      );
      console.log("✅ Vehicle created:", response.data);

      if (onSuccess) onSuccess(response.data);

      // reset form
      setFormData({
        licensePlate: "",
        vehicleType: "",
        make: "",
        model: "",
        color: "",
      });
    } catch (err) {
      console.error("❌ Error creating vehicle:", err);
    }
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ mb: 3 }}>
      <TextField
        label="License Plate"
        name="licensePlate"
        value={formData.licensePlate}
        onChange={handleChange}
        fullWidth
        margin="normal"
        required
      />
      <TextField
        label="Vehicle Type"
        name="vehicleType"
        value={formData.vehicleType}
        onChange={handleChange}
        fullWidth
        margin="normal"
        required
      />
      <TextField
        label="Make"
        name="make"
        value={formData.make}
        onChange={handleChange}
        fullWidth
        margin="normal"
      />
      <TextField
        label="Model"
        name="model"
        value={formData.model}
        onChange={handleChange}
        fullWidth
        margin="normal"
      />
      <TextField
        label="Color"
        name="color"
        value={formData.color}
        onChange={handleChange}
        fullWidth
        margin="normal"
      />
      <Button type="submit" variant="contained" sx={{ mt: 2 ,backgroundColor: "#004030", borderColor: "#DCD0A8", color: "white"}}>
        Save Vehicle
      </Button>
    </Box>
  );
};

export default VehicleForm;*/
import React, { useState } from "react";
import axios from "axios";
import { TextField, Button, Box } from "@mui/material";
import { useAuth } from "../../context/AuthContext"; // adjust path

const VehicleForm = ({ onSuccess }) => {
  const { user } = useAuth();
  const userId = user?.id;

  const [formData, setFormData] = useState({
    licensePlate: "",
    vehicleType: "",
    make: "",
    model: "",
    color: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!userId) {
      console.error("❌ User not logged in or userId missing");
      return;
    }

    try {
      // ✅ Get token from localStorage
      const token = localStorage.getItem("user") 
        ? JSON.parse(localStorage.getItem("user")).token 
        : null;

      if (!token) {
        console.error("❌ JWT token missing. Please login again.");
        return;
      }

      const response = await axios.post(
        `http://localhost:8080/api/vehicles/create/${userId}`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`, // ✅ Add JWT here
            "Content-Type": "application/json",
          },
        }
      );

      console.log("✅ Vehicle created:", response.data);

      if (onSuccess) onSuccess(response.data);

      setFormData({
        licensePlate: "",
        vehicleType: "",
        make: "",
        model: "",
        color: "",
      });
    } catch (err) {
      console.error("❌ Error creating vehicle:", err);
      alert(err.response?.data?.message || "Failed to create vehicle");
    }
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ mb: 3 }}>
      <TextField
        label="License Plate"
        name="licensePlate"
        value={formData.licensePlate}
        onChange={handleChange}
        fullWidth
        margin="normal"
        required
      />
      <TextField
        label="Vehicle Type"
        name="vehicleType"
        value={formData.vehicleType}
        onChange={handleChange}
        fullWidth
        margin="normal"
        required
      />
      <TextField
        label="Make"
        name="make"
        value={formData.make}
        onChange={handleChange}
        fullWidth
        margin="normal"
      />
      <TextField
        label="Model"
        name="model"
        value={formData.model}
        onChange={handleChange}
        fullWidth
        margin="normal"
      />
      <TextField
        label="Color"
        name="color"
        value={formData.color}
        onChange={handleChange}
        fullWidth
        margin="normal"
      />
      <Button
        type="submit"
        variant="contained"
        sx={{ mt: 2, backgroundColor: "#004030", borderColor: "#DCD0A8", color: "white" }}
      >
        Save Vehicle
      </Button>
    </Box>
  );
};

export default VehicleForm;

