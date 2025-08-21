/*import React, { useEffect, useState } from "react";
import axios from "axios";

const Notificationsettings = ({ userId }) => {
  const [settings, setSettings] = useState({
    email: true,
    sms: false,
    push: false
  });

  useEffect(() => {
    axios.get(`/api/users/${userId}/notifications`)
      .then(res => setSettings(res.data))
      .catch(err => console.error(err));
  }, [userId]);

  const handleToggle = (key) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSave = () => {
    axios.put(`/api/users/${userId}/notifications`, settings)
      .then(() => alert("Notification preferences saved"))
      .catch(err => console.error(err));
  };

  return (
    <div className="card">
      <h3>Notification Settings</h3>
      <label>
        <input
          type="checkbox"
          checked={settings.email}
          onChange={() => handleToggle("email")}
        /> Email Notifications
      </label>
      <label>
        <input
          type="checkbox"
          checked={settings.sms}
          onChange={() => handleToggle("sms")}
        /> SMS Notifications
      </label>
      <label>
        <input
          type="checkbox"
          checked={settings.push}
          onChange={() => handleToggle("push")}
        /> Push Notifications
      </label>
      <button onClick={handleSave}sx={{ mt: 2 ,backgroundColor: "#004030", borderColor: "#DCD0A8", color: "white"}}>Save Preferences</button>
    </div>
  );
};

export default Notificationsettings;*/
import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Card,
  CardContent,
  Typography,
  FormGroup,
  FormControlLabel,
  Checkbox,
  Button,
  Box,
} from "@mui/material";

const NotificationSettings = ({ userId }) => {
  const [settings, setSettings] = useState({
    email: true,
    sms: false,
    push: false,
  });

  useEffect(() => {
    axios
      .get(`/api/users/${userId}/notifications`)
      .then((res) => setSettings(res.data))
      .catch((err) => console.error(err));
  }, [userId]);

  const handleToggle = (key) => {
    setSettings((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSave = () => {
    axios
      .put(`/api/users/${userId}/notifications`, settings)
      .then(() => alert("Notification preferences saved"))
      .catch((err) => console.error(err));
  };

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
          background: "linear-gradient(135deg, #4A9782 0%, #1A4D2E 100%)",
          color: "white",
          p: 2,
          borderTopLeftRadius: "16px",
          borderTopRightRadius: "16px",
        }}
      >
        <Typography variant="h6" fontWeight="bold">
          Notification Settings
        </Typography>
      </Box>

      <CardContent>
        <FormGroup>
          <FormControlLabel
            control={
              <Checkbox
                checked={settings.email}
                onChange={() => handleToggle("email")}
              />
            }
            label="Email Notifications"
          />
          <FormControlLabel
            control={
              <Checkbox
                checked={settings.sms}
                onChange={() => handleToggle("sms")}
              />
            }
            label="SMS Notifications"
          />
          <FormControlLabel
            control={
              <Checkbox
                checked={settings.push}
                onChange={() => handleToggle("push")}
              />
            }
            label="Push Notifications"
          />
        </FormGroup>
        <Button
          variant="contained"
          sx={{
            mt: 2,
            backgroundColor: "#004030",
            "&:hover": { backgroundColor: "#1A614E" },
          }}
          onClick={handleSave}
        >
          Save Preferences
        </Button>
      </CardContent>
    </Card>
  );
};

export default NotificationSettings;

