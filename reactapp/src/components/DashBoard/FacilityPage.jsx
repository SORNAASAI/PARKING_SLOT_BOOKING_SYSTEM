/*import React, { useEffect, useState } from "react";
import axios from "axios";

const FacilityPage = () => {
  const [facilities, setFacilities] = useState([]);
  const [editingFacility, setEditingFacility] = useState(null);
  const [formData, setFormData] = useState({
    facilityName: "",
    location: "",
    description: "",
  });

  // Load all facilities
  const loadFacilities = async () => {
    try {
      const res = await axios.get("/api/facilities");
      setFacilities(res.data);
    } catch (err) {
      console.error("Error fetching facilities:", err);
    }
  };

  useEffect(() => {
    loadFacilities();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingFacility) {
        await axios.put(`/api/facilities/${editingFacility.facilityId}`, formData);
      } else {
        await axios.post("/api/facilities", formData);
      }
      setEditingFacility(null);
      setFormData({ facilityName: "", location: "", description: "" });
      loadFacilities();
    } catch (err) {
      console.error("Error saving facility:", err);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this facility?")) {
      try {
        await axios.delete(`/api/facilities/${id}`);
        loadFacilities();
      } catch (err) {
        console.error("Error deleting facility:", err);
      }
    }
  };

  const handleEdit = (facility) => {
    setEditingFacility(facility);
    setFormData({
      facilityName: facility.facilityName,
      location: facility.location,
      description: facility.description,
    });
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-bold mb-4">Facilities</h1>

      
      <table className="w-full border mb-6 bg-white rounded shadow">
        <thead className="bg-gray-200">
          <tr>
            <th className="p-2 border">Name</th>
            <th className="p-2 border">Location</th>
            <th className="p-2 border">Description</th>
            <th className="p-2 border">Actions</th>
          </tr>
        </thead>
        <tbody>
          {facilities.map((facility) => (
            <tr key={facility.facilityId}>
              <td className="p-2 border">{facility.facilityName}</td>
              <td className="p-2 border">{facility.location}</td>
              <td className="p-2 border">{facility.description}</td>
              <td className="p-2 border">
                <button
                variant="contained"
                  
                  onClick={() => handleEdit(facility)}
                >
                  Edit
                </button>
                <button
                 
                  sx={{ mt: 2 ,backgroundColor: "#004030",  color: "white"}}
                  onClick={() => handleDelete(facility.facilityId)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      
      <form
        onSubmit={handleSubmit}
        className="p-4 bg-white rounded shadow max-w-md"
      >
        <h2 className="text-xl font-bold mb-4">
          {editingFacility ? "Edit Facility" : "Add Facility"}
        </h2>
        <input
          type="text"
          name="facilityName"
          placeholder="Facility Name"
          value={formData.facilityName}
          onChange={handleChange}
          className="w-full p-2 border mb-2 rounded"
          required
        />
        <input
          type="text"
          name="location"
          placeholder="Location"
          value={formData.location}
          onChange={handleChange}
          className="w-full p-2 border mb-2 rounded"
          required
        />
        <textarea
          name="description"
          placeholder="Description"
          value={formData.description}
          onChange={handleChange}
          className="w-full p-2 border mb-2 rounded"
        />
        <button
          type="submit"
          
        >
          {editingFacility ? "Update" : "Save"}
        </button>
      </form>
    </div>
  );
};

export default FacilityPage;*/
import React, { useEffect, useState } from "react";
import axios from "axios";

const FacilityPage = () => {
  const [facilities, setFacilities] = useState([]);
  const [editingFacility, setEditingFacility] = useState(null);
  const [formData, setFormData] = useState({
    facilityName: "",
    location: "",
    description: "",
  });

  // 🔑 Get token from stored user
  const storedUser = localStorage.getItem("user")
    ? JSON.parse(localStorage.getItem("user"))
    : null;

  const token = storedUser?.token;
  const authHeader = token ? { Authorization: `Bearer ${token}` } : {};

  // Load all facilities
  const loadFacilities = async () => {
    try {
      console.log("Fetching facilities with token:", token);
      const res = await axios.get("/api/facilities", { headers: authHeader });
      console.log("Facilities fetched:", res.data);
      setFacilities(res.data);
    } catch (err) {
      console.error("Error fetching facilities:", err.response || err);
    }
  };

  useEffect(() => {
    loadFacilities();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingFacility) {
        console.log("Updating facility with token:", token);
        const res = await axios.put(
          `/api/facilities/${editingFacility.facilityId}`,
          formData,
          { headers: authHeader }
        );
        console.log("Facility updated:", res.data);
      } else {
        console.log("Creating facility with token:", token);
        const res = await axios.post("/api/facilities", formData, { headers: authHeader });
        console.log("Facility created:", res.data);
      }
      setEditingFacility(null);
      setFormData({ facilityName: "", location: "", description: "" });
      loadFacilities();
    } catch (err) {
      console.error("Error saving facility:", err.response || err);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this facility?")) {
      try {
        console.log("Deleting facility with token:", token);
        const res = await axios.delete(`/api/facilities/${id}`, { headers: authHeader });
        console.log("Facility deleted:", res.data);
        loadFacilities();
      } catch (err) {
        console.error("Error deleting facility:", err.response || err);
      }
    }
  };

  const handleEdit = (facility) => {
    setEditingFacility(facility);
    setFormData({
      facilityName: facility.facilityName,
      location: facility.location,
      description: facility.description,
    });
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-bold mb-4">Facilities</h1>

      {/* Facility List */}
      <table className="w-full border mb-6 bg-white rounded shadow">
        <thead className="bg-gray-200">
          <tr>
            <th className="p-2 border">Name</th>
            <th className="p-2 border">Location</th>
            <th className="p-2 border">Description</th>
            <th className="p-2 border">Actions</th>
          </tr>
        </thead>
        <tbody>
          {facilities.map((facility) => (
            <tr key={facility.facilityId}>
              <td className="p-2 border">{facility.facilityName}</td>
              <td className="p-2 border">{facility.location}</td>
              <td className="p-2 border">{facility.description}</td>
              <td className="p-2 border">
                <button
                  onClick={() => handleEdit(facility)}
                  className="mr-2 bg-blue-600 text-white p-1 rounded"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(facility.facilityId)}
                  className="bg-red-600 text-white p-1 rounded"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Facility Form */}
      <form
        onSubmit={handleSubmit}
        className="p-4 bg-white rounded shadow max-w-md"
      >
        <h2 className="text-xl font-bold mb-4">
          {editingFacility ? "Edit Facility" : "Add Facility"}
        </h2>
        <input
          type="text"
          name="facilityName"
          placeholder="Facility Name"
          value={formData.facilityName}
          onChange={handleChange}
          className="w-full p-2 border mb-2 rounded"
          required
        />
        <input
          type="text"
          name="location"
          placeholder="Location"
          value={formData.location}
          onChange={handleChange}
          className="w-full p-2 border mb-2 rounded"
          required
        />
        <textarea
          name="description"
          placeholder="Description"
          value={formData.description}
          onChange={handleChange}
          className="w-full p-2 border mb-2 rounded"
        />
        <button
          type="submit"
          className="bg-green-700 text-white p-2 rounded"
        >
          {editingFacility ? "Update" : "Save"}
        </button>
      </form>
    </div>
  );
};

export default FacilityPage;
