// ProfileDashboard.jsx
/*import React, { useEffect, useState } from "react";
import {
  Box,
  CssBaseline,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  AppBar,
  Toolbar,
  IconButton,
  Typography,
  Avatar,
  Divider,
} from "@mui/material";
import {
  Menu as MenuIcon,
  Person as PersonIcon,
  DirectionsCar as CarIcon,
  Notifications as BellIcon,
  History as HistoryIcon,
  Lock as LockIcon,
} from "@mui/icons-material";
import axios from "axios";
import { useAuth } from "../../../context/AuthContext";
import PersonalInfoForm from "./PersonalInfoForm";
import VehicleList from "./VehicleList";
import NotificationSettings from "./Notificationsettings";
import BookingHistory from "./BookingHistory";
import AccountSecurity from "./AccountSecurity";

const drawerWidth = 250;

const ProfilePage = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [selectedSection, setSelectedSection] = useState("personal");

  useEffect(() => {
    if (!user?.id) return;
    const token = localStorage.getItem("token");

    axios
      .get(`http://localhost:8080/api/user/${user.id}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setProfile(res.data))
      .catch((err) => console.error(err));
  }, [user]);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const drawer = (
    <Box sx={{ height: "100%", background: "#004030", color: "white" }}>
      <Box
        sx={{
          p: 3,
          display: "flex",
          alignItems: "center",
          flexDirection: "column",
          borderBottom: "1px solid rgba(255,255,255,0.2)",
        }}
      >
        <Avatar sx={{ width: 80, height: 80, bgcolor: "#f0e5b6", color: "#004030" }}>
          {profile?.firstName?.charAt(0)}
        </Avatar>
        <Typography variant="h6" mt={2}>
          {profile?.firstName} {profile?.lastName}
        </Typography>
        <Typography variant="body2" sx={{ opacity: 0.7 }}>
          {profile?.email}
        </Typography>
      </Box>
      <Divider />
      <List>
        <ListItem button onClick={() => setSelectedSection("personal")}>
          <ListItemIcon sx={{ color: "white" }}>
            <PersonIcon />
          </ListItemIcon>
          <ListItemText primary="Personal Info" />
        </ListItem>
        <ListItem button onClick={() => setSelectedSection("vehicles")}>
          <ListItemIcon sx={{ color: "white" }}>
            <CarIcon />
          </ListItemIcon>
          <ListItemText primary="My Vehicles" />
        </ListItem>
        <ListItem button onClick={() => setSelectedSection("notifications")}>
          <ListItemIcon sx={{ color: "white" }}>
            <BellIcon />
          </ListItemIcon>
          <ListItemText primary="Notifications" />
        </ListItem>
        <ListItem button onClick={() => setSelectedSection("history")}>
          <ListItemIcon sx={{ color: "white" }}>
            <HistoryIcon />
          </ListItemIcon>
          <ListItemText primary="Booking History" />
        </ListItem>
        <ListItem button onClick={() => setSelectedSection("security")}>
          <ListItemIcon sx={{ color: "white" }}>
            <LockIcon />
          </ListItemIcon>
          <ListItemText primary="Account Security" />
        </ListItem>
      </List>
    </Box>
  );

  const renderContent = () => {
    switch (selectedSection) {
      case "personal":
        return <PersonalInfoForm user={profile} setUser={setProfile} />;
      case "vehicles":
        return <VehicleList userId={profile?.id} />;
      case "notifications":
        return <NotificationSettings userId={profile?.id} />;
      case "history":
        return <BookingHistory userId={profile?.id} />;
      case "security":
        return <AccountSecurity userId={profile?.id} />;
      default:
        return <Typography>Select a section</Typography>;
    }
  };

  return (
    <Box sx={{ display: "flex" }}>
      <CssBaseline />
      <AppBar
        position="fixed"
        sx={{ zIndex: 1201, background: "#004030" }}
      >
        <Toolbar>
          <IconButton
            color="inherit"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ mr: 2, display: { sm: "none" } }}
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" noWrap>
            Profile Dashboard
          </Typography>
        </Toolbar>
      </AppBar>

      
      <Box component="nav" sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}>
      
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{ keepMounted: true }}
          sx={{
            display: { xs: "block", sm: "none" },
            "& .MuiDrawer-paper": { width: drawerWidth },
          }}
        >
          {drawer}
        </Drawer>
        
        <Drawer
          variant="permanent"
          sx={{
            display: { xs: "none", sm: "block" },
            "& .MuiDrawer-paper": { width: drawerWidth },
          }}
          open
        >
          {drawer}
        </Drawer>
      </Box>

     
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          mt: 8,
        }}
      >
        {renderContent()}
      </Box>
    </Box>
  );
};

export default ProfilePage;

*/
/*import React, { useEffect, useState } from "react";
import axios from "axios";
import PersonalInfoForm from "./PersonalInfoForm";
import VehicleList from "./VehicleList";
import NotificationSettings from "./Notificationsettings";
import BookingHistory from "./BookingHistory";
import AccountSecurity from "./AccountSecurity";

const ProfilePage = () => {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    axios
      .get("http://localhost:8080/api/users/1") // 👈 replace 1 with logged-in userId
      .then((res) => setProfile(res.data))
      .catch((err) => console.error("Error fetching profile", err));
  }, []);

  if (!profile) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <div className="spinner-border text-success" role="status">
          <span className="visually-hidden">Loading profile...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <h2 className="mb-4 text-center">My Profile</h2>

  
      <div className="mb-4">
        <PersonalInfoForm user={profile} setUser={setProfile} />
      </div>

      
      <div className="mb-4">
        <VehicleList userId={profile.id} />
      </div>
      <div className="mb-4">
        <NotificationSettings userId={profile.id} />
      </div>
      <div className="mb-4">
        <BookingHistory userId={profile.id} />
      </div>
      <div className="mb-4">
        <AccountSecurity userId={profile.id} />
      </div>
    </div>
  );
};

export default ProfilePage;*/
import React, { useEffect, useState } from "react";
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
