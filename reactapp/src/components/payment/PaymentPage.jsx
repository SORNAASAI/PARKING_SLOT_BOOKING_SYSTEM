// src/components/payment/PaymentPage.jsx
/* without import React, { useState } from "react";
import axios from "axios";
import {
  Paper,
  Typography,
  TextField,
  Button,
  MenuItem,
} from "@mui/material";

const PaymentPage = ({ bookingId, estimatedCost }) => {
  const [paymentMethod, setPaymentMethod] = useState("");
  const [message, setMessage] = useState("");

  const handlePayment = async () => {
    if (!paymentMethod) {
      setMessage("Please select a payment method.");
      return;
    }

    try {
      const response = await axios.post(
        `http://localhost:8080/api/payments/booking/${bookingId}`,
        {
          amount: estimatedCost,
          paymentMethod: paymentMethod,
        }
      );

      if (response.data.status === "PENDING" || response.data.status === "COMPLETED") {
        setMessage("Payment successful! Transaction ID: " + response.data.transactionId);
      } else {
        setMessage("Payment failed. Try again.");
      }
    } catch (err) {
      console.error(err);
      setMessage("Payment failed: " + (err.response?.data?.message || err.message));
    }
  };

  return (
    <Paper style={{ padding: "20px", maxWidth: 500, margin: "20px auto" }}>
      <Typography variant="h6" gutterBottom>
        Make Payment
      </Typography>
      <TextField
        label="Amount"
        value={estimatedCost}
        fullWidth
        margin="normal"
        InputProps={{
          readOnly: true,
        }}
      />
      <TextField
        select
        label="Payment Method"
        value={paymentMethod}
        onChange={(e) => setPaymentMethod(e.target.value)}
        fullWidth
        margin="normal"
        required
      >
        <MenuItem value="CREDIT_CARD">Credit Card</MenuItem>
        <MenuItem value="DEBIT_CARD">Debit Card</MenuItem>
        <MenuItem value="PAYPAL">PayPal</MenuItem>
        <MenuItem value="STRIPE">Stripe</MenuItem>
        <MenuItem value="APPLE_PAY">Apple Pay</MenuItem>
        <MenuItem value="GOOGLE_PAY">Google Pay</MenuItem>
        <MenuItem value="CASH">Cash</MenuItem>
      </TextField>
      <Button
        variant="contained"
        color="primary"
        fullWidth
        
        onClick={handlePayment}
        sx={{ mt: 2 ,backgroundColor: "#004030", borderColor: "#DCD0A8", color: "white"}}
      >
        Pay Now
      </Button>

      {message && (
        <Typography color="secondary" sx={{ mt: 2 }}>
          {message}
        </Typography>
      )}
    </Paper>
  );
};

export default PaymentPage;*/
// src/components/payment/PaymentPage.jsx
import React, { useState } from "react";
import axios from "axios";
import {
  Paper,
  Typography,
  TextField,
  Button,
  MenuItem,
} from "@mui/material";

const PaymentPage = ({ bookingId, estimatedCost }) => {
  const [paymentMethod, setPaymentMethod] = useState("");
  const [message, setMessage] = useState("");

  // 🔑 Get user object and token from localStorage
  const storedUser = localStorage.getItem("user")
    ? JSON.parse(localStorage.getItem("user"))
    : null;
  const token = storedUser?.token;
  const authHeader = token ? { Authorization: `Bearer ${token}` } : {};

  const handlePayment = async () => {
    if (!paymentMethod) {
      setMessage("Please select a payment method.");
      return;
    }

    try {
      const response = await axios.post(
        `http://localhost:8080/api/payments/booking/${bookingId}`,
        {
          amount: estimatedCost,
          paymentMethod: paymentMethod,
        },
        { headers: authHeader } // ✅ attach token here
      );

      if (response.data.status === "PENDING" || response.data.status === "COMPLETED") {
        setMessage("Payment successful! Transaction ID: " + response.data.transactionId);
      } else {
        setMessage("Payment failed. Try again.");
      }
    } catch (err) {
      console.error(err);
      setMessage("Payment failed: " + (err.response?.data?.message || err.message));
    }
  };

  return (
    <Paper style={{ padding: "20px", maxWidth: 500, margin: "20px auto" }}>
      <Typography variant="h6" gutterBottom>
        Make Payment
      </Typography>
      <TextField
        label="Amount"
        value={estimatedCost}
        fullWidth
        margin="normal"
        InputProps={{
          readOnly: true,
        }}
      />
      <TextField
        select
        label="Payment Method"
        value={paymentMethod}
        onChange={(e) => setPaymentMethod(e.target.value)}
        fullWidth
        margin="normal"
        required
      >
        <MenuItem value="CREDIT_CARD">Credit Card</MenuItem>
        <MenuItem value="DEBIT_CARD">Debit Card</MenuItem>
        <MenuItem value="PAYPAL">PayPal</MenuItem>
        <MenuItem value="STRIPE">Stripe</MenuItem>
        <MenuItem value="APPLE_PAY">Apple Pay</MenuItem>
        <MenuItem value="GOOGLE_PAY">Google Pay</MenuItem>
        <MenuItem value="CASH">Cash</MenuItem>
      </TextField>
      <Button
        variant="contained"
        color="primary"
        fullWidth
        onClick={handlePayment}
        sx={{ mt: 2, backgroundColor: "#004030", borderColor: "#DCD0A8", color: "white" }}
      >
        Pay Now
      </Button>

      {message && (
        <Typography color="secondary" sx={{ mt: 2 }}>
          {message}
        </Typography>
      )}
    </Paper>
  );
};

export default PaymentPage;

