import React, { useState } from "react";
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

export default AccountSecurity;
