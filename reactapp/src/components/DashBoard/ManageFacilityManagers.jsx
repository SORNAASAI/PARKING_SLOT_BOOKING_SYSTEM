import React, { useEffect, useState } from "react";
import axios from "axios";

const ManageFacilityManagers = () => {
  const [managers, setManagers] = useState([]);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    username: "",
    active: true,
  });
  const [editingId, setEditingId] = useState(null);

  const API_URL = "http://localhost:8080/api/facility-managers"; // ✅ matches controller

  // Fetch all facility managers
  const fetchManagers = async () => {
    try {
      const res = await axios.get(API_URL);
      setManagers(res.data);
    } catch (err) {
      console.error("Error fetching managers", err);
    }
  };

  useEffect(() => {
    fetchManagers();
  }, []);

  // Handle form input
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle submit (create or update)
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await axios.put(`${API_URL}/${editingId}`, formData);
      } else {
        await axios.post(API_URL, formData);
      }
      fetchManagers();
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        username: "",
        active: true,
      });
      setEditingId(null);
    } catch (err) {
      console.error("Error saving manager", err);
    }
  };

  // Edit manager
  const handleEdit = (manager) => {
    setFormData({
      id: manager.id,   
      firstName: manager.firstName || "",
      lastName: manager.lastName || "",
      email: manager.email || "",
      phone: manager.phone || "",
      username: manager.username || "",
      active: manager.active ?? true,
    });
    setEditingId(manager.id);
  };

  // Delete manager
  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      fetchManagers();
    } catch (err) {
      console.error("Error deleting manager", err);
    }
  };

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Manage Facility Managers</h2>

      {/* Form */}
      <form onSubmit={handleSubmit} className="mb-6 space-y-3">
        <input
          type="text"
          name="firstName"
          placeholder="First Name"
          value={formData.firstName}
          onChange={handleChange}
          className="border p-2 w-full"
          required
        />
        <input
          type="text"
          name="lastName"
          placeholder="Last Name"
          value={formData.lastName}
          onChange={handleChange}
          className="border p-2 w-full"
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          className="border p-2 w-full"
          required
        />
        <input
          type="text"
          name="phone"
          placeholder="Phone"
          value={formData.phone}
          onChange={handleChange}
          className="border p-2 w-full"
        />
        <input
          type="text"
          name="username"
          placeholder="Username"
          value={formData.username}
          onChange={handleChange}
          className="border p-2 w-full"
          required
        />

        <button
          type="submit"
         
          sx={{ mt: 2 ,backgroundColor: "#004030", borderColor: "#DCD0A8", color: "white"}}
        >
          {editingId ? "Update Manager" : "Add Manager"}
        </button>
      </form>

      {/* Table */}
      <table className="w-full border">
        <thead>
          <tr className="bg-gray-100">
            <th className="p-2 border">Name</th>
            <th className="p-2 border">Email</th>
            <th className="p-2 border">Phone</th>
            <th className="p-2 border">Username</th>
            <th className="p-2 border">Active</th>
            <th className="p-2 border">Actions</th>
          </tr>
        </thead>
        <tbody>
          {managers.map((m) => (
            <tr key={m.id}>
              <td className="p-2 border">{m.firstName} {m.lastName}</td>
              <td className="p-2 border">{m.email}</td>
              <td className="p-2 border">{m.phone}</td>
              <td className="p-2 border">{m.username}</td>
              <td className="p-2 border">{m.active ? "Yes" : "No"}</td>
              <td className="p-2 border space-x-2">
                <button
                type="button"
                  onClick={() => handleEdit(m)}
                  
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(m.id)}
                  type="button"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ManageFacilityManagers;
