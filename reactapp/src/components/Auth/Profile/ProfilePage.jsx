/*import React, { useEffect, useState } from "react";
import PersonalInfoForm from "./PersonalInfoForm";
import VehicleList from "./VehicleList";
import NotificationSettings from "./Notificationsettings";
import BookingHistory from "./BookingHistory";
import AccountSecurity from "./AccountSecurity";
import axios from "axios";
import { useAuth } from "../../../context/AuthContext";

const ProfilePage = () => {
  const { user } = useAuth(); // ✅ get logged in user from context
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    if (!user?.id) return; // stop if no user yet

    const token = localStorage.getItem("token");

    axios
      .get(`http://localhost:8080/api/user/${user.id}`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      .then((res) => setProfile(res.data))
      .catch((err) => console.error(err));
  }, [user]);

  if (!profile) return <p>Loading...</p>;

  return (
    <div className="profile-container">
      <h2>My Profile</h2>
      <PersonalInfoForm user={profile} setUser={setProfile} />
      <VehicleList userId={profile.id} />
      <NotificationSettings userId={profile.id} />
      <BookingHistory userId={profile.id} />
      <AccountSecurity userId={profile.id} />
    </div>
  );
};

export default ProfilePage;*/
import React, { useEffect, useState } from "react";
import PersonalInfoForm from "./PersonalInfoForm";
import VehicleList from "./VehicleList";
import NotificationSettings from "./Notificationsettings";
import BookingHistory from "./BookingHistory";
import AccountSecurity from "./AccountSecurity";
import axios from "axios";
import { useAuth } from "../../../context/AuthContext";
import {
  Container,
  Grid,
  Card,
  CardContent,
  Typography,
  Avatar,
  CircularProgress,
  Box,
} from "@mui/material";

