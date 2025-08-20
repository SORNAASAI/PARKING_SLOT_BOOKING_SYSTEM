import React, { useEffect, useState } from "react";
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

export default Notificationsettings;
