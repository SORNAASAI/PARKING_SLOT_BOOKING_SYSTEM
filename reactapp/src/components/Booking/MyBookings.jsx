/*import React, { useEffect, useState } from "react";
import axios from "axios";
import { List, ListItem, ListItemText, Typography, Paper, Box, Button } from "@mui/material";

const MyBookings = ({ userId }) => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const res = await axios.get(`http://localhost:8080/api/bookings/user/${userId}`);
        setBookings(res.data);
      } catch (err) {
        console.error("Error fetching bookings:", err);
        setError(err.response?.data?.message || err.message || "Failed to load bookings");
      } finally {
        setLoading(false);
      }
    };

    if (userId) fetchBookings();
  }, [userId]);

  const handleCancel = async (bookingId) => {
    try {
      await axios.put(`http://localhost:8080/api/bookings/cancel/${bookingId}`);
      setBookings((prev) => prev.map(b => 
        b.bookingId === bookingId ? { ...b, status: "CANCELLED" } : b
      ));
    } catch (err) {
      console.error("Error cancelling booking:", err);
      setError("Failed to cancel booking");
    }
  };

  if (loading) return <Typography>Loading bookings...</Typography>;
  if (error) return <Typography color="error">{error}</Typography>;

  return (
     <List>
      {bookings.map((booking) => (
        <ListItem
          key={booking.bookingId}
          divider
          button
          onClick={() => navigate(`/user/booking/${booking.bookingId}`)}
        >
          <ListItemText
            primary={`Slot: ${booking.slot?.slotNumber || "N/A"}`}
            secondary={`Vehicle: ${booking.vehicleNumber || "N/A"} | From: ${booking.startTime} | To: ${booking.endTime} | Status: ${booking.status}`}
          />
         
        </ListItem>
      ))}
    </List>
  );
};

export default MyBookings;
*/
// src/components/Booking/MyBookings.jsx
/*import React, { useEffect, useState } from "react";
import axios from "axios";
import { Paper, Typography, List, ListItem, ListItemText, Button } from "@mui/material";
import { useAuth } from "../../context/AuthContext";

const MyBookings = () => {
  const { userId } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (userId) fetchBookings();
  }, [userId]);

  const fetchBookings = async () => {
    try {
      const res = await axios.get(`http://localhost:8080/api/bookings/user/${userId}`);
      setBookings(res.data);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async (bookingId) => {
    try {
      await axios.put(`http://localhost:8080/api/bookings/cancel/${bookingId}`);
      setBookings((prev) =>
        prev.map((b) => (b.bookingId === bookingId ? { ...b, status: "CANCELLED" } : b))
      );
    } catch (err) {
      console.error(err);
      setError("Failed to cancel booking");
    }
  };

  if (loading) return <Typography>Loading bookings...</Typography>;
  if (error) return <Typography color="error">{error}</Typography>;

  return (
    <Paper style={{ padding: "20px" }}>
      <Typography variant="h5" mb={2}>
        My Bookings
      </Typography>
      {bookings.length === 0 ? (
        <Typography>No bookings found.</Typography>
      ) : (
        <List>
          {bookings.map((b) => (
            <ListItem key={b.bookingId} divider>
              <ListItemText
                primary={`Slot: ${b.slot?.slotNumber || "N/A"}`}
                secondary={`Vehicle: ${b.vehicleNumber} | From: ${b.startTime} | To: ${b.endTime} | Status: ${b.status}`}
              />
              {b.status !== "CANCELLED" && (
                <Button variant="outlined" color="secondary" onClick={() => handleCancel(b.bookingId)}>
                  Cancel
                </Button>
              )}
            </ListItem>
          ))}
        </List>
      )}
    </Paper>
  );
};

export default MyBookings;
*/
/*perfectimport React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Paper,
  Typography,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
} from "@mui/material";
import { useAuth } from "../../context/AuthContext";

const MyBookings = () => {
  const { user } = useAuth();
  const username = user?.username;

  const [bookings, setBookings] = useState([]);
  const [message, setMessage] = useState("");
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedBookingId, setSelectedBookingId] = useState(null);

  // Fetch user bookings
  const fetchBookings = async () => {
    try {
      const res = await axios.get(`http://localhost:8080/bookings/user/${username}`);
      setBookings(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  // Open confirmation dialog
  const handleOpenDialog = (bookingId) => {
    setSelectedBookingId(bookingId);
    setOpenDialog(true);
  };

  // Close dialog
  const handleCloseDialog = () => {
    setOpenDialog(false);
    setSelectedBookingId(null);
  };

  // Cancel booking
  const handleCancel = async () => {
    try {
      await axios.put(`http://localhost:8080/bookings/cancel/${selectedBookingId}`);
      setMessage("Booking cancelled successfully!");
      fetchBookings(); // refresh bookings
    } catch (err) {
      console.error(err);
      setMessage("Failed to cancel booking.");
    } finally {
      handleCloseDialog();
    }
  };

  return (
    <Paper style={{ padding: "20px", maxWidth: 800, margin: "auto" }}>
      <Typography variant="h6" gutterBottom>My Bookings</Typography>
      {message && <Typography color="secondary">{message}</Typography>}
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Slot Number</TableCell>
            <TableCell>Facility</TableCell>
            <TableCell>Status</TableCell>
            <TableCell>Start Time</TableCell>
            <TableCell>End Time</TableCell>
            <TableCell>Total Cost</TableCell>
            <TableCell>Action</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {bookings.map((booking) => (
            <TableRow key={booking.bookingId}>
              <TableCell>{booking.slotNumber}</TableCell>
              <TableCell>{booking.facilityName}</TableCell>
              <TableCell>{booking.status}</TableCell>
              <TableCell>{new Date(booking.startTime).toLocaleString()}</TableCell>
              <TableCell>{new Date(booking.endTime).toLocaleString()}</TableCell>
              <TableCell>₹{booking.totalCost}</TableCell>
              <TableCell>
                {booking.status !== "CANCELLED" && (
                  <Button
                    variant="contained"
                    color="secondary"
                    onClick={() => handleOpenDialog(booking.bookingId)}
                  >
                    Cancel
                  </Button>
                )}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

     
      <Dialog open={openDialog} onClose={handleCloseDialog}>
        <DialogTitle>Confirm Cancellation</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to cancel this booking? This action cannot be undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog} color="primary">
            No
          </Button>
          <Button onClick={handleCancel} color="secondary" variant="contained">
            Yes, Cancel
          </Button>
        </DialogActions>
      </Dialog>
    </Paper>
  );
};

export default MyBookings;
*/
import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Paper,
  Typography,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
} from "@mui/material";
import { useAuth } from "../../context/AuthContext";
import EditBookingForm from "./EditBookingForm"; // ✅ import your edit form