const ProfilePage = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);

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

  if (!profile) {
    return (
      <Container sx={{ textAlign: "center", mt: 10 }}>
        <CircularProgress />
        <Typography variant="h6" sx={{ mt: 2 }}>
          Loading profile...
        </Typography>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 5 }}>
      {/* Profile Header */}
      <Card
        sx={{
          display: "flex",
          alignItems: "center",
          p: 3,
          mb: 5,
          borderRadius: "20px",
          boxShadow: 4,
          background: "linear-gradient(135deg, #4A9782 0%, #1A4D2E 100%)",
          color: "#fff",
        }}
      >
        <Avatar
          sx={{
            width: 80,
            height: 80,
            fontSize: "2rem",
            bgcolor: "#f0e5b6",
            color: "#004030",
            mr: 3,
          }}
        >
          {profile.firstName?.charAt(0)}
        </Avatar>
        <Box>
          <Typography variant="h5" fontWeight="bold">
            {profile.firstName} {profile.lastName}
          </Typography>
          <Typography variant="body1">{profile.email}</Typography>
          <Typography variant="body2" sx={{ opacity: 0.8 }}>
            {profile.username}
          </Typography>
        </Box>
      </Card>

       
      <Grid container spacing={4}>
  {/* Personal Info */}
  <Grid item xs={12} md={6}>
    <Card
      sx={{
        borderRadius: "20px",
        boxShadow: "0 6px 16px rgba(0,0,0,0.15)",
        transition: "all 0.3s ease",
        "&:hover": { transform: "translateY(-6px)", boxShadow: "0 12px 20px rgba(0,0,0,0.25)" },
        height: "100%",
      }}
    >
      <Box
        sx={{
          background: "linear-gradient(135deg, #004030 0%, #4A9782 100%)",
          color: "white",
          p: 2,
          borderTopLeftRadius: "20px",
          borderTopRightRadius: "20px",
          display: "flex",
          alignItems: "center",
          gap: 1,
        }}
      >
        <i className="fas fa-user" /> {/* or use @mui/icons-material */}
        <Typography variant="h6" fontWeight="bold">
          Personal Information
        </Typography>
      </Box>
      <CardContent sx={{ p: 3 }}>
        <PersonalInfoForm user={profile} setUser={setProfile} />
      </CardContent>
    </Card>
  </Grid>

  {/* My Vehicles */}
  <Grid item xs={12} md={6}>
    <Card
      sx={{
        borderRadius: "20px",
        boxShadow: "0 6px 16px rgba(0,0,0,0.15)",
        transition: "all 0.3s ease",
        "&:hover": { transform: "translateY(-6px)", boxShadow: "0 12px 20px rgba(0,0,0,0.25)" },
        height: "100%",
      }}
    >
      <Box
        sx={{
          background: "linear-gradient(135deg, #004030 0%, #1A614E 100%)",
          color: "white",
          p: 2,
          borderTopLeftRadius: "20px",
          borderTopRightRadius: "20px",
          display: "flex",
          alignItems: "center",
          gap: 1,
        }}
      >
        <i className="fas fa-car" />
        <Typography variant="h6" fontWeight="bold">
          My Vehicles
        </Typography>
      </Box>
      <CardContent sx={{ p: 3 }}>
        <VehicleList userId={profile.id} />
      </CardContent>
    </Card>
  </Grid>

  {/* Notifications */}
  <Grid item xs={12} md={6}>
    <Card
      sx={{
        borderRadius: "20px",
        boxShadow: "0 6px 16px rgba(0,0,0,0.15)",
        transition: "all 0.3s ease",
        "&:hover": { transform: "translateY(-6px)", boxShadow: "0 12px 20px rgba(0,0,0,0.25)" },
        height: "100%",
      }}
    >
      <Box
        sx={{
          background: "linear-gradient(135deg, #4A9782 0%, #1A4D2E 100%)",
          color: "white",
          p: 2,
          borderTopLeftRadius: "20px",
          borderTopRightRadius: "20px",
          display: "flex",
          alignItems: "center",
          gap: 1,
        }}
      >
        <i className="fas fa-bell" />
        <Typography variant="h6" fontWeight="bold">
          Notifications
        </Typography>
      </Box>
      <CardContent sx={{ p: 3 }}>
        <NotificationSettings userId={profile.id} />
      </CardContent>
    </Card>
  </Grid>

  {/* Booking History */}
  <Grid item xs={12} md={6}>
    <Card
      sx={{
        borderRadius: "20px",
        boxShadow: "0 6px 16px rgba(0,0,0,0.15)",
        transition: "all 0.3s ease",
        "&:hover": { transform: "translateY(-6px)", boxShadow: "0 12px 20px rgba(0,0,0,0.25)" },
        height: "100%",
      }}
    >
      <Box
        sx={{
          background: "linear-gradient(135deg, #004030 0%, #6A7F4E 100%)",
          color: "white",
          p: 2,
          borderTopLeftRadius: "20px",
          borderTopRightRadius: "20px",
          display: "flex",
          alignItems: "center",
          gap: 1,
        }}
      >
        <i className="fas fa-history" />
        <Typography variant="h6" fontWeight="bold">
          Booking History
        </Typography>
      </Box>
      <CardContent sx={{ p: 3 }}>
        <BookingHistory userId={profile.id} />
      </CardContent>
    </Card>
  </Grid>

  {/* Account Security */}
  <Grid item xs={12}>
    <Card
      sx={{
        borderRadius: "20px",
        boxShadow: "0 6px 16px rgba(0,0,0,0.15)",
        transition: "all 0.3s ease",
        "&:hover": { transform: "translateY(-6px)", boxShadow: "0 12px 20px rgba(0,0,0,0.25)" },
      }}
    >
      <Box
        sx={{
          background: "linear-gradient(135deg, #2E2E2E 0%, #004030 100%)",
          color: "white",
          p: 2,
          borderTopLeftRadius: "20px",
          borderTopRightRadius: "20px",
          display: "flex",
          alignItems: "center",
          gap: 1,
        }}
      >
        <i className="fas fa-lock" />
        <Typography variant="h6" fontWeight="bold">
          Account Security
        </Typography>
      </Box>
      <CardContent sx={{ p: 3 }}>
        <AccountSecurity userId={profile.id} />
      </CardContent>
    </Card>
  </Grid>
</Grid>

    </Container>
  );
};

export default ProfilePage;
