/*prefectimport React, { useState } from "react";
import axios from "axios";
import { TextField, Button, Paper, Typography } from "@mui/material";
import { useAuth } from "../../context/AuthContext";

const BookingForm = ({ slotId }) => {
  const { user } = useAuth(); // get logged-in user
  const userId = user?.id;

  const [formData, setFormData] = useState({
    vehicleNumber: "",
    startTime: "",
    endTime: "",
    totalCost: 0,
  });

  const [message, setMessage] = useState("");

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
      const response = await axios.post(
        `http://localhost:8080/bookings/create/${userId}/${slotId}`,
        {
          vehicleNumber: formData.vehicleNumber,
          startTime: formData.startTime,
          endTime: formData.endTime,
          totalCost: cost,
        }
      );
      setMessage(`Booking successful! ID: ${response.data.bookingId}`);
    } catch (err) {
      console.error(err);
      setMessage("Booking failed: " + (err.response?.data?.message || err.message));
    }
  };

  return (
    <Paper style={{ padding: "20px", maxWidth: 500, margin: "auto" }}>
      <Typography variant="h6" gutterBottom>
        Book a Parking Slot
      </Typography>
      <form onSubmit={handleSubmit}>
        <TextField
          label="Vehicle Number"
          name="vehicleNumber"
          fullWidth
          margin="normal"
          value={formData.vehicleNumber}
          onChange={handleChange}
          required
        />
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
        <Button type="submit" variant="contained" color="primary" fullWidth sx={{ mt: 2 }}>
          Book Slot
        </Button>
      </form>
      {message && <Typography color="secondary" sx={{ mt: 2 }}>{message}</Typography>}
    </Paper>
  );
};

export default BookingForm;
*/
/*import React, { useState } from "react";
import axios from "axios";
import { TextField, Button, Paper, Typography } from "@mui/material";
import { useAuth } from "../../context/AuthContext";

const BookingForm = () => {
  const { user } = useAuth(); // get logged-in user
  const userId = user?.id;

  const [formData, setFormData] = useState({
    slotId: "", // ✅ added slotId here
    vehicleNumber: "",
    startTime: "",
    endTime: "",
    totalCost: 0,
  });

  const [message, setMessage] = useState("");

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

    if (!formData.slotId) {
      setMessage("Please enter a slot ID!");
      return;
    }

    try {
      const cost = calculateCost();
      const response = await axios.post(
        `http://localhost:8080/bookings/create/${userId}/${formData.slotId}`, // ✅ slotId now comes from input
        {
          vehicleNumber: formData.vehicleNumber,
          startTime: formData.startTime,
          endTime: formData.endTime,
          totalCost: cost,
        }
      );
      setMessage(`Booking successful! ID: ${response.data.bookingId}`);
    } catch (err) {
      console.error(err);
      setMessage("Booking failed: " + (err.response?.data?.message || err.message));
    }
  };

  return (
    <Paper style={{ padding: "20px", maxWidth: 500, margin: "auto" }}>
      <Typography variant="h6" gutterBottom>
        Book a Parking Slot
      </Typography>
      <form onSubmit={handleSubmit}>
       
        <TextField
          label="Slot ID"
          name="slotId"
          type="number"
          fullWidth
          margin="normal"
          value={formData.slotId}
          onChange={handleChange}
          required
        />
        <TextField
          label="Vehicle Number"
          name="vehicleNumber"
          fullWidth
          margin="normal"
          value={formData.vehicleNumber}
          onChange={handleChange}
          required
        />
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
        <Button type="submit" variant="contained" color="primary" fullWidth sx={{ mt: 2 }}>
          Book Slot
        </Button>
      </form>
      {message && <Typography color="secondary" sx={{ mt: 2 }}>{message}</Typography>}
    </Paper>
  );
};

export default BookingForm;
*/
// src/components/Booking/BookingForm.jsx
/*import React, { useState } from "react";
import axios from "axios";
import { TextField, Button, Paper, Typography } from "@mui/material";
import { useAuth } from "../../context/AuthContext";
import PaymentPage from "../payment/PaymentPage"; // Import PaymentPage

const BookingForm = () => {
  const { user } = useAuth(); // Get logged-in user
  const userId = user?.id;

  const [formData, setFormData] = useState({
    slotId: "",
    vehicleNumber: "",
    startTime: "",
    endTime: "",
    totalCost: 0,
  });

  const [message, setMessage] = useState("");
  const [createdBooking, setCreatedBooking] = useState(null); // Store booking info for payment

  // Handle form input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Calculate estimated cost based on hours
  const calculateCost = () => {
    if (formData.startTime && formData.endTime) {
      const start = new Date(formData.startTime);
      const end = new Date(formData.endTime);
      const hours = Math.max(1, (end - start) / (1000 * 60 * 60));
      return hours * 50; // cost per hour
    }
    return 0;
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!userId) {
      setMessage("User not logged in!");
      return;
    }

    if (!formData.slotId) {
      setMessage("Please enter a slot ID!");
      return;
    }

    try {
      const cost = calculateCost();
      const response = await axios.post(
        `http://localhost:8080/bookings/create/${userId}/${formData.slotId}`,
        {
          vehicleNumber: formData.vehicleNumber,
          startTime: formData.startTime,
          endTime: formData.endTime,
          totalCost: cost,
        }
      );

      const booking = response.data;
      setCreatedBooking({
        id: booking.bookingId,
        estimatedCost: booking.totalCost,
      });

      setMessage(`Booking successful! ID: ${booking.bookingId}`);
    } catch (err) {
      console.error(err);
      setMessage("Booking failed: " + (err.response?.data?.message || err.message));
    }
  };

  return (
    <Paper style={{ padding: "20px", maxWidth: 500, margin: "auto" }}>
      <Typography variant="h6" gutterBottom>
        Book a Parking Slot
      </Typography>

      <form onSubmit={handleSubmit}>
        <TextField
          label="Slot ID"
          name="slotId"
          type="number"
          fullWidth
          margin="normal"
          value={formData.slotId}
          onChange={handleChange}
          required
        />
        <TextField
          label="Vehicle Number"
          name="vehicleNumber"
          fullWidth
          margin="normal"
          value={formData.vehicleNumber}
          onChange={handleChange}
          required
        />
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
        <Typography sx={{ mt: 2 }}>
          Estimated Cost: ₹{calculateCost()}
        </Typography>
        <Button
          type="submit"
          variant="contained"
          color="primary"
          fullWidth
          sx={{ mt: 2 }}
        >
          Book Slot
        </Button>
      </form>

      {message && (
        <Typography color="secondary" sx={{ mt: 2 }}>
          {message}
        </Typography>
      )}

      
      {createdBooking && (
        <PaymentPage
          bookingId={createdBooking.id}
          estimatedCost={createdBooking.estimatedCost}
        />
      )}
    </Paper>
  );
};

export default BookingForm;
*/
/* crt import React, { useState ,useEffect} from "react";
import axios from "axios";
import { TextField, Button, Paper, Typography ,MenuItem} from "@mui/material";
import { useAuth } from "../../context/AuthContext";
import PaymentPage from "../payment/PaymentPage";


const BookingForm = () => {
  const { user } = useAuth();
  const userId = user?.id;

  const [formData, setFormData] = useState({
    slotId: "",
    vehicleNumber: "",
    startTime: "",
    endTime: "",
    totalCost: 0,
  });

  const [message, setMessage] = useState("");
  const [createdBooking, setCreatedBooking] = useState(null);
const [vehicles, setVehicles] = useState([]);

useEffect(() => {
  if (userId) {
    axios.get(`http://localhost:8080/api/vehicles/user/${userId}`)
      .then(res => setVehicles(res.data))
      .catch(err => console.error("Error fetching vehicles:", err));
  }
}, [userId]);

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

    if (!formData.slotId) {
      setMessage("Please enter a slot ID!");
      return;
    }

    try {
      const cost = calculateCost();
      const response = await axios.post(
        `http://localhost:8080/bookings/create/${userId}/${formData.slotId}`,
        {
          vehicleNumber: formData.vehicleNumber,
          startTime: formData.startTime,
          endTime: formData.endTime,
          totalCost: cost,
        }
      );

      const booking = response.data;
      setCreatedBooking({
        id: booking.bookingId,
        estimatedCost: booking.totalCost,
      });
    console.log("Created booking ID:", booking.bookingId);
      setMessage(`Booking successful! ID: ${booking.bookingId}`);
    } catch (err) {
      console.error(err);
      setMessage("Booking failed: " + (err.response?.data?.message || err.message));
    }
  };

  return (
    <Paper style={{ padding: "20px", maxWidth: 500, margin: "auto" }}>
      <Typography variant="h6" gutterBottom>
        Book a Parking Slot
      </Typography>

      <form onSubmit={handleSubmit}>
        <TextField
          label="Slot ID"
          name="slotId"
          type="number"
          fullWidth
          margin="normal"
          value={formData.slotId}
          onChange={handleChange}
          required
        />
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
        <Typography sx={{ mt: 2 }}>
          Estimated Cost: ₹{calculateCost()}
        </Typography>
        <Button
          type="submit"
          variant="contained"
          color="primary"
          fullWidth
          sx={{ mt: 2 ,backgroundColor: "#004030", borderColor: "#DCD0A8", color: "white"}}
        >
          Book Slot
        </Button>
      </form>

      {message && (
        <Typography color="secondary" sx={{ mt: 2 }}>
          {message}
        </Typography>
      )}

      
{createdBooking && (
  <>
    <PaymentPage
      bookingId={createdBooking.id}
      estimatedCost={createdBooking.estimatedCost}
    />
    
  </>
)}

    </Paper>
  );
};

export default BookingForm;
*/
import React, { useState, useEffect } from "react";
import axios from "axios";
import { TextField, Button, Paper, Typography, MenuItem } from "@mui/material";
import { useAuth } from "../../context/AuthContext";
import PaymentPage from "../payment/PaymentPage";