const MyBookings = () => {
  const { user } = useAuth();
  const username = user?.username;

  const [bookings, setBookings] = useState([]);
  const [message, setMessage] = useState("");
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedBookingId, setSelectedBookingId] = useState(null);

  // NEW: Edit state
  const [openEditDialog, setOpenEditDialog] = useState(false);
  const [editingBookingId, setEditingBookingId] = useState(null);

  // Fetch user bookings
  const fetchBookings = async () => {
    try {
      const res = await axios.get(`http://localhost:8080/bookings/user/${username}`);
      setBookings(res.data);
    } catch (err) {
      console.error(err);
    }
  };



  useEffect(() => {
    fetchBookings();
  }, []);

  // Open cancel confirmation dialog
  const handleOpenDialog = (bookingId) => {
    setSelectedBookingId(bookingId);
    setOpenDialog(true);
  };

  // Close cancel dialog
  const handleCloseDialog = () => {
    setOpenDialog(false);
    setSelectedBookingId(null);
  };

  // Cancel booking
  const handleCancel = async () => {
    try {
      await axios.put(`http://localhost:8080/bookings/cancel/${selectedBookingId}`);
      setMessage("Booking cancelled successfully!");
      fetchBookings(); // refresh bookings
    } catch (err) {
      console.error(err);
      setMessage("Failed to cancel booking.");
    } finally {
      handleCloseDialog();
    }
  };

  // Open edit dialog
  const handleOpenEdit = (bookingId) => {
    setEditingBookingId(bookingId);
    setOpenEditDialog(true);
  };

  // Close edit dialog
  const handleCloseEdit = () => {
    setEditingBookingId(null);
    setOpenEditDialog(false);
    fetchBookings(); // refresh after edit
  };

  return (
    <Paper style={{ padding: "20px", maxWidth: 800, margin: "auto" }}>
      <Typography variant="h6" gutterBottom>My Bookings</Typography>
      {message && <Typography color="secondary">{message}</Typography>}
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Slot Number</TableCell>
            <TableCell>Facility</TableCell>
            <TableCell>Status</TableCell>
            <TableCell>Start Time</TableCell>
            <TableCell>End Time</TableCell>
            <TableCell>Total Cost</TableCell>
            <TableCell>Action</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {bookings.map((booking) => (
            <TableRow key={booking.bookingId}>
              <TableCell>{booking.slotNumber}</TableCell>
              <TableCell>{booking.facilityName}</TableCell>
              <TableCell>{booking.status}</TableCell>
              <TableCell>{new Date(booking.startTime).toLocaleString()}</TableCell>
              <TableCell>{new Date(booking.endTime).toLocaleString()}</TableCell>
              <TableCell>₹{booking.totalCost}</TableCell>
              <TableCell>
                {booking.status !== "CANCELLED" && (
                  <>
                    <Button
                      variant="contained"
                      color="secondary"
                      onClick={() => handleOpenDialog(booking.bookingId)}
                      sx={{ mt: 2 ,backgroundColor: "#004030", borderColor: "#DCD0A8", color: "white"}}
                      style={{ marginRight: "8px" }}
                    >
                      Cancel
                    </Button>
                    <Button
                      variant="contained"
                      color="primary"
                      sx={{ mt: 2 ,backgroundColor: "#004030", borderColor: "#DCD0A8", color: "white"}}
                      onClick={() => handleOpenEdit(booking.bookingId)}
                    >
                      Edit
                    </Button>
                  </>
                )}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      
      <Dialog open={openDialog} onClose={handleCloseDialog}>
        <DialogTitle>Confirm Cancellation</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to cancel this booking? This action cannot be undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog} color="primary">
            No
          </Button>
          <Button onClick={handleCancel} color="secondary" variant="contained">
            Yes, Cancel
          </Button>
        </DialogActions>
      </Dialog>

      
      <Dialog open={openEditDialog} onClose={handleCloseEdit} maxWidth="sm" fullWidth>
        <DialogTitle>Edit Booking</DialogTitle>
        <DialogContent>
          {editingBookingId && (
            <EditBookingForm bookingId={editingBookingId} onUpdate={handleCloseEdit} />
          )}
        </DialogContent>
      </Dialog>
    </Paper>
  );
};

export default MyBookings;
