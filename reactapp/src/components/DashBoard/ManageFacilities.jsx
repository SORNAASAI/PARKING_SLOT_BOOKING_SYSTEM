/*import React, { useEffect, useState } from "react";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  IconButton,
  Paper,
} from "@mui/material";
import { Edit, Delete } from "@mui/icons-material";
import axios from "axios";

const ManageFacilities = ({ userId, userRole }) => {
  const [facilities, setFacilities] = useState([]);
  const [open, setOpen] = useState(false);
  const [currentFacility, setCurrentFacility] = useState({
    facilityId: null,
    facilityName: "",
    location: "",
    description: "",
  });

  // Fetch facilities
  const fetchFacilities = async () => {
    try {
      const res = await axios.get("http://localhost:8080/api/facilities", {
        headers: { userId, userRole },
      });
      setFacilities(res.data);
    } catch (err) {
      console.error("Error fetching facilities:", err.response?.data || err.message);
    }
  };

  useEffect(() => {
    fetchFacilities();
  }, []);

  const handleOpenDialog = (facility = null) => {
    setCurrentFacility(
      facility || { facilityId: null, facilityName: "", location: "", description: "" }
    );
    setOpen(true);
  };

  const handleCloseDialog = () => setOpen(false);

  // Save (Add or Update)
  const handleSave = async () => {
    try {
      if (currentFacility.facilityId) {
        // Update
        await axios.put(
          `http://localhost:8080/api/facilities/${currentFacility.facilityId}`,
          {
            facilityName: currentFacility.facilityName,
            location: currentFacility.location,
            description: currentFacility.description,
          },
          { headers: { userId, userRole } }
        );
      } else {
        // Create
        await axios.post(
          "http://localhost:8080/api/facilities",
          {
            facilityName: currentFacility.facilityName,
            location: currentFacility.location,
            description: currentFacility.description,
          },
          { headers: { userId, userRole } }
        );
      }
      fetchFacilities();
      handleCloseDialog();
    } catch (err) {
      console.error("Error saving facility:", err.response?.data || err.message);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:8080/api/facilities/${id}`, {
        headers: { userId, userRole },
      });
      fetchFacilities();
    } catch (err) {
      console.error("Error deleting facility:", err.response?.data || err.message);
    }
  };

  return (
    <Paper sx={{ p: 3 }}>
      <h2>Manage Facilities</h2>
      <Button variant="contained" color="primary" onClick={() => handleOpenDialog()} sx={{ mb: 2 }}>
        Add Facility
      </Button>

      
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Name</TableCell>
            <TableCell>Location</TableCell>
            <TableCell>Description</TableCell>
            <TableCell>Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {facilities.map((facility) => (
            <TableRow key={facility.facilityId}>
              <TableCell>{facility.facilityName}</TableCell>
              <TableCell>{facility.location}</TableCell>
              <TableCell>{facility.description}</TableCell>
              <TableCell>
                <IconButton color="primary" onClick={() => handleOpenDialog(facility)}>
                  <Edit />
                </IconButton>
                <IconButton color="error" onClick={() => handleDelete(facility.facilityId)}>
                  <Delete />
                </IconButton>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <Dialog open={open} onClose={handleCloseDialog}>
        <DialogTitle>{currentFacility.facilityId ? "Edit Facility" : "Add Facility"}</DialogTitle>
        <DialogContent>
          <TextField
            label="Name"
            fullWidth
            margin="normal"
            value={currentFacility.facilityName}
            onChange={(e) => setCurrentFacility({ ...currentFacility, facilityName: e.target.value })}
          />
          <TextField
            label="Location"
            fullWidth
            margin="normal"
            value={currentFacility.location}
            onChange={(e) => setCurrentFacility({ ...currentFacility, location: e.target.value })}
          />
          <TextField
            label="Description"
            fullWidth
            margin="normal"
            value={currentFacility.description}
            onChange={(e) => setCurrentFacility({ ...currentFacility, description: e.target.value })}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>Cancel</Button>
          <Button variant="contained" onClick={handleSave}>
            Save
          </Button>
        </DialogActions>
      </Dialog>
    </Paper>
  );
};

export default ManageFacilities;*/


