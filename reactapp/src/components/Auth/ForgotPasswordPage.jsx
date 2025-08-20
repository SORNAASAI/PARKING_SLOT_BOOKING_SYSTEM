import React, { useState } from "react";
import { Container, TextField, Button, Typography, Paper } from "@mui/material";
import axios from "axios";

const ForgotPasswordPage = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSendReset = () => {
    axios.post("http://localhost:8080/api/user/reset-password", { email })
      .then((res) => {
        setMessage(res.data); // show response from backend
      })
      .catch((err) => {
        setMessage(err.response?.data?.message || "Error resetting password");
      });
  };

  return (
    <Container maxWidth="sm">
      <Paper sx={{ padding: 4, marginTop: 8 }}>
        <Typography variant="h5" gutterBottom>Forgot Password</Typography>
        { !message ? (
          <>
            <TextField
              label="Email"
              fullWidth
              margin="normal"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <Button variant="contained" fullWidth sx={{ mt: 2 ,backgroundColor: "#004030", borderColor: "#DCD0A8", color: "white"}}onClick={handleSendReset}>
              Reset Password
            </Button>
          </>
        ) : (
          <Typography sx={{ mt: 2 }}>{message}</Typography>
        )}
      </Paper>
    </Container>
  );
};

export default ForgotPasswordPage;
