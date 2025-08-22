
/*import React, { useEffect, useState } from "react";
import { Button, Table, TableBody, TableCell, TableHead, TableRow, Typography, Dialog, DialogActions, DialogContent, DialogTitle, TextField, Checkbox } from "@mui/material";
import axios from "axios";

const ManageParkingSlots = () => {
  const [slots, setSlots] = useState([]);
  const [openDialog, setOpenDialog] = useState(false);
  const [currentSlot, setCurrentSlot] = useState({ slotNumber: "", slotType: "", available: true, hourlyRate: "", location: "" });
  const [facilityId, setFacilityId] = useState(null);

  // Fetch logged-in manager info (backend returns facility info)
  const fetchFacilityInfo = async () => {
    try {
      const res = await axios.get("http://localhost:8080/api/facility-manager/me");
      if (res.data.facility) {
        setFacilityId(res.data.facility.facilityId);
      } else {
        console.error("Facility info not found for manager.");
      }
    } catch (err) {
      console.error("Error fetching facility info:", err);
    }
  };

  // Fetch slots for this facility only
  const fetchSlots = async () => {
    if (!facilityId) return;
    try {
      const res = await axios.get(`http://localhost:8080/api/slots?facilityId=${facilityId}`);
      console.log("Fetched slots:", res.data); // debug
      setSlots(res.data);
    } catch (err) {
      console.error("Error fetching slots:", err);
    }
  };

  useEffect(() => {
    fetchFacilityInfo();
  }, []);

  useEffect(() => {
    if (facilityId) fetchSlots();
  }, [facilityId]);

  const handleOpenDialog = (slot = null) => {
    setCurrentSlot(slot || { slotNumber: "", slotType: "", available: true, hourlyRate: "", location: "" });
    setOpenDialog(true);
  };

  const handleCloseDialog = () => setOpenDialog(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setCurrentSlot(prev => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  };

  const handleSave = async () => {
    try {
      if (currentSlot.id) {
        // Update existing slot
        await axios.put(`http://localhost:8080/api/slots/${currentSlot.id}`, currentSlot);
      } else {
        // Add new slot — backend assigns facility automatically
        await axios.post(`http://localhost:8080/api/slots`, currentSlot);
      }
      fetchSlots();
      handleCloseDialog();
    } catch (err) {
      console.error("Error saving slot:", err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:8080/api/slots/${id}`);
      fetchSlots();
    } catch (err) {
      console.error("Error deleting slot:", err);
    }
  };

  return (
    <div>
      <Typography variant="h4" gutterBottom>Manage Parking Slots</Typography>
      <Button variant="contained" color="primary" onClick={() => handleOpenDialog()}>Add New Slot</Button>

      <Table sx={{ mt: 2 }}>
        <TableHead>
          <TableRow>
            <TableCell>Slot Number</TableCell>
            <TableCell>Type</TableCell>
            <TableCell>Available</TableCell>
            <TableCell>Hourly Rate</TableCell>
            <TableCell>Location</TableCell>
            <TableCell>Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {slots && slots.length > 0 ? (
            slots.map(slot => (
              <TableRow key={slot.id || slot.slotNumber}>
                <TableCell>{slot.slotNumber}</TableCell>
                <TableCell>{slot.slotType}</TableCell>
                <TableCell>{slot.available ? "Yes" : "No"}</TableCell>
                <TableCell>{slot.hourlyRate}</TableCell>
                <TableCell>{slot.location}</TableCell>
                <TableCell>
                  <Button onClick={() => handleOpenDialog(slot)}>Edit</Button>
                  <Button color="error" onClick={() => handleDelete(slot.id)}>Delete</Button>
                </TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={6} align="center">No slots found</TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>

      <Dialog open={openDialog} onClose={handleCloseDialog}>
        <DialogTitle>{currentSlot.id ? "Edit Slot" : "Add New Slot"}</DialogTitle>
        <DialogContent>
          <TextField margin="dense" label="Slot Number" name="slotNumber" value={currentSlot.slotNumber} onChange={handleChange} fullWidth />
          <TextField margin="dense" label="Slot Type" name="slotType" value={currentSlot.slotType} onChange={handleChange} fullWidth />
          <TextField margin="dense" label="Hourly Rate" name="hourlyRate" value={currentSlot.hourlyRate} onChange={handleChange} fullWidth />
          <TextField margin="dense" label="Location" name="location" value={currentSlot.location} onChange={handleChange} fullWidth />
          <div>
            <Checkbox name="available" checked={currentSlot.available} onChange={handleChange} />
            Available
          </div>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>Cancel</Button>
          <Button onClick={handleSave}>Save</Button>
        </DialogActions>
      </Dialog>
    </div>
  );
};

export default ManageParkingSlots;
*/
/*crtimport React, { useEffect, useState } from "react";
import axios from "axios";

const ManageParkingSlots = () => {
  const [slots, setSlots] = useState([]);
  const [openDialog, setOpenDialog] = useState(false);
  const [currentSlot, setCurrentSlot] = useState({
    id: null,
    slotNumber: "",
    slotType: "",
    available: true,
    hourlyRate: ""
  });

  // Fetch slots
  const fetchSlots = async () => {
    try {
      const res = await axios.get("http://localhost:8080/api/slots");
      setSlots(res.data);
    } catch (err) {
      console.error("Error fetching slots:", err.response?.data || err.message);
    }
  };

  useEffect(() => {
    fetchSlots();
  }, []);

  // Handle input
  const handleChange = (e) => {
    setCurrentSlot({ ...currentSlot, [e.target.name]: e.target.value });
  };

  // Save slot (create or update)
  const handleSave = async () => {
    try {
      if (currentSlot.id) {
        await axios.put(`http://localhost:8080/api/slots/${currentSlot.id}`, currentSlot);
      } else {
        await axios.post("http://localhost:8080/api/slots", currentSlot);
      }
      fetchSlots();
      handleCloseDialog();
    } catch (err) {
      console.error("Error saving slot:", err.response?.data || err.message);
    }
  };

  // Edit
  const handleEdit = (slot) => {
    setCurrentSlot(slot);
    setOpenDialog(true);
  };

  // Delete
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:8080/api/slots/${id}`);
      fetchSlots();
    } catch (err) {
      console.error("Error deleting slot:", err.response?.data || err.message);
    }
  };

  const handleCloseDialog = () => {
    setCurrentSlot({
      id: null,
      slotNumber: "",
      slotType: "",
      available: true,
      hourlyRate: ""
    });
    setOpenDialog(false);
  };

  return (
    <div>
      <h2>Manage Parking Slots</h2>
      <button onClick={() => setOpenDialog(true)}>+ Add Slot</button>

      <table border="1" cellPadding="10" style={{ marginTop: "20px" }}>
        <thead>
          <tr>
            <th>Slot Number</th>
            <th>Type</th>
            <th>Available</th>
            <th>Hourly Rate</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {slots.map((slot) => (
            <tr key={slot.id}>
              <td>{slot.slotNumber}</td>
              <td>{slot.slotType}</td>
              <td>{slot.available ? "Yes" : "No"}</td>
              <td>{slot.hourlyRate}</td>
              <td>
                <button onClick={() => handleEdit(slot)}>Edit</button>
                <button onClick={() => handleDelete(slot.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {openDialog && (
        <div style={{ marginTop: "20px", border: "1px solid gray", padding: "10px" }}>
          <h3>{currentSlot.id ? "Edit Slot" : "Add Slot"}</h3>
          <input
            name="slotNumber"
            placeholder="Slot Number"
            value={currentSlot.slotNumber}
            onChange={handleChange}
          />
          <input
            name="slotType"
            placeholder="Slot Type"
            value={currentSlot.slotType}
            onChange={handleChange}
          />
          <input
            name="hourlyRate"
            placeholder="Hourly Rate"
            value={currentSlot.hourlyRate}
            onChange={handleChange}
          />
          <label>
            Available:
            <input
              type="checkbox"
              checked={currentSlot.available}
              onChange={(e) =>
                setCurrentSlot({ ...currentSlot, available: e.target.checked })
              }
            />
          </label>
          <br />
          <button onClick={handleSave}>Save</button>
          <button onClick={handleCloseDialog}>Cancel</button>
        </div>
      )}
    </div>
  );
};

export default ManageParkingSlots;*/
/*perfectimport React, { useState, useEffect } from "react";
import {
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  MenuItem,
  Select,
  InputLabel,
  FormControl,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  FormControlLabel,
  Checkbox
} from "@mui/material";
import axios from "axios";

const ManageParkingSlots = () => {
  const [slots, setSlots] = useState([]);
  const [facilities, setFacilities] = useState([]);
  const [formData, setFormData] = useState({
    slotNumber: "",
    available: true,
    facilityId: "",
  });
  const [showAvailableOnly, setShowAvailableOnly] = useState(false);

  // Example: hardcoded userRole and userFacilityId (replace with auth)
  const userRole = "ADMIN"; // or "MANAGER"
  const userFacilityId = null; // if manager, put facility id

  // Fetch facilities
  useEffect(() => {
    const fetchFacilities = async () => {
      try {
        const res = await axios.get("http://localhost:8080/api/facilities");
        setFacilities(res.data);
      } catch (err) {
        console.error("Error fetching facilities:", err);
      }
    };
    fetchFacilities();
  }, []);

  // Fetch slots
  const fetchSlots = async () => {
    try {
      const url = "http://localhost:8080/api/slots/facility";
      if (userRole === "ADMIN") {
        const allSlots = [];
        for (const f of facilities) {
          const res = await axios.get(
            `${url}/${f.facilityId}?userRole=${userRole}`
          );
          allSlots.push(...res.data);
        }
        setSlots(allSlots);
      } else {
        const res = await axios.get(
          `${url}/${userFacilityId}?userRole=${userRole}&userFacilityId=${userFacilityId}`
        );
        setSlots(res.data);
      }
    } catch (err) {
      console.error("Error fetching slots:", err);
    }
  };

  useEffect(() => {
    if (facilities.length > 0) fetchSlots();
  }, [facilities]);

  // Save slot
  const handleSave = async () => {
    if (!formData.facilityId) {
      alert("Please select a facility");
      return;
    }

    const slotData = {
      slotNumber: formData.slotNumber,
      available: formData.available,
      facilityId: formData.facilityId, // <-- send ID
    };

    try {
      await axios.post(
        "http://localhost:8080/api/slots?userRole=" + userRole +
        (userFacilityId ? `&userFacilityId=${userFacilityId}` : ""),
        slotData
      );
      alert("Slot saved successfully!");
      setFormData({ slotNumber: "", available: true, facilityId: "" });
      fetchSlots();
    } catch (err) {
      console.error("Error saving slot:", err.response?.data || err);
      alert("Failed to save slot: " + (err.response?.data?.message || "Error"));
    }
  };

  // Book or release slot
  const toggleBooking = async (slot) => {
    try {
      const endpoint = slot.available ? "book" : "release";
      await axios.post(`http://localhost:8080/api/slots/${endpoint}/${slot.id}`);
      fetchSlots();
    } catch (err) {
      console.error("Error updating slot:", err);
      alert("Failed to update slot");
    }
  };

  // Filtered slots
  const filteredSlots = showAvailableOnly
    ? slots.filter(slot => slot.available)
    : slots;

  return (
    <Container maxWidth="md">
      <Paper sx={{ padding: 4, marginTop: 4 }}>
        <Typography variant="h5" gutterBottom>
          Manage Parking Slots
        </Typography>

        
        <TextField
          label="Slot Number"
          fullWidth
          margin="normal"
          value={formData.slotNumber}
          onChange={(e) =>
            setFormData({ ...formData, slotNumber: e.target.value })
          }
        />

        <FormControl fullWidth margin="normal">
          <InputLabel id="facility-label">Facility</InputLabel>
          <Select
            labelId="facility-label"
            value={formData.facilityId} // use ID, not location
            label="Facility"
            onChange={(e) =>
              setFormData({ ...formData, facilityId: e.target.value })
            }
          >
            {facilities.map((f) => (
              <MenuItem key={f.facilityId} value={f.facilityId}>
                {f.name} ({f.location})
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <Button
          variant="contained"
          color="primary"
          fullWidth
          sx={{ mt: 2 }}
          onClick={handleSave}
        >
          Save Slot
        </Button>
      </Paper>

      
      <Paper sx={{ padding: 4, marginTop: 4 }}>
        <Typography variant="h6" gutterBottom>
          Existing Slots
        </Typography>

       
        <FormControlLabel
          control={
            <Checkbox
              checked={showAvailableOnly}
              onChange={(e) => setShowAvailableOnly(e.target.checked)}
            />
          }
          label="Show only available slots"
        />

        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Slot Number</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Facility</TableCell>
              <TableCell>Action</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredSlots.map((slot) => (
              <TableRow key={slot.id}>
                <TableCell>{slot.slotNumber}</TableCell>
                <TableCell>{slot.available ? "AVAILABLE" : "BOOKED"}</TableCell>
                <TableCell>{slot.facility?.name}</TableCell>
                <TableCell>
                  <Button
                    variant="contained"
                    color={slot.available ? "success" : "warning"}
                    onClick={() => toggleBooking(slot)}
                  >
                    {slot.available ? "Book" : "Release"}
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>
    </Container>
  );
};

export default ManageParkingSlots;
*/
/* without  import React, { useState, useEffect } from "react";
import {
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  MenuItem,
  Select,
  InputLabel,
  FormControl,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  FormControlLabel,
  Checkbox
} from "@mui/material";
import axios from "axios";

const ManageParkingSlots = () => {
  const [slots, setSlots] = useState([]);
  const [facilities, setFacilities] = useState([]);
  const [formData, setFormData] = useState({
    slotNumber: "",
    available: true,
    facilityId: "",
    location: "",
    hourlyRate: ""
  });
  const [showAvailableOnly, setShowAvailableOnly] = useState(false);

  // Example: hardcoded userRole and userFacilityId (replace with auth)
  const userRole = "ADMIN"; // or "MANAGER"
  const userFacilityId = null; // if manager, put facility id

  // Fetch facilities
  useEffect(() => {
    const fetchFacilities = async () => {
      try {
        const res = await axios.get("http://localhost:8080/api/facilities");
        setFacilities(res.data);
      } catch (err) {
        console.error("Error fetching facilities:", err);
      }
    };
    fetchFacilities();
  }, []);

  // Fetch slots
  const fetchSlots = async () => {
    try {
      const url = "http://localhost:8080/api/slots/facility";
      if (userRole === "ADMIN") {
        const allSlots = [];
        for (const f of facilities) {
          const res = await axios.get(
            `${url}/${f.facilityId}?userRole=${userRole}`
          );
          allSlots.push(...res.data);
        }
        setSlots(allSlots);
      } else {
        const res = await axios.get(
          `${url}/${userFacilityId}?userRole=${userRole}&userFacilityId=${userFacilityId}`
        );
        setSlots(res.data);
      }
    } catch (err) {
      console.error("Error fetching slots:", err);
    }
  };

  useEffect(() => {
    if (facilities.length > 0) fetchSlots();
  }, [facilities]);

  // Save slot
  const handleSave = async () => {
    if (!formData.facilityId) {
      alert("Please select a facility");
      return;
    }

    const slotData = {
      slotNumber: formData.slotNumber,
      available: formData.available,
      facilityId: formData.facilityId,
      location: formData.location,
      hourlyRate: parseFloat(formData.hourlyRate)
    };

    try {
      await axios.post(
        "http://localhost:8080/api/slots?userRole=" + userRole +
        (userFacilityId ? `&userFacilityId=${userFacilityId}` : ""),
        slotData
      );
      alert("Slot saved successfully!");
      setFormData({ slotNumber: "", available: true, facilityId: "", location: "", hourlyRate: "" });
      fetchSlots();
    } catch (err) {
      console.error("Error saving slot:", err.response?.data || err);
      alert("Failed to save slot: " + (err.response?.data?.message || "Error"));
    }
  };

  // Book or release slot
  const toggleBooking = async (slot) => {
    try {
      const endpoint = slot.available ? "book" : "release";
      await axios.post(`http://localhost:8080/api/slots/${endpoint}/${slot.id}`);
      fetchSlots();
    } catch (err) {
      console.error("Error updating slot:", err);
      alert("Failed to update slot");
    }
  };

  // Filtered slots
  const filteredSlots = showAvailableOnly
    ? slots.filter(slot => slot.available)
    : slots;

  return (
    <Container maxWidth="md">
      <Paper sx={{ padding: 4, marginTop: 4 }}>
        <Typography variant="h5" gutterBottom>
          Manage Parking Slots
        </Typography>

        
        <TextField
          label="Slot Number"
          fullWidth
          margin="normal"
          value={formData.slotNumber}
          onChange={(e) =>
            setFormData({ ...formData, slotNumber: e.target.value })
          }
        />

        <TextField
          label="Location"
          fullWidth
          margin="normal"
          value={formData.location}
          onChange={(e) =>
            setFormData({ ...formData, location: e.target.value })
          }
        />

        <TextField
          label="Hourly Rate"
          type="number"
          fullWidth
          margin="normal"
          value={formData.hourlyRate}
          onChange={(e) =>
            setFormData({ ...formData, hourlyRate: e.target.value })
          }
        />

        <FormControl fullWidth margin="normal">
          <InputLabel id="facility-label">Facility</InputLabel>
          <Select
            labelId="facility-label"
            value={formData.facilityId} // use ID, not location
            label="Facility"
            onChange={(e) =>
              setFormData({ ...formData, facilityId: e.target.value })
            }
          >
            {facilities.map((f) => (
              <MenuItem key={f.facilityId} value={f.facilityId}>
                {f.name} ({f.location})
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <Button
          variant="contained"
          color="primary"
          fullWidth
         
          onClick={handleSave}
          sx={{ mt: 2 ,backgroundColor: "#004030", borderColor: "#DCD0A8", color: "white"}}
        >
          Save Slot
        </Button>
      </Paper>


      <Paper sx={{ padding: 4, marginTop: 4 }}>
        <Typography variant="h6" gutterBottom>
          Existing Slots
        </Typography>

        
        <FormControlLabel
          control={
            <Checkbox
              checked={showAvailableOnly}
              onChange={(e) => setShowAvailableOnly(e.target.checked)}
            />
          }
          label="Show only available slots"
        />

        <Table>
          <TableHead>
  <TableRow>
    <TableCell>Slot Number</TableCell>
    <TableCell>Status</TableCell>
    <TableCell>Facility ID</TableCell>
    
    <TableCell>Location</TableCell>
    <TableCell>Hourly Rate</TableCell>
    
  </TableRow>
</TableHead>

<TableBody>
  {filteredSlots.map((slot) => (
    <TableRow key={slot.id}>
      <TableCell>{slot.slotNumber}</TableCell>
      <TableCell>{slot.available ? "AVAILABLE" : "BOOKED"}</TableCell>
      <TableCell>{slot.facilityId}</TableCell>

      <TableCell>{slot.location}</TableCell>
      <TableCell>{slot.hourlyRate}</TableCell>
      
      
    </TableRow>
  ))}
</TableBody>

        </Table>
      </Paper>
    </Container>
  );
};

export default ManageParkingSlots;
*/
import React, { useState, useEffect } from "react";
import {
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  MenuItem,
  Select,
  InputLabel,
  FormControl,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  FormControlLabel,
  Checkbox
} from "@mui/material";
import axios from "axios";

