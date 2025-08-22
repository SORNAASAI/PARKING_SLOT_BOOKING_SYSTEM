
/* without import React, { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../../../context/AuthContext"; // adjust import path if needed

export default function ProfilePage() {
  const { user, logout } = useAuth(); // ✅ get logged-in user + logout fn
  const [profile, setProfile] = useState(null);
  const [form, setForm] = useState({ firstName: "", lastName: "", phone: "" });
  const [loading, setLoading] = useState(true);
  const [passwords, setPasswords] = useState({ oldPassword: "", newPassword: "" });

  // ✅ Fetch profile when user is available
  useEffect(() => {
    if (!user?.id) return;

    axios
      .get(`/api/user/${user.id}`)
      .then((res) => {
        setProfile(res.data);
        setForm({
          firstName: res.data.firstName || "",
          lastName: res.data.lastName || "",
          phone: res.data.phone || ""
        });
        setLoading(false);
      })
      .catch((err) => {
        console.error("❌ Error fetching profile:", err.response?.data || err.message);
        alert(err.response?.data?.message || "Failed to load profile");
      });
  }, [user]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handlePasswordChange = (e) =>
    setPasswords({ ...passwords, [e.target.name]: e.target.value });

  // ✅ Save profile
  const handleSaveProfile = async () => {
    if (!user?.id) return;
    try {
      await axios.put(`/api/user/${user.id}`, {
        firstName: form.firstName,
        lastName: form.lastName,
        phone: form.phone
      });
      alert("✅ Profile updated successfully!");
    } catch (err) {
      console.error("❌ Profile update failed:", err);
      alert("Failed to update profile");
    }
  };

  // ✅ Change password
  const handleChangePassword = async () => {
    if (!user?.id) return;
    try {
      await axios.put(`/api/user/${user.id}/password`, {
        oldPassword: passwords.oldPassword,
        newPassword: passwords.newPassword
      });
      alert("✅ Password changed successfully!");
      setPasswords({ oldPassword: "", newPassword: "" });
    } catch (err) {
      console.error("❌ Password change failed:", err);
      alert(err.response?.data?.message || "Failed to change password");
    }
  };

  // ✅ Deactivate account
  const handleDeactivate = async () => {
    if (!user?.id) return;
    if (window.confirm("Are you sure you want to deactivate your account?")) {
      try {
        await axios.put(`/api/user/${user.id}/deactivate`);
        alert("⚠️ Account deactivated. Logging out...");
        logout(); // clear user from context + storage
      } catch (err) {
        console.error("❌ Account deactivation failed:", err);
        alert("Failed to deactivate account");
      }
    }
  };

  if (loading) return <p className="text-center mt-5">Loading...</p>;

  return (
    <div className="container mt-5" style={{ maxWidth: "600px" }}>
     
      <div className="card mb-4 shadow-sm">
        <div className="card-body">
          <h3 className="card-title mb-4">My Profile</h3>

          <div className="mb-3">
            <label className="form-label">Username</label>
            <input className="form-control" value={profile.username} disabled />
          </div>

          <div className="mb-3">
            <label className="form-label">Email</label>
            <input className="form-control" value={profile.email} disabled />
          </div>

          <div className="mb-3">
            <label className="form-label">First Name</label>
            <input
              type="text"
              name="firstName"
              value={form.firstName}
              onChange={handleChange}
              className="form-control"
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Last Name</label>
            <input
              type="text"
              name="lastName"
              value={form.lastName}
              onChange={handleChange}
              className="form-control"
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Phone</label>
            <input
              type="text"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              className="form-control"
            />
          </div>

          <button className="btn btn-primary w-100" onClick={handleSaveProfile}>
            Save Changes
          </button>
        </div>
      </div>

      
      <div className="card mb-4 shadow-sm">
        <div className="card-body">
          <h3 className="card-title mb-4">Change Password</h3>

          <div className="mb-3">
            <label className="form-label">Old Password</label>
            <input
              type="password"
              name="oldPassword"
              value={passwords.oldPassword}
              onChange={handlePasswordChange}
              className="form-control"
            />
          </div>

          <div className="mb-3">
            <label className="form-label">New Password</label>
            <input
              type="password"
              name="newPassword"
              value={passwords.newPassword}
              onChange={handlePasswordChange}
              className="form-control"
            />
          </div>

          <button className="btn btn-warning w-100" onClick={handleChangePassword}>
            Update Password
          </button>
        </div>
      </div>

      
      <div className="card border-danger shadow-sm">
        <div className="card-body">
          <h3 className="card-title text-danger">Danger Zone</h3>
          <button className="btn btn-danger w-100" onClick={handleDeactivate}>
            Deactivate Account
          </button>
        </div>
      </div>
    </div>
  );
}*/
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../../../context/AuthContext"; // adjust path

