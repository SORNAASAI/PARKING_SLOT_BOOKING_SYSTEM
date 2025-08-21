/*import React, { useState } from "react";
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

export default PersonalInfoForm;*/
import React, { useState } from "react";
import axios from "axios";

const PersonalInfoForm = ({ user, setUser }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({ ...user });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    axios
      .put(`/api/user/${user.userId}`, formData)
      .then((res) => {
        setUser(res.data);
        setIsEditing(false);
        alert("Profile updated successfully!");
      })
      .catch((err) => {
        console.error(err);
        alert("Failed to update profile");
      });
  };

  return (
    <div className="card shadow-sm p-4" style={{ maxWidth: "500px", margin: "20px auto" }}>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4 className="mb-0">{user.firstName} {user.lastName}</h4>
        <button
          className="btn btn-outline-primary btn-sm"
          onClick={() => setIsEditing(!isEditing)}
        >
          {isEditing ? "Cancel" : "Edit"}
        </button>
      </div>

      <div className="mb-3">
        <label className="form-label">Username</label>
        {isEditing ? (
          <input
            type="text"
            name="username"
            className="form-control"
            value={formData.username}
            onChange={handleChange}
          />
        ) : (
          <p className="form-control-plaintext">{user.username}</p>
        )}
      </div>

      <div className="mb-3">
        <label className="form-label">Email</label>
        <p className="form-control-plaintext">{user.email}</p> {/* Email is read-only */}
      </div>

      <div className="mb-3">
        <label className="form-label">Phone</label>
        {isEditing ? (
          <input
            type="text"
            name="phone"
            className="form-control"
            value={formData.phone || ""}
            onChange={handleChange}
          />
        ) : (
          <p className="form-control-plaintext">{user.phone}</p>
        )}
      </div>

      <div className="mb-3">
        <label className="form-label">Role</label>
        {isEditing ? (
          <select
            name="role"
            className="form-select"
            value={formData.role}
            onChange={handleChange}
          >
            <option value="ADMIN">Admin</option>
            <option value="USER">User</option>
            <option value="MANAGER">Manager</option>
          </select>
        ) : (
          <p className="form-control-plaintext">{user.role}</p>
        )}
      </div>

      {isEditing && (
        <button className="btn btn-success w-100" onClick={handleSave}>
          Save Changes
        </button>
      )}
    </div>
  );
};

export default PersonalInfoForm;