const BookingForm = () => {
  const { user } = useAuth();
  const userId = user?.id;

  const [facilities, setFacilities] = useState([]);
  const [availableSlots, setAvailableSlots] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [formData, setFormData] = useState({
    facilityId: "",
    slotId: "",
    vehicleNumber: "",
    startTime: "",
    endTime: "",
    totalCost: 0,
  });
  const [message, setMessage] = useState("");
  const [createdBooking, setCreatedBooking] = useState(null);

  // Fetch facilities
  useEffect(() => {
    axios
      .get("http://localhost:8080/api/facilities")
      .then((res) => setFacilities(res.data))
      .catch((err) => console.error("Error fetching facilities:", err));
  }, []);

  // Fetch user's vehicles
  useEffect(() => {
    if (userId) {
      axios
        .get(`http://localhost:8080/api/vehicles/user/${userId}`)
        .then((res) => setVehicles(res.data))
        .catch((err) => console.error("Error fetching vehicles:", err));
    }
  }, [userId]);

  // Fetch available slots when facility changes
  useEffect(() => {
    if (!formData.facilityId) return;

    axios
      .get(
        `http://localhost:8080/api/slots/facility/${formData.facilityId}/available`,
        { params: { userRole: "USER" } }
      )
      .then((res) => setAvailableSlots(res.data))
      .catch((err) => console.error("Error fetching available slots:", err));
  }, [formData.facilityId]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (e.target.name === "facilityId") {
      // Reset slot selection when facility changes
      setFormData((prev) => ({ ...prev, slotId: "" }));
    }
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

    if (!formData.slotId) {
      setMessage("Please select a slot!");
      return;
    }

    try {
      const cost = calculateCost();
      const response = await axios.post(
        `http://localhost:8080/bookings/create/${userId}/${formData.slotId}`,
        {
          vehicleNumber: formData.vehicleNumber,
          startTime: formData.startTime,
          endTime: formData.endTime,
          totalCost: cost,
        }
      );

      const booking = response.data;
      setCreatedBooking({
        id: booking.bookingId,
        estimatedCost: booking.totalCost,
      });
      setMessage(`Booking successful! ID: ${booking.bookingId}`);
    } catch (err) {
      console.error(err);
      setMessage(
        "Booking failed: " + (err.response?.data?.message || err.message)
      );
    }
  };

  return (
    <Paper style={{ padding: "20px", maxWidth: 500, margin: "auto" }}>
      <Typography variant="h6" gutterBottom>
        Book a Parking Slot
      </Typography>

      <form onSubmit={handleSubmit}>
        {/* Facility Dropdown */}
        <TextField
          select
          label="Select Facility"
          name="facilityId"
          fullWidth
          margin="normal"
          value={formData.facilityId}
          onChange={handleChange}
          required
        >
          {facilities.map((f) => (
            <MenuItem key={f.facilityId} value={f.facilityId}>
              {f.name} ({f.location})
            </MenuItem>
          ))}
        </TextField>

        {/* Available Slot Dropdown */}
        <TextField
          select
          label="Select Available Slot"
          name="slotId"
          fullWidth
          margin="normal"
          value={formData.slotId}
          onChange={handleChange}
          required
          disabled={!formData.facilityId}
        >
          {availableSlots.map((slot) => (
            <MenuItem key={slot.id} value={slot.id}>
              {slot.slotNumber} - {slot.location} (₹{slot.hourlyRate}/hr)
            </MenuItem>
          ))}
        </TextField>

        {/* Vehicle Dropdown */}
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

        {/* Start & End Time */}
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

        <Typography sx={{ mt: 2 }}>
          Estimated Cost: ₹{calculateCost()}
        </Typography>

        <Button
          type="submit"
          variant="contained"
          fullWidth
          sx={{ mt: 2, backgroundColor: "#004030", color: "white" }}
        >
          Book Slot
        </Button>
      </form>

      {message && (
        <Typography color="secondary" sx={{ mt: 2 }}>
          {message}
        </Typography>
      )}

      {createdBooking && (
        <PaymentPage
          bookingId={createdBooking.id}
          estimatedCost={createdBooking.estimatedCost}
        />
      )}
    </Paper>
  );
};

export default BookingForm;

