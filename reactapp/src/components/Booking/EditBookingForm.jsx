import React, { useState, useEffect } from "react";
import axios from "axios";
import { TextField, Button, Paper, Typography ,MenuItem} from "@mui/material";
import { useAuth } from "../../context/AuthContext";

const EditBookingForm = ({ bookingId, onUpdate }) => {
  const { user } = useAuth();
  const userId = user?.id;

  const [formData, setFormData] = useState({
    vehicleNumber: "",
    startTime: "",
    endTime: "",
    totalCost: 0,
  });

  const [message, setMessage] = useState("");
const [vehicles, setVehicles] = useState([]);

useEffect(() => {
  if (userId) {
    axios.get(`http://localhost:8080/api/vehicles/user/${userId}`)
      .then(res => setVehicles(res.data))
      .catch(err => console.error("Error fetching vehicles:", err));
  }
}, [userId]);

  useEffect(() => {
    // Fetch existing booking
    const fetchBooking = async () => {
      try {
        const res = await axios.get(`http://localhost:8080/bookings/${bookingId}`);
        const booking = res.data;
        setFormData({
          vehicleNumber: booking.vehicleNumber,
          startTime: booking.startTime,
          endTime: booking.endTime,
          totalCost: booking.totalCost,
        });
      } catch (err) {
        console.error("Error fetching booking:", err);
        setMessage("Failed to load booking data.");
      }
    };

    fetchBooking();
  }, [bookingId]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const calculateCost = () => {
    if (formData.startTime && formData.endTime) {
      const start = new Date(formData.startTime);
      const end = new Date(formData.endTime);
      const hours = Math.max(1, (end - start) / (1000 * 60 * 60));
      return hours * 50; // cost per hour
    }
    return 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!userId) {
      setMessage("User not logged in!");
      return;
    }

    try {
      const cost = calculateCost();
      await axios.put(
        `http://localhost:8080/bookings/update/${bookingId}/${userId}`,
        {
          ...formData,
          totalCost: cost,
        }
      );
      setMessage("Booking updated successfully!");
      if (onUpdate) onUpdate(); // refresh parent list
    } catch (err) {
      console.error(err);
      setMessage("Failed to update booking: " + (err.response?.data?.message || err.message));
    }
  };

  return (
    <Paper style={{ padding: "20px", maxWidth: 500, margin: "auto" }}>
      <Typography variant="h6" gutterBottom>
        Edit Booking
      </Typography>
      <form onSubmit={handleSubmit}>
       <TextField
  select
  label="Select Vehicle"
  name="vehicleNumber"
  fullWidth
  margin="normal"
  value={formData.vehicleNumber}
  onChange={handleChange}
  required
>
  {vehicles.map((v) => (
    <MenuItem key={v.id} value={v.licensePlate}>
      {v.licensePlate}
    </MenuItem>
  ))}
</TextField>

        <TextField
          type="datetime-local"
          label="Start Time"
          name="startTime"
          fullWidth
          margin="normal"
          InputLabelProps={{ shrink: true }}
          value={formData.startTime}
          onChange={handleChange}
          required
        />
        <TextField
          type="datetime-local"
          label="End Time"
          name="endTime"
          fullWidth
          margin="normal"
          InputLabelProps={{ shrink: true }}
          value={formData.endTime}
          onChange={handleChange}
          required
        />
        <Typography sx={{ mt: 2 }}>Estimated Cost: ₹{calculateCost()}</Typography>
        <Button type="submit" variant="contained" color="primary" fullWidth sx={{ mt: 2 ,backgroundColor: "#004030", borderColor: "#DCD0A8", color: "white"}}>
          Update Booking
        </Button>
      </form>
      {message && <Typography color="secondary" sx={{ mt: 2 }}>{message}</Typography>}
    </Paper>
  );
};

export default EditBookingForm;
