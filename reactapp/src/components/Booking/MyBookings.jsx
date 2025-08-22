
/* without import React, { useEffect, useState } from "react";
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
import EditBookingForm from "./EditBookingForm";

const MyBookings = () => {
  const { user } = useAuth();
  const username = user?.username;
  const token = user?.token; // ✅ get token from user context
  const authHeader = token ? { Authorization: `Bearer ${token}` } : {}; // ✅ header for axios

  const [bookings, setBookings] = useState([]);
  const [message, setMessage] = useState("");
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedBookingId, setSelectedBookingId] = useState(null);

  const [openEditDialog, setOpenEditDialog] = useState(false);
  const [editingBookingId, setEditingBookingId] = useState(null);

  // Fetch user bookings
  const fetchBookings = async () => {
    try {
      const res = await axios.get(
        `http://localhost:8080/bookings/user/${username}`,
        { headers: authHeader } // ✅ attach token
      );
      setBookings(res.data);
    } catch (err) {
      console.error(err);
      setMessage("Failed to fetch bookings.");
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleOpenDialog = (bookingId) => {
    setSelectedBookingId(bookingId);
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setSelectedBookingId(null);
  };

  // Cancel booking
  const handleCancel = async () => {
    try {
      await axios.put(
        `http://localhost:8080/bookings/cancel/${selectedBookingId}`,
        {},
        { headers: authHeader } // ✅ attach token
      );
      setMessage("Booking cancelled successfully!");
      fetchBookings();
    } catch (err) {
      console.error(err);
      setMessage("Failed to cancel booking.");
    } finally {
      handleCloseDialog();
    }
  };

  const handleOpenEdit = (bookingId) => {
    setEditingBookingId(bookingId);
    setOpenEditDialog(true);
  };

  const handleCloseEdit = () => {
    setEditingBookingId(null);
    setOpenEditDialog(false);
    fetchBookings();
  };

  return (
    <Paper style={{ padding: "20px", maxWidth: 800, margin: "auto" }}>
      <Typography variant="h6" gutterBottom>
        My Bookings
      </Typography>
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
                      sx={{ mt: 2, backgroundColor: "#004030", borderColor: "#DCD0A8", color: "white" }}
                      style={{ marginRight: "8px" }}
                    >
                      Cancel
                    </Button>
                    <Button
                      variant="contained"
                      color="primary"
                      sx={{ mt: 2, backgroundColor: "#004030", borderColor: "#DCD0A8", color: "white" }}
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
