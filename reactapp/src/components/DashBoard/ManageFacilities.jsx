

/*import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  Button,
  IconButton,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";

const ManageFacilities = () => {
  const [facilities, setFacilities] = useState([]);
  const [formData, setFormData] = useState({
    facilityId: null,
    facilityName: "",
    location: "",
    description: "",
    managerId: null,
  });
  const [editingFacility, setEditingFacility] = useState(null);
  const [user, setUser] = useState(null);
  const [openDialog, setOpenDialog] = useState(false);

  // 🔑 Get token from stored user
  const storedUser = localStorage.getItem("user")
    ? JSON.parse(localStorage.getItem("user"))
    : null;

  const token = storedUser?.token;
  const authHeader = token ? { Authorization: `Bearer ${token}` } : {};

  useEffect(() => {
    if (storedUser) {
      setUser(storedUser);
      setFormData((prev) => ({ ...prev, managerId: storedUser.id }));
    }
    fetchFacilities();
  }, []);

  const fetchFacilities = async () => {
    try {
      console.log("JWT Token used for fetch:", token); // ✅ debug
      const response = await axios.get(
        "http://localhost:8080/api/facilities",
        { headers: authHeader }
      );
      console.log("Facilities fetched:", response.data); // ✅ debug
      setFacilities(response.data);
    } catch (error) {
      console.error("Error fetching facilities:", error);
    }
  };

  const handleSave = async () => {
    try {
      console.log("JWT Token used for save:", token); // ✅ debug
      if (editingFacility) {
        await axios.put(
          `http://localhost:8080/api/facilities/${editingFacility.facilityId}`,
          formData,
          { headers: authHeader }
        );
      } else {
        await axios.post(
          "http://localhost:8080/api/facilities",
          formData,
          { headers: authHeader }
        );
      }
      fetchFacilities();
      handleCloseDialog();
    } catch (error) {
      console.error("Error saving facility:", error);
    }
  };

  const handleOpenDialog = (facility = null) => {
    if (facility) {
      setEditingFacility(facility);
      setFormData({
        facilityId: facility.facilityId,
        facilityName: facility.facilityName,
        location: facility.location,
        description: facility.description,
        managerId: user ? user.id : null,
      });
    } else {
      setEditingFacility(null);
      setFormData({
        facilityId: null,
        facilityName: "",
        location: "",
        description: "",
        managerId: user ? user.id : null,
      });
    }
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setEditingFacility(null);
    setFormData({
      facilityId: null,
      facilityName: "",
      location: "",
      description: "",
      managerId: user ? user.id : null,
    });
  };

  return (
    <div style={{ padding: 20 }}>
      <Typography variant="h4" gutterBottom>
        Manage Facilities
      </Typography>

      <Button
        variant="contained"
        color="primary"
        onClick={() => handleOpenDialog()}
        sx={{ mt: 2, backgroundColor: "#004030", borderColor: "#DCD0A8", color: "white" }}
      >
        Add Facility
      </Button>

      <TableContainer component={Paper} sx={{ mt: 2 }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Facility Name</TableCell>
              <TableCell>Location</TableCell>
              <TableCell>Description</TableCell>
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {facilities.map((facility) => (
              <TableRow key={facility.facilityId}>
                <TableCell>{facility.facilityName}</TableCell>
                <TableCell>{facility.location}</TableCell>
                <TableCell>{facility.description}</TableCell>
                <TableCell align="right">
                  <IconButton
                    color="primary"
                    sx={{ mt: 2, backgroundColor: "#004030", borderColor: "#DCD0A8", color: "white" }}
                    onClick={() => handleOpenDialog(facility)}
                  >
                    <EditIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog open={openDialog} onClose={handleCloseDialog} fullWidth maxWidth="sm">
        <DialogTitle>{editingFacility ? "Edit Facility" : "Add Facility"}</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            label="Facility Name"
            fullWidth
            value={formData.facilityName}
            onChange={(e) => setFormData({ ...formData, facilityName: e.target.value })}
          />
          <TextField
            margin="dense"
            label="Location"
            fullWidth
            value={formData.location}
            onChange={(e) => setFormData({ ...formData, location: e.target.value })}
          />
          <TextField
            margin="dense"
            label="Description"
            fullWidth
            multiline
            rows={3}
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog} color="secondary">
            Cancel
          </Button>
          <Button onClick={handleSave} variant="contained" color="primary">
            {editingFacility ? "Update" : "Save"}
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
};

export default ManageFacilities;
*/
import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  Button,
  IconButton,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";

