import React, { useEffect, useState } from "react";
import axios from "axios";
import { Paper, Typography, Button } from "@mui/material";

const BookingDetails = ({ bookingId }) => {
  const [booking, setBooking] = useState(null);

  const fetchBooking = () => {
    axios.get(`http://localhost:8080/api/bookings/${bookingId}`)
      .then(res => setBooking(res.data))
      .catch(err => console.error(err));
  };

  useEffect(() => {
    fetchBooking();
  }, [bookingId]);

  if (!booking) return <Typography>Loading...</Typography>;

  return (
    <Paper style={{ padding: "20px" }}>
      <Typography variant="h6">Booking Details</Typography>
      <Typography>Vehicle: {booking.vehicle?.vehicleNumber}</Typography>
      <Typography>Slot: {booking.slot?.slotNumber}</Typography>
      <Typography>From: {booking.startTime}</Typography>
      <Typography>To: {booking.endTime}</Typography>
      <Typography>Cost: ₹{booking.totalCost}</Typography>
      <Typography>Status: {booking.status}</Typography>

      {booking.status !== "CANCELLED" && (
        <Button
          variant="contained"
          color="secondary"
          sx={{ mt: 2 ,backgroundColor: "#004030", borderColor: "#DCD0A8", color: "white"}}
          onClick={() => 
            axios.put(`http://localhost:8080/api/bookings/cancel/${booking.bookingId}`)
              .then(() => fetchBooking()) // refresh state
              .catch(err => console.error(err))
          }
        >
          Cancel Booking
        </Button>
      )}
    </Paper>
  );
};

export default BookingDetails;
