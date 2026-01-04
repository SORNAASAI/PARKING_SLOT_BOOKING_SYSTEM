// src/components/payment/MyPayment.jsx
/*import React, { useEffect, useState } from "react";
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

const MyPayment = () => {
  const storedUser = localStorage.getItem("user")
    ? JSON.parse(localStorage.getItem("user"))
    : null;
  const token = storedUser?.token;

  const authHeader = token ? { Authorization: `Bearer ${token}` } : {};

  const [payments, setPayments] = useState([]);
  const [message, setMessage] = useState("");

  const [openDialog, setOpenDialog] = useState(false);
  const [selectedBookingId, setSelectedBookingId] = useState(null);

  const fetchPayments = async () => {
    try {
      const res = await axios.get("http://localhost:8080/api/payments", {
        headers: authHeader,
      });
      setPayments(res.data); // show all payments
    } catch (err) {
      console.error(err);
      setMessage("Failed to fetch payment details.");
    }
  };

  useEffect(() => {
    fetchPayments();
  }, []);

  const handleOpenDialog = (bookingId) => {
    setSelectedBookingId(bookingId);
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setSelectedBookingId(null);
    setOpenDialog(false);
  };

  const handleRefund = async () => {
    if (!selectedBookingId) return;
    try {
      await axios.post(
        `http://localhost:8080/api/payments/booking/${selectedBookingId}/refund`,
        {},
        { headers: authHeader }
      );
      setMessage("Payment refunded successfully!");
      fetchPayments();
    } catch (err) {
      console.error(err);
      setMessage("Failed to refund payment.");
    } finally {
      handleCloseDialog();
    }
  };

  return (
    <Paper style={{ padding: "20px", maxWidth: 850, margin: "auto" }}>
      <Typography variant="h6" gutterBottom>
        Payment History
      </Typography>

      {message && <Typography color="secondary">{message}</Typography>}

      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Payment ID</TableCell>
            <TableCell>Booking ID</TableCell>
            <TableCell>Amount</TableCell>
            <TableCell>Payment Method</TableCell>
            <TableCell>Status</TableCell>
            <TableCell>Paid On</TableCell>
            <TableCell>Action</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {payments.map((p) => (
            <TableRow key={p.paymentId}>
              <TableCell>{p.paymentId}</TableCell>
              <TableCell>{p.booking?.bookingId || "N/A"}</TableCell>
              <TableCell>₹{p.amount}</TableCell>
              <TableCell>{p.paymentMethod}</TableCell>
              <TableCell>{p.status}</TableCell>
              <TableCell>
                {p.paymentDate
                  ? new Date(p.paymentDate).toLocaleString()
                  : "N/A"}
              </TableCell>
              <TableCell>
                {p.status === "COMPLETED" && (
                  <Button
                    variant="contained"
                    sx={{
                      mt: 1,
                      backgroundColor: "#004030",
                      borderColor: "#DCD0A8",
                      color: "white",
                    }}
                    onClick={() => handleOpenDialog(p.booking?.bookingId)}
                  >
                    Refund
                  </Button>
                )}
              </TableCell>
            </TableRow>
          ))}
          {payments.length === 0 && (
            <TableRow>
              <TableCell colSpan={7} align="center">
                No payments found.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>

      <Dialog open={openDialog} onClose={handleCloseDialog}>
        <DialogTitle>Confirm Refund</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to refund this payment? This action cannot be
            undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>No</Button>
          <Button
            onClick={handleRefund}
            variant="contained"
            color="secondary"
          >
            Yes, Refund
          </Button>
        </DialogActions>
      </Dialog>
    </Paper>
  );
};

export default MyPayment;*/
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
import { useAuth } from "../../context/AuthContext"; // ✅ use your AuthContext

const MyPayment = () => {
  const { user } = useAuth(); // ✅ get logged-in user
  const username = user?.username;
  const token = user?.token;
  const authHeader = token ? { Authorization: `Bearer ${token}` } : {};

  const [payments, setPayments] = useState([]);
  const [message, setMessage] = useState("");
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedBookingId, setSelectedBookingId] = useState(null);

  const fetchPayments = async () => {
    try {
      const res = await axios.get("http://localhost:8080/api/payments", {
        headers: authHeader,
      });
      // Filter payments for this user only
      const userPayments = res.data.filter(
        (p) => p.booking?.user?.username === username
      );
      setPayments(userPayments);
    } catch (err) {
      console.error(err);
      setMessage("Failed to fetch payment details.");
    }
  };

  useEffect(() => {
    if (user) fetchPayments(); // fetch only if user exists
  }, [user]);

  const handleOpenDialog = (bookingId) => {
    setSelectedBookingId(bookingId);
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setSelectedBookingId(null);
    setOpenDialog(false);
  };

  const handleRefund = async () => {
    if (!selectedBookingId) return;
    try {
      await axios.post(
        `http://localhost:8080/api/payments/booking/${selectedBookingId}/refund`,
        {},
        { headers: authHeader }
      );
      setMessage("Payment refunded successfully!");
      fetchPayments();
    } catch (err) {
      console.error(err);
      setMessage("Failed to refund payment.");
    } finally {
      handleCloseDialog();
    }
  };

  return (
    <Paper style={{ padding: "20px", maxWidth: 850, margin: "auto" }}>
      <Typography variant="h6" gutterBottom>
        Payment History
      </Typography>

      {message && <Typography color="secondary">{message}</Typography>}

      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Payment ID</TableCell>
            <TableCell>Booking ID</TableCell>
            <TableCell>Amount</TableCell>
            <TableCell>Payment Method</TableCell>
            <TableCell>Status</TableCell>
            <TableCell>Paid On</TableCell>
            <TableCell>Action</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {payments.length ? (
            payments.map((p) => (
              <TableRow key={p.paymentId}>
                <TableCell>{p.paymentId}</TableCell>
                <TableCell>{p.booking?.bookingId || "N/A"}</TableCell>
                <TableCell>₹{p.amount}</TableCell>
                <TableCell>{p.paymentMethod}</TableCell>
                <TableCell>{p.status}</TableCell>
                <TableCell>
                  {p.paymentDate
                    ? new Date(p.paymentDate).toLocaleString()
                    : "N/A"}
                </TableCell>
                <TableCell>
                  {p.status === "COMPLETED" && (
                    <Button
                      variant="contained"
                      sx={{
                        mt: 1,
                        backgroundColor: "#004030",
                        borderColor: "#DCD0A8",
                        color: "white",
                      }}
                      onClick={() =>
                        handleOpenDialog(p.booking?.bookingId)
                      }
                    >
                      Refund
                    </Button>
                  )}
                </TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={7} align="center">
                No payments found.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>

      <Dialog open={openDialog} onClose={handleCloseDialog}>
        <DialogTitle>Confirm Refund</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to refund this payment? This action cannot
            be undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>No</Button>
          <Button
            onClick={handleRefund}
            variant="contained"
            color="secondary"
          >
            Yes, Refund
          </Button>
        </DialogActions>
      </Dialog>
    </Paper>
  );
};

export default MyPayment;
// not used