import React, { useState } from "react";
import axios from "axios";

const PersonalInfoForm = ({ user, setUser }) => {
  const [formData, setFormData] = useState({
    firstName: user.firstName,
    lastName: user.lastName,
    email: user.email,
    phone: user.phone || ""
  });

  const handleChange = e => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    axios.put(`/api/user/${user.userId}`, formData)
      .then(res => setUser(res.data))
      .catch(err => console.error(err));
  };

  return (
    <div className="card">
      <h3>Personal Information</h3>
      <input name="firstName" value={formData.firstName} onChange={handleChange} />
      <input name="lastName" value={formData.lastName} onChange={handleChange} />
      <input name="email" value={formData.email} onChange={handleChange} disabled />
      <input name="phone" value={formData.phone} onChange={handleChange} />
      <button onClick={handleSave}sx={{ mt: 2 ,backgroundColor: "#004030", borderColor: "#DCD0A8", color: "white"}}>Save</button>
    </div>
  );
};

export default PersonalInfoForm;