const ManageFacilities = () => {
  const [facilities, setFacilities] = useState([]);
  const [formData, setFormData] = useState({
    facilityId: null,
    facilityName: "",
    location: "",
    description: "",
    managerId: null,
  });
  const [editingFacility, setEditingFacility] = useState(null);
  const [user, setUser] = useState(null);
  const [openDialog, setOpenDialog] = useState(false);

  // Get token from stored user
  const storedUser = localStorage.getItem("user")
    ? JSON.parse(localStorage.getItem("user"))
    : null;

  const token = storedUser?.token;
  const authHeader = token ? { Authorization: `Bearer ${token}` } : {};

  useEffect(() => {
    if (storedUser) {
      setUser(storedUser);
      setFormData((prev) => ({ ...prev, managerId: storedUser.id }));
    }
    fetchFacilities();
  }, []);

  // Fetch facilities with JWT header
  const fetchFacilities = async () => {
    try {
      console.log("JWT Token used for fetch:", token); // Debug token
      const response = await axios.get(
        "http://localhost:8080/api/facilities",
        { headers: authHeader }
      );
      console.log("Facilities fetched:", response.data); // Debug fetched data
      setFacilities(response.data);
    } catch (error) {
      console.error("Error fetching facilities:", error);
    }
  };

  // Save or update facility
  const handleSave = async () => {
    try {
      console.log("JWT Token used for save:", token); // Debug token
      if (editingFacility) {
        await axios.put(
          `http://localhost:8080/api/facilities/${editingFacility.facilityId}`,
          formData,
          { headers: authHeader }
        );
      } else {
        await axios.post(
          "http://localhost:8080/api/facilities",
          formData,
          { headers: authHeader }
        );
      }
      fetchFacilities();
      handleCloseDialog();
    } catch (error) {
      console.error("Error saving facility:", error);
    }
  };

  const handleOpenDialog = (facility = null) => {
    if (facility) {
      setEditingFacility(facility);
      setFormData({
        facilityId: facility.facilityId,
        facilityName: facility.facilityName,
        location: facility.location,
        description: facility.description,
        managerId: user ? user.id : null,
      });
    } else {
      setEditingFacility(null);
      setFormData({
        facilityId: null,
        facilityName: "",
        location: "",
        description: "",
        managerId: user ? user.id : null,
      });
    }
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setEditingFacility(null);
    setFormData({
      facilityId: null,
      facilityName: "",
      location: "",
      description: "",
      managerId: user ? user.id : null,
    });
  };

  return (
    <div style={{ padding: 20 }}>
      <Typography variant="h4" gutterBottom>
        Manage Facilities
      </Typography>

      <Button
        variant="contained"
        color="primary"
        onClick={() => handleOpenDialog()}
        sx={{ mt: 2, backgroundColor: "#004030", borderColor: "#DCD0A8", color: "white" }}
      >
        Add Facility
      </Button>

      <TableContainer component={Paper} sx={{ mt: 2 }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Facility Name</TableCell>
              <TableCell>Location</TableCell>
              <TableCell>Description</TableCell>
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {facilities.map((facility) => (
              <TableRow key={facility.facilityId}>
                <TableCell>{facility.facilityName}</TableCell>
                <TableCell>{facility.location}</TableCell>
                <TableCell>{facility.description}</TableCell>
                <TableCell align="right">
                  <IconButton
                    color="primary"
                    sx={{ mt: 2, backgroundColor: "#004030", borderColor: "#DCD0A8", color: "white" }}
                    onClick={() => handleOpenDialog(facility)}
                  >
                    <EditIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog open={openDialog} onClose={handleCloseDialog} fullWidth maxWidth="sm">
        <DialogTitle>{editingFacility ? "Edit Facility" : "Add Facility"}</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            label="Facility Name"
            fullWidth
            value={formData.facilityName}
            onChange={(e) => setFormData({ ...formData, facilityName: e.target.value })}
          />
          <TextField
            margin="dense"
            label="Location"
            fullWidth
            value={formData.location}
            onChange={(e) => setFormData({ ...formData, location: e.target.value })}
          />
          <TextField
            margin="dense"
            label="Description"
            fullWidth
            multiline
            rows={3}
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog} color="secondary">
            Cancel
          </Button>
          <Button onClick={handleSave} variant="contained" color="primary">
            {editingFacility ? "Update" : "Save"}
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
};

export default ManageFacilities;
