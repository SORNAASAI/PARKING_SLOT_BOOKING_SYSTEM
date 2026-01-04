/*import React from "react";
import DashboardLayout from "../common/DashboardLayout";
import { Grid, Card, CardContent, Typography } from "@mui/material";
import { useNavigate, Outlet } from "react-router-dom";

const UserDashboard = () => {
  const navigate = useNavigate();

  const links = [
    { path: "/user/book-slot", label: "Book Slot" },
    { path: "/user/my-bookings", label: "My Bookings" },
    { path: "/user/profile", label: "Profile" },
    { path: "/user/vehicles", label: "My Vehicles" },
    { path: "/user/notifications", label: "Notifications" },
  ];

  const cards = [
    { label: "Book Parking Slot", path: "/user/book-slot" },
    { label: "My Bookings", path: "/user/my-bookings" },
    { label: "My Vehicles", path: "/user/vehicles" },
    { label: "Notifications", path: "/user/notifications" },
    { label: "Profile Settings", path: "/user/profile" },
  ];

  const handleNavigation = (path) => {
    navigate(path);
  };

  return (
    <DashboardLayout links={links}>
      <Typography variant="h4" sx={{ mb: 3 }}>
        Welcome 👋
      </Typography>
      <Typography variant="subtitle1" sx={{ mb: 4 }}>
        Use the cards below or the sidebar to navigate quickly.
      </Typography>

      <Grid container spacing={3}>
        {cards.map((card) => (
          <Grid item xs={12} sm={6} md={4} key={card.label}>
            <Card
              sx={{ cursor: "pointer", ":hover": { boxShadow: 6 } }}
              onClick={() => handleNavigation(card.path)}
            >
              <CardContent>
                <Typography variant="h6" align="center">
                  {card.label}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      
      <Outlet />
    </DashboardLayout>
  );
};

export default UserDashboard;
*/
// src/components/Dashboard/UserDashboard.jsx
/*cssimport React from "react";
import DashboardLayout from "../common/DashboardLayout";
import { Grid, Card, CardContent, Typography } from "@mui/material";
import { useNavigate, Outlet } from "react-router-dom";
import PaymentPage from "../payment/PaymentPage";
import PaymentStatus from "../payment/PaymentStatus";
const UserDashboard = () => {
  const navigate = useNavigate();

  const links = [
    { path: "/user/book-slot", label: "Book Slot" },
    { path: "/user/my-bookings", label: "My Bookings" },
    { path: "/user/profile", label: "Profile" },
    { path: "/user/vehicles", label: "My Vehicles" },
    { path: "/user/notifications", label: "Notifications" },
    { path: "/user/payment", label: "Payments" },
  ];

  const cards = [
    { label: "Book Parking Slot", path: "/user/book-slot" },
    { label: "My Bookings", path: "/user/my-bookings" },
    { label: "My Vehicles", path: "/user/vehicles" },
    { label: "Notifications", path: "/user/notifications" },
     { label: "Payments", path: "/user/payment" },
    { label: "Profile Settings", path: "/user/profile" },
  ];

  return (
    <DashboardLayout links={links}>
      <Typography variant="h4" sx={{ mb: 3 }}>
        Welcome 👋
      </Typography>
      <Typography variant="subtitle1" sx={{ mb: 4 }}>
        Use the cards below or the sidebar to navigate quickly.
      </Typography>
      <Grid container spacing={3}>
        {cards.map((card) => (
          <Grid item xs={12} sm={6} md={4} key={card.label}>
            <Card
              sx={{ cursor: "pointer", ":hover": { boxShadow: 6 } }}
              onClick={() => navigate(card.path)}
            >
              <CardContent>
                <Typography variant="h6" align="center">
                  {card.label}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

     
      
      <Outlet />
    </DashboardLayout>
  );
};

export default UserDashboard;*/
/*import React from "react";
import DashboardLayout from "../common/DashboardLayout";
import {
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
} from "@mui/material";
import { useNavigate, Outlet } from "react-router-dom";

// Icons
import DirectionsCarIcon from "@mui/icons-material/DirectionsCar";
import BookOnlineIcon from "@mui/icons-material/BookOnline";
import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";
import NotificationsActiveIcon from "@mui/icons-material/NotificationsActive";
import PaymentIcon from "@mui/icons-material/Payment";
import ManageAccountsIcon from "@mui/icons-material/ManageAccounts";

const UserDashboard = () => {
  const navigate = useNavigate();

  const links = [
    { path: "/user/book-slot", label: "Book Slot" },
    { path: "/user/my-bookings", label: "My Bookings" },
    { path: "/user/profile", label: "Profile" },
    { path: "/user/vehicles", label: "My Vehicles" },
    { path: "/user/notifications", label: "Notifications" },
    { path: "/user/payment", label: "Payments" },
  ];

  const cards = [
    { label: "Book Parking Slot", path: "/user/book-slot", icon: <BookOnlineIcon fontSize="large" />, color: "#4A9782" },
    { label: "My Bookings", path: "/user/my-bookings", icon: <ReceiptLongIcon fontSize="large" />, color: "#6C63FF" },
    { label: "My Vehicles", path: "/user/vehicles", icon: <DirectionsCarIcon fontSize="large" />, color: "#FF6B6B" },
    { label: "Notifications", path: "/user/notifications", icon: <NotificationsActiveIcon fontSize="large" />, color: "#FFA41B" },
    { label: "Payments", path: "/user/payment", icon: <PaymentIcon fontSize="large" />, color: "#17A2B8" },
    { label: "Profile Settings", path: "/user/profile", icon: <ManageAccountsIcon fontSize="large" />, color: "#DCD0A8" },
  ];

  return (
    <DashboardLayout links={links}>
     
      <Box sx={{ mb: 5, textAlign: "center" }}>
        <Typography variant="h4" sx={{ fontWeight: "bold", mb: 1, color: "#004030" }}>
          Welcome to Your Dashboard 👋
        </Typography>
        <Typography variant="subtitle1" sx={{ color: "text.secondary", maxWidth: "700px", mx: "auto" }}>
          Manage your parking effortlessly — book slots, track your bookings, manage vehicles, 
          stay updated with notifications, and make secure payments all in one place.
        </Typography>
      </Box>

     


      
      <Grid container spacing={3}>
        {cards.map((card) => (
          <Grid item xs={12} sm={6} md={4} key={card.label}>
            <Card
              sx={{
                cursor: "pointer",
                textAlign: "center",
                py: 4,
                borderRadius: "16px",
                color: "#fff",
                background: card.color,
                boxShadow: "0 6px 12px rgba(0,0,0,0.15)",
                transition: "all 0.3s ease",
                "&:hover": {
                  transform: "translateY(-6px)",
                  boxShadow: "0 12px 24px rgba(0,0,0,0.25)",
                },
              }}
              onClick={() => navigate(card.path)}
            >
              <CardContent>
                <Box sx={{ fontSize: 50, mb: 2 }}>{card.icon}</Box>
                <Typography variant="h6" sx={{ fontWeight: "600" }}>
                  {card.label}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      
      
    </DashboardLayout>
  );
};

export default UserDashboard;
*/
import React from "react";
import DashboardLayout from "../common/DashboardLayout";
import {
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

// Icons
import DirectionsCarIcon from "@mui/icons-material/DirectionsCar";
import BookOnlineIcon from "@mui/icons-material/BookOnline";
import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";
import NotificationsActiveIcon from "@mui/icons-material/NotificationsActive";
import PaymentIcon from "@mui/icons-material/Payment";
import ManageAccountsIcon from "@mui/icons-material/ManageAccounts";

const UserDashboard = () => {
  const navigate = useNavigate();

  const links = [
    { path: "/user/book-slot", label: "Book Slot" },
    { path: "/user/my-bookings", label: "My Bookings" },
    { path: "/user/profile", label: "Profile" },
    { path: "/user/vehicles", label: "My Vehicles" },
    {path:"/user/vehiclesform",label:"Vehicle Form"},
    { path: "/user/notifications", label: "Notifications" },
    //{ path: "/user/payment", label: "Payments" },
  ];

  const cards = [
    { label: "Book Parking Slot", path: "/user/book-slot", icon: <BookOnlineIcon fontSize="large" />, color: "#1a614eff" },
    { label: "My Bookings", path: "/user/my-bookings", icon: <ReceiptLongIcon fontSize="large" />, color: "#1a614eff"},
    { label: "My Vehicles", path: "/user/vehicles", icon: <DirectionsCarIcon fontSize="large" />, color: "#1a614eff"},
    { label: "Vehicle Form", path: "/user/vehiclesform", icon: <DirectionsCarIcon fontSize="large" />, color: "#1a614eff"},
    { label: "Notifications", path: "/user/notifications", icon: <NotificationsActiveIcon fontSize="large" />, color: "#1a614eff" },
    //{ label: "Payments", path: "/user/payment", icon: <PaymentIcon fontSize="large" />, color: "#1a614eff" },
    { label: "Profile Settings", path: "/user/profile", icon: <ManageAccountsIcon fontSize="large" />, color:"#1a614eff"},
  ];

  return (
    <DashboardLayout links={links}>
      {/* Centered Content */}
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "80vh", // ensures vertical centering
          textAlign: "center",
        }}
      >
        {/* Hero Section */}
      <Box
  sx={{
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "12px",
    p: 4,
    mb: 5,
    boxShadow: "0 6px 12px rgba(0,0,0,0.2)",
    background: "linear-gradient(135deg, #b6a467 0%, #f0e5b6 100%)",
  }}
>
  {/* Left Side - Image */}
  <Box
    component="img"
    src="https://s3-alpha.figma.com/hub/file/5662026594/615f528f-17d2-4a2b-8c75-3b0410b6a9a5-cover.png"
    alt="Parking"
    sx={{
      width: "50%",   // takes half width
      height: "400px",
      objectFit: "cover",
      borderRadius: "12px",
      mr: 3,

    }}
  />

  {/* Right Side - Text */}
  <Box sx={{ flex: 1, textAlign: "left" }}>
    <Typography variant="h3" sx={{ fontWeight: "bold", color: "#004030" }}>
      Welcome to Your Dashboard 
    </Typography>
    <Typography variant="h6" sx={{ mt: 2, maxWidth: "500px", color: "text.secondary" }}>
      Manage your parking effortlessly — book slots, view bookings, manage vehicles,
      get notifications, and make secure payments in one place.
    </Typography>
  </Box>
</Box>

       
<Grid
  container
  spacing={4} // spacing between grid items
  sx={{
    mb: 5,
    justifyContent: "center", // center align all cards
  }}
>
  {cards.map((card) => (
    <Grid item xs={12} sm={6} md={4} key={card.label}>
      <Card
        sx={{
          cursor: "pointer",
          textAlign: "center",
          py: 5,
          px: 3,
          m: 2, // adds margin around each card
         
          background:  "#004030" ,
          color: "#fff",
          boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
          transition: "all 0.3s ease",
          "&:hover": {
            transform: "translateY(-8px) scale(1.02)",
            boxShadow: "0 16px 30px rgba(0,0,0,0.3)",
          },
        }}
        onClick={() => navigate(card.path)}
      >
        <CardContent>
          <Typography
            variant="h6"
            align="center"
            sx={{
              fontWeight: "700",
              letterSpacing: "0.5px",
              mb: 1,
            }}
          >
            {card.label}
          </Typography>
          <Typography
            variant="body2"
            sx={{ opacity: 0.85 }}
          >
            Click to manage {card.label.toLowerCase()}
          </Typography>
        </CardContent>
      </Card>
    </Grid>
  ))}
</Grid>

        
      </Box>
    </DashboardLayout>
  );
};

export default UserDashboard;