export default function ProfilePage() {
  const { user, logout } = useAuth(); // ✅ get logged-in user + logout fn
  const [profile, setProfile] = useState(null);
  const [form, setForm] = useState({ firstName: "", lastName: "", phone: "" });
  const [loading, setLoading] = useState(true);
  const [passwords, setPasswords] = useState({ oldPassword: "", newPassword: "" });

  // 🔑 Prepare Authorization header
  const token = user?.token;
  const authHeader = token ? { Authorization: `Bearer ${token}` } : {};

  // ✅ Fetch profile when user is available
  useEffect(() => {
    if (!user?.id) return;

    console.log("Fetching profile with token:", token);

    axios
      .get(`/api/user/${user.id}`, { headers: authHeader })
      .then((res) => {
        console.log("Profile fetched:", res.data);
        setProfile(res.data);
        setForm({
          firstName: res.data.firstName || "",
          lastName: res.data.lastName || "",
          phone: res.data.phone || ""
        });
        setLoading(false);
      })
      .catch((err) => {
        console.error("❌ Error fetching profile:", err.response || err);
        alert(err.response?.data?.message || "Failed to load profile");
      });
  }, [user, token]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handlePasswordChange = (e) =>
    setPasswords({ ...passwords, [e.target.name]: e.target.value });

  // ✅ Save profile
  const handleSaveProfile = async () => {
    if (!user?.id) return;
    try {
      console.log("Updating profile with token:", token);
      const res = await axios.put(`/api/user/${user.id}`, {
        firstName: form.firstName,
        lastName: form.lastName,
        phone: form.phone
      }, { headers: authHeader });
      console.log("Profile updated:", res.data);
      alert("✅ Profile updated successfully!");
    } catch (err) {
      console.error("❌ Profile update failed:", err.response || err);
      alert("Failed to update profile");
    }
  };

  // ✅ Change password
  const handleChangePassword = async () => {
    if (!user?.id) return;
    try {
      console.log("Changing password with token:", token);
      const res = await axios.put(`/api/user/${user.id}/password`, {
        oldPassword: passwords.oldPassword,
        newPassword: passwords.newPassword
      }, { headers: authHeader });
      console.log("Password changed:", res.data);
      alert("✅ Password changed successfully!");
      setPasswords({ oldPassword: "", newPassword: "" });
    } catch (err) {
      console.error("❌ Password change failed:", err.response || err);
      alert(err.response?.data?.message || "Failed to change password");
    }
  };

  // ✅ Deactivate account
  const handleDeactivate = async () => {
    if (!user?.id) return;
    if (window.confirm("Are you sure you want to deactivate your account?")) {
      try {
        console.log("Deactivating account with token:", token);
        const res = await axios.put(`/api/user/${user.id}/deactivate`, {}, { headers: authHeader });
        console.log("Account deactivated:", res.data);
        alert("⚠️ Account deactivated. Logging out...");
        logout(); // clear user from context + storage
      } catch (err) {
        console.error("❌ Account deactivation failed:", err.response || err);
        alert("Failed to deactivate account");
      }
    }
  };

  if (loading) return <p className="text-center mt-5">Loading...</p>;

  return (
    <div className="container mt-5" style={{ maxWidth: "600px" }}>
      {/* Profile Info */}
      <div className="card mb-4 shadow-sm">
        <div className="card-body">
          <h3 className="card-title mb-4">My Profile</h3>

          <div className="mb-3">
            <label className="form-label">Username</label>
            <input className="form-control" value={profile.username} disabled />
          </div>

          <div className="mb-3">
            <label className="form-label">Email</label>
            <input className="form-control" value={profile.email} disabled />
          </div>

          <div className="mb-3">
            <label className="form-label">First Name</label>
            <input
              type="text"
              name="firstName"
              value={form.firstName}
              onChange={handleChange}
              className="form-control"
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Last Name</label>
            <input
              type="text"
              name="lastName"
              value={form.lastName}
              onChange={handleChange}
              className="form-control"
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Phone</label>
            <input
              type="text"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              className="form-control"
            />
          </div>

          <button className="btn btn-primary w-100" onClick={handleSaveProfile}>
            Save Changes
          </button>
        </div>
      </div>

      {/* Change Password */}
      <div className="card mb-4 shadow-sm">
        <div className="card-body">
          <h3 className="card-title mb-4">Change Password</h3>

          <div className="mb-3">
            <label className="form-label">Old Password</label>
            <input
              type="password"
              name="oldPassword"
              value={passwords.oldPassword}
              onChange={handlePasswordChange}
              className="form-control"
            />
          </div>

          <div className="mb-3">
            <label className="form-label">New Password</label>
            <input
              type="password"
              name="newPassword"
              value={passwords.newPassword}
              onChange={handlePasswordChange}
              className="form-control"
            />
          </div>

          <button className="btn btn-warning w-100" onClick={handleChangePassword}>
            Update Password
          </button>
        </div>
      </div>

      {/* Deactivate Account */}
      <div className="card border-danger shadow-sm">
        <div className="card-body">
          <h3 className="card-title text-danger">Danger Zone</h3>
          <button className="btn btn-danger w-100" onClick={handleDeactivate}>
            Deactivate Account
          </button>
        </div>
      </div>
    </div>
  );
}

