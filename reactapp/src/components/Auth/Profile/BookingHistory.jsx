/*import React, { useEffect, useState } from "react";
import axios from "axios";

const BookingHistory = ({ userId }) => {   // ✅ get userId from props
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    axios.get(`/bookings/user/${userId}`)   // ✅ backend endpoint should accept userId
      .then(res => setBookings(res.data))
      .catch(err => console.error(err));
  }, [userId]);

  return (
    <div className="card">
      <h3>Booking History</h3>
      <table>
        <thead>
          <tr>
            <th>Slot</th>
            <th>Start</th>
            <th>End</th>
            <th>Cost</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {bookings.map(b => (
            <tr key={b.bookingId}>
              <td>{b.parkingSlot?.slotNumber}</td>
              <td>{new Date(b.startTime).toLocaleString()}</td>
              <td>{new Date(b.endTime).toLocaleString()}</td>
              <td>₹{b.totalCost}</td>
              <td>{b.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default BookingHistory;*/
import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Card,
  CardContent,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Box,
} from "@mui/material";

const BookingHistory = ({ userId }) => {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    axios
      .get(`/bookings/user/${userId}`)
      .then((res) => setBookings(res.data))
      .catch((err) => console.error(err));
  }, [userId]);

  return (
    <Card
      sx={{
        borderRadius: "16px",
        boxShadow: "0 6px 16px rgba(0,0,0,0.15)",
        "&:hover": { transform: "translateY(-6px)" },
      }}
    >
      <Box
        sx={{
          background: "linear-gradient(135deg, #004030 0%, #6A7F4E 100%)",
          color: "white",
          p: 2,
          borderTopLeftRadius: "16px",
          borderTopRightRadius: "16px",
        }}
      >
        <Typography variant="h6" fontWeight="bold">
          Booking History
        </Typography>
      </Box>

      <CardContent>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Slot</TableCell>
              <TableCell>Start</TableCell>
              <TableCell>End</TableCell>
              <TableCell>Cost</TableCell>
              <TableCell>Status</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {bookings.map((b) => (
              <TableRow key={b.bookingId}>
                <TableCell>{b.parkingSlot?.slotNumber}</TableCell>
                <TableCell>{new Date(b.startTime).toLocaleString()}</TableCell>
                <TableCell>{new Date(b.endTime).toLocaleString()}</TableCell>
                <TableCell>₹{b.totalCost}</TableCell>
                <TableCell>{b.status}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
};

export default BookingHistory;