/*newimport React, { useState, useEffect } from "react";
import axios from "axios";

const ManageFacilities = () => {
  const [facilities, setFacilities] = useState([]);
  const [facilityName, setFacilityName] = useState("");   // ✅ define state
  const [location, setLocation] = useState("");           // ✅ define state
  const [description, setDescription] = useState("");     // ✅ define state
  const [openDialog, setOpenDialog] = useState(false);

  // Fetch facilities list
  const fetchFacilities = async () => {
    try {
      const response = await axios.get("http://localhost:8080/api/facilities");
      setFacilities(response.data);
    } catch (error) {
      console.error("Error fetching facilities:", error);
    }
  };

  useEffect(() => {
    fetchFacilities();
  }, []);

  // ✅ close dialog function
  const handleCloseDialog = () => {
    setOpenDialog(false);
    setFacilityName("");
    setLocation("");
    setDescription("");
  };

  // ✅ save facility
  const handleSave = async () => {
  try {
    const response = await axios.post("http://localhost:8080/api/facilities", {
      facilityName,
      location,
      description
    });
    console.log("Facility saved:", response.data);
  } catch (err) {
    console.error("Error saving facility:", err.response?.data || err.message);
  }
}

  return (
    <div>
     
      <button onClick={() => setOpenDialog(true)}>Add Facility</button>

      
      {openDialog && (
        <div className="dialog">
          <input
            type="text"
            value={facilityName}
            onChange={(e) => setFacilityName(e.target.value)}
            placeholder="Facility Name"
          />
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Location"
          />
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Description"
          />
          <button onClick={handleSave}>Save</button>
          <button onClick={handleCloseDialog}>Cancel</button>
        </div>
      )}
    </div>
  );
};

export default ManageFacilities;
*/
/*newimport React, { useState, useEffect } from "react";
import axios from "axios";

const ManageFacilities = () => {
  const [facilities, setFacilities] = useState([]);
  const [facilityName, setFacilityName] = useState("");   // ✅ define state
  const [location, setLocation] = useState("");           // ✅ define state
  const [description, setDescription] = useState("");     // ✅ define state
  const [openDialog, setOpenDialog] = useState(false);

  // Fetch facilities list
  const fetchFacilities = async () => {
    try {
      const response = await axios.get("http://localhost:8080/api/facilities");
      setFacilities(response.data);
    } catch (error) {
      console.error("Error fetching facilities:", error);
    }
  };

  useEffect(() => {
    fetchFacilities();
  }, []);

  // ✅ close dialog function
  const handleCloseDialog = () => {
    setOpenDialog(false);
    setFacilityName("");
    setLocation("");
    setDescription("");
  };

  // ✅ save facility
 // Example save function inside ManageFacilities.jsx
const handleSave = async () => {
  try {
    const user = JSON.parse(localStorage.getItem("user")); 
    // user should have an id or userId (depending on your auth response)

    const facilityData = {
      facilityName,
      location,
      description,
      managerId: user?.id || user?.userId   // 👈 this is the FIX
    };

    const response = await fetch("http://localhost:8080/api/facilities", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(facilityData),
    });

    if (!response.ok) {
      throw new Error("Failed to save facility");
    }

    console.log("Facility saved successfully!");
  } catch (error) {
    console.error("Error saving facility:", error);
  }
};



  return (
    <div>
      
      <button onClick={() => setOpenDialog(true)}>Add Facility</button>

      
      {openDialog && (
        <div className="dialog">
          <input
            type="text"
            value={facilityName}
            onChange={(e) => setFacilityName(e.target.value)}
            placeholder="Facility Name"
          />
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Location"
          />
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Description"
          />
          <button onClick={handleSave}>Save</button>
          <button onClick={handleCloseDialog}>Cancel</button>
        </div>
      )}
    </div>
  );
};

export default ManageFacilities;*/

/*import React, { useState, useEffect } from "react";
import axios from "axios";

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

  // dialog state
  const [openDialog, setOpenDialog] = useState(false);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (storedUser) {
      setUser(storedUser);
      setFormData((prev) => ({ ...prev, managerId: storedUser.id }));
    }
    fetchFacilities();
  }, []);

  const fetchFacilities = async () => {
    try {
      const response = await axios.get("http://localhost:8080/api/facilities");
      setFacilities(response.data);
    } catch (error) {
      console.error("Error fetching facilities:", error);
    }
  };

  const handleSave = async () => {
    try {
      if (editingFacility) {
        // update facility
        await axios.put(
          `http://localhost:8080/api/facilities/${editingFacility.facilityId}`,
          formData
        );
      } else {
        // create facility
        await axios.post("http://localhost:8080/api/facilities", formData);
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
    <div>
      <h2>Manage Facilities</h2>
      <button onClick={() => handleOpenDialog()}>Add Facility</button>

      
      <ul>
        {facilities.map((facility) => (
          <li key={facility.facilityId}>
            {facility.facilityName} - {facility.location} ({facility.description})
            <button sx={{ mt: 2 ,backgroundColor: "#004030", borderColor: "#DCD0A8", color: "white"}}onClick={() => handleOpenDialog(facility)}>Edit</button>
          </li>
        ))}
      </ul>

      
      {openDialog && (
        <div className="dialog">
          <h3>{editingFacility ? "Edit Facility" : "Add Facility"}</h3>
          <input
            type="text"
            placeholder="Facility Name"
            value={formData.facilityName}
            onChange={(e) =>
              setFormData({ ...formData, facilityName: e.target.value })
            }
          />
          <input
            type="text"
            placeholder="Location"
            value={formData.location}
            onChange={(e) =>
              setFormData({ ...formData, location: e.target.value })
            }
          />
          <textarea
            placeholder="Description"
            value={formData.description}
            onChange={(e) =>
              setFormData({ ...formData, description: e.target.value })
            }
          />
          <button onClick={handleSave}>
            {editingFacility ? "Update" : "Save"}
          </button>
          <button onClick={handleCloseDialog}sx={{ mt: 2 ,backgroundColor: "#004030", borderColor: "#DCD0A8", color: "white"}}>Cancel</button>
        </div>
      )}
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

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (storedUser) {
      setUser(storedUser);
      setFormData((prev) => ({ ...prev, managerId: storedUser.id }));
    }
    fetchFacilities();
  }, []);

  const fetchFacilities = async () => {
    try {
      const response = await axios.get("http://localhost:8080/api/facilities");
      setFacilities(response.data);
    } catch (error) {
      console.error("Error fetching facilities:", error);
    }
  };

  const handleSave = async () => {
    try {
      if (editingFacility) {
        await axios.put(
          `http://localhost:8080/api/facilities/${editingFacility.facilityId}`,
          formData
        );
      } else {
        await axios.post("http://localhost:8080/api/facilities", formData);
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
        sx={{ mt: 2 ,backgroundColor: "#004030", borderColor: "#DCD0A8", color: "white"}}
      >
        Add Facility
      </Button>

      <TableContainer component={Paper}>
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
                     sx={{ mt: 2 ,backgroundColor: "#004030", borderColor: "#DCD0A8", color: "white"}}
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

