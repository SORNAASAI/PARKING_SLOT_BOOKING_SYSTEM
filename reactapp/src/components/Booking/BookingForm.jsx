

/* without import React, { useState, useEffect } from "react";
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
*/
/* crt import React, { useState, useEffect } from "react";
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

  // 🔑 Get JWT token from stored user object
  const storedUser = JSON.parse(localStorage.getItem("user"));
  const token = storedUser?.token;
  const authHeader = token ? { Authorization: `Bearer ${token}` } : {};

  // Fetch facilities
  useEffect(() => {
    axios
      .get("http://localhost:8080/api/facilities", { headers: authHeader })
      .then((res) => setFacilities(res.data))
      .catch((err) =>
        console.error(
          "Error fetching facilities:",
          err.response?.status,
          err.response?.data
        )
      );
  }, [token]);

  // Fetch user's vehicles
  useEffect(() => {
    if (userId) {
      axios
        .get(`http://localhost:8080/api/vehicles/user/${userId}`, {
          headers: authHeader,
        })
        .then((res) => setVehicles(res.data))
        .catch((err) =>
          console.error(
            "Error fetching vehicles:",
            err.response?.status,
            err.response?.data
          )
        );
    }
  }, [userId, token]);

  // Fetch available slots when facility changes
  useEffect(() => {
    if (!formData.facilityId) return;

    axios
      .get(
        `http://localhost:8080/api/slots/facility/${formData.facilityId}/available`,
        { headers: authHeader } // removed unnecessary userRole param
      )
      .then((res) => setAvailableSlots(res.data))
      .catch((err) =>
        console.error(
          "Error fetching available slots:",
          err.response?.status,
          err.response?.data
        )
      );
  }, [formData.facilityId, token]);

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
        },
        { headers: authHeader }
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

export default BookingForm;*/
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

  // 🔑 Get JWT token from stored user object
  const storedUser = JSON.parse(localStorage.getItem("user"));
  const token = storedUser?.token;
  const authHeader = token ? { Authorization: `Bearer ${token}` } : {};

  // Fetch facilities
  useEffect(() => {
    axios
      .get("http://localhost:8080/api/facilities", { headers: authHeader })
      .then((res) => setFacilities(res.data))
      .catch((err) =>
        console.error(
          "Error fetching facilities:",
          err.response?.status,
          err.response?.data
        )
      );
  }, [token]);

  // Fetch user's vehicles
  useEffect(() => {
    if (userId) {
      axios
        .get(`http://localhost:8080/api/vehicles/user/${userId}`, {
          headers: authHeader,
        })
        .then((res) => setVehicles(res.data))
        .catch((err) =>
          console.error(
            "Error fetching vehicles:",
            err.response?.status,
            err.response?.data
          )
        );
    }
  }, [userId, token]);

  // Fetch available slots when facility changes
  useEffect(() => {
    if (!formData.facilityId) return;

    axios
      .get(
        `http://localhost:8080/api/slots/facility/${formData.facilityId}/available`,
        {
          headers: authHeader,
          params: { userRole: "USER" } // ✅ required by backend
        }
      )
      .then((res) => setAvailableSlots(res.data))
      .catch((err) =>
        console.error(
          "Error fetching available slots:",
          err.response?.status,
          err.response?.data
        )
      );
  }, [formData.facilityId, token]);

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
        },
        { headers: authHeader }
      );

      const booking = response.data;
      setCreatedBooking({
        id: booking.bookingId,
        estimatedCost: booking.totalCost,
      });
      setMessage(`Booking successful! ID: ${booking.bookingId}`);
    } catch (err) {
       // Check for slot unavailable
    if (err.response?.status === 400 || err.response?.status === 409) {
      setMessage("❌ Selected slot is no longer available. Please choose another slot.");
    } else {
      setMessage(
        "Booking failed: " + (err.response?.data?.message || err.message)
      );
    }
    }
  };

  return (
    <Paper style={{ padding: "20px", maxWidth: 500, margin: "auto" }}>
      <Typography variant="h6" gutterBottom>
        Book a Parking Slot
      </Typography>

      <form onSubmit={handleSubmit}>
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
  {availableSlots.length > 0 ? (
    availableSlots.map((slot) => (
      <MenuItem key={slot.id} value={slot.id}>
        {slot.slotNumber} - {slot.location} (₹{slot.hourlyRate}/hr)
      </MenuItem>
    ))
  ) : (
    <MenuItem disabled>
      ❌ No slots available for this facility
    </MenuItem>
  )}
</TextField>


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
  {vehicles.length > 0 ? (
    vehicles.map((v) => (
      <MenuItem key={v.id} value={v.licensePlate}>
        {v.licensePlate}
      </MenuItem>
    ))
  ) : (
    <MenuItem disabled>
      ❌ No vehicles registered. Please register a vehicle first.
    </MenuItem>
  )}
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

