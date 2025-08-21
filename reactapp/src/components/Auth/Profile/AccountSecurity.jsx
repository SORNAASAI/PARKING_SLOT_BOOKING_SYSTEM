/*import React, { useState } from "react";
import axios from "axios";

const AccountSecurity = ({ userId }) => {
  const [passwords, setPasswords] = useState({
    oldPassword: "",
    newPassword: ""
  });

  const handleChangePassword = () => {
    axios.put(`/api/user/${userId}/password`, passwords)
      .then(() => {
        alert("Password changed successfully");
        setPasswords({ oldPassword: "", newPassword: "" });
      })
      .catch(err => console.error(err));
  };

  const handleDeactivate = () => {
    if (window.confirm("Are you sure you want to deactivate your account?")) {
      axios.put(`/api/user/${userId}/deactivate`)
        .then(() => {
          alert("Account deactivated");
          window.location.href = "/login";
        })
        .catch(err => console.error(err));
    }
  };

  return (
    <div className="card">
      <h3>Account Security</h3>
      <h4>Change Password</h4>
      <input
        type="password"
        placeholder="Current Password"
        value={passwords.oldPassword}
        onChange={(e) => setPasswords({ ...passwords, oldPassword: e.target.value })}
      />
      <input
        type="password"
        placeholder="New Password"
        value={passwords.newPassword}
        onChange={(e) => setPasswords({ ...passwords, newPassword: e.target.value })}
      />
      <button onClick={handleChangePassword}sx={{ mt: 2 ,backgroundColor: "#004030", borderColor: "#DCD0A8", color: "white"}}>Update Password</button>

      <h4>Deactivate Account</h4>
      <button style={{ background: "red", color: "white" }} sx={{ mt: 2 ,backgroundColor: "#004030", borderColor: "#DCD0A8", color: "white"}}onClick={handleDeactivate}>
        Deactivate Account
      </button>
    </div>
  );
};

export default AccountSecurity;*/
import React, { useState } from "react";
import axios from "axios";
import { Card, CardContent, Typography, TextField, Button, Box } from "@mui/material";

const AccountSecurity = ({ userId }) => {
  const [passwords, setPasswords] = useState({
    oldPassword: "",
    newPassword: "",
  });

  const handleChangePassword = () => {
    if (!passwords.oldPassword || !passwords.newPassword) {
      alert("Please fill both fields");
      return;
    }

    axios
      .put(`/api/user/${userId}/password`, passwords)
      .then(() => {
        alert("Password changed successfully");
        setPasswords({ oldPassword: "", newPassword: "" });
      })
      .catch((err) => console.error(err));
  };

  const handleDeactivate = () => {
    if (window.confirm("Are you sure you want to deactivate your account?")) {
      axios
        .put(`/api/user/${userId}/deactivate`)
        .then(() => {
          alert("Account deactivated");
          window.location.href = "/login";
        })
        .catch((err) => console.error(err));
    }
  };

  return (
    <Card sx={{ borderRadius: "16px", boxShadow: 4 }}>
      <Box
        sx={{
          background: "linear-gradient(135deg, #2E2E2E 0%, #004030 100%)",
          color: "white",
          p: 2,
          borderTopLeftRadius: "16px",
          borderTopRightRadius: "16px",
        }}
      >
        <Typography variant="h6" fontWeight="bold">
          Account Security
        </Typography>
      </Box>

      <CardContent>
        <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
          Change Password
        </Typography>
        <TextField
          type="password"
          label="Current Password"
          value={passwords.oldPassword}
          onChange={(e) =>
            setPasswords({ ...passwords, oldPassword: e.target.value })
          }
          fullWidth
          margin="normal"
        />
        <TextField
          type="password"
          label="New Password"
          value={passwords.newPassword}
          onChange={(e) =>
            setPasswords({ ...passwords, newPassword: e.target.value })
          }
          fullWidth
          margin="normal"
        />
        <Button
          variant="contained"
          sx={{
            mt: 2,
            backgroundColor: "#004030",
            "&:hover": { backgroundColor: "#1A614E" },
          }}
          onClick={handleChangePassword}
        >
          Update Password
        </Button>

        <Typography variant="subtitle1" fontWeight="bold" sx={{ mt: 4 }}>
          Deactivate Account
        </Typography>
        <Button
          variant="contained"
          color="error"
          sx={{ mt: 2 }}
          onClick={handleDeactivate}
        >
          Deactivate Account
        </Button>
      </CardContent>
    </Card>
  );
};

export default AccountSecurity;