const ManageParkingSlots = () => {
  const [slots, setSlots] = useState([]);
  const [facilities, setFacilities] = useState([]);
  const [formData, setFormData] = useState({
    slotNumber: "",
    available: true,
    facilityId: "",
    location: "",
    hourlyRate: ""
  });
  const [showAvailableOnly, setShowAvailableOnly] = useState(false);

  const userRole = "ADMIN"; // or "MANAGER"
  const userFacilityId = null; // if manager, put facility id

  // 🔑 Get user object and token from localStorage
  const storedUser = localStorage.getItem("user")
    ? JSON.parse(localStorage.getItem("user"))
    : null;
  const token = storedUser?.token;
  const authHeader = token ? { Authorization: `Bearer ${token}` } : {};

  // Fetch facilities
  useEffect(() => {
    const fetchFacilities = async () => {
      try {
        const res = await axios.get(
          "http://localhost:8080/api/facilities",
          { headers: authHeader }
        );
        setFacilities(res.data);
      } catch (err) {
        console.error("Error fetching facilities:", err.response?.data || err);
      }
    };
    fetchFacilities();
  }, [token]);

  // Fetch slots
  const fetchSlots = async () => {
    try {
      const url = "http://localhost:8080/api/slots/facility";
      if (userRole === "ADMIN") {
        const allSlots = [];
        for (const f of facilities) {
          const res = await axios.get(
            `${url}/${f.facilityId}?userRole=${userRole}`,
            { headers: authHeader }
          );
          allSlots.push(...res.data);
        }
        setSlots(allSlots);
      } else if (userFacilityId) {
        const res = await axios.get(
          `${url}/${userFacilityId}?userRole=${userRole}&userFacilityId=${userFacilityId}`,
          { headers: authHeader }
        );
        setSlots(res.data);
      }
    } catch (err) {
      console.error("Error fetching slots:", err.response?.data || err);
    }
  };

  useEffect(() => {
    if (facilities.length > 0) fetchSlots();
  }, [facilities]);

  // Save slot
  const handleSave = async () => {
    if (!formData.facilityId) {
      alert("Please select a facility");
      return;
    }

    const slotData = {
      slotNumber: formData.slotNumber,
      available: formData.available,
      facilityId: formData.facilityId,
      location: formData.location,
      hourlyRate: parseFloat(formData.hourlyRate)
    };

    try {
      await axios.post(
        "http://localhost:8080/api/slots?userRole=" + userRole +
        (userFacilityId ? `&userFacilityId=${userFacilityId}` : ""),
        slotData,
        { headers: authHeader }
      );
      alert("Slot saved successfully!");
      setFormData({ slotNumber: "", available: true, facilityId: "", location: "", hourlyRate: "" });
      fetchSlots();
    } catch (err) {
      console.error("Error saving slot:", err.response?.data || err);
      alert("Failed to save slot: " + (err.response?.data?.message || "Error"));
    }
  };

  // Filtered slots
  const filteredSlots = showAvailableOnly
    ? slots.filter(slot => slot.available)
    : slots;

  return (
    <Container maxWidth="md">
      <Paper sx={{ padding: 4, marginTop: 4 }}>
        <Typography variant="h5" gutterBottom>
          Manage Parking Slots
        </Typography>

        <TextField
          label="Slot Number"
          fullWidth
          margin="normal"
          value={formData.slotNumber}
          onChange={(e) =>
            setFormData({ ...formData, slotNumber: e.target.value })
          }
        />

        <TextField
          label="Location"
          fullWidth
          margin="normal"
          value={formData.location}
          onChange={(e) =>
            setFormData({ ...formData, location: e.target.value })
          }
        />

        <TextField
          label="Hourly Rate"
          type="number"
          fullWidth
          margin="normal"
          value={formData.hourlyRate}
          onChange={(e) =>
            setFormData({ ...formData, hourlyRate: e.target.value })
          }
        />

        <FormControl fullWidth margin="normal">
          <InputLabel id="facility-label">Facility</InputLabel>
          <Select
            labelId="facility-label"
            value={formData.facilityId}
            label="Facility"
            onChange={(e) =>
              setFormData({ ...formData, facilityId: e.target.value })
            }
          >
            {facilities.map((f) => (
              <MenuItem key={f.facilityId} value={f.facilityId}>
                {f.name} ({f.location})
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <Button
          variant="contained"
          color="primary"
          fullWidth
          onClick={handleSave}
          sx={{ mt: 2, backgroundColor: "#004030", borderColor: "#DCD0A8", color: "white" }}
        >
          Save Slot
        </Button>
      </Paper>

      <Paper sx={{ padding: 4, marginTop: 4 }}>
        <Typography variant="h6" gutterBottom>
          Existing Slots
        </Typography>

        <FormControlLabel
          control={
            <Checkbox
              checked={showAvailableOnly}
              onChange={(e) => setShowAvailableOnly(e.target.checked)}
            />
          }
          label="Show only available slots"
        />

        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Slot Number</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Facility ID</TableCell>
              <TableCell>Location</TableCell>
              <TableCell>Hourly Rate</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {filteredSlots.map((slot) => (
              <TableRow key={slot.id}>
                <TableCell>{slot.slotNumber}</TableCell>
                <TableCell>{slot.available ? "AVAILABLE" : "BOOKED"}</TableCell>
                <TableCell>{slot.facilityId}</TableCell>
                <TableCell>{slot.location}</TableCell>
                <TableCell>{slot.hourlyRate}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>
    </Container>
  );
};

export default ManageParkingSlots;
