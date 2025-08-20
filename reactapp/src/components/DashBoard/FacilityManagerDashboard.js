
/*import React from "react";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../common/DashboardLayout";
import { Grid, Card, CardContent, Typography } from "@mui/material";

const FacilityManagerDashboard = () => {
  const navigate = useNavigate();

  // Sidebar links
  const links = [
    { path: "/facility/manage-facilitiesfm", label: "Manage Facilities" },
    { path: "/facility/manage-slotsfm", label: "Manage Parking Slots" },
    { path: "/facility/view-bookings", label: "View All Bookings" },
    { path: "/facility/reports", label: "Reports & Analytics" },
    { path: "/facility/profile", label: "Profile" },
  ];

  // Dashboard cards (no counts)
  const cards = [
    { label: "Manage Facilities", path: "/facility/manage-facilitiesfm" },
    { label: "Manage Parking Slots", path: "/facility/manage-slotsfm" },
    { label: "View All Bookings", path: "/facility/view-bookings" },
    { label: "Reports & Analytics", path: "/facility/reports" },
    { label: "Profile Settings", path: "/facility/profile" },
  ];

  return (
    <DashboardLayout links={links}>
      <Typography variant="h4" sx={{ mb: 3 }}>
        Facility Manager Dashboard
      </Typography>
      <Typography variant="subtitle1" sx={{ mb: 4 }}>
        Quickly manage slots, monitor bookings, and view reports.
      </Typography>

      <Grid container spacing={3} sx={{ mb: 4 }}>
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

      
      
    </DashboardLayout>
  );
};

export default FacilityManagerDashboard;*/
import React from "react";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../common/DashboardLayout";
import { Grid, Card, CardContent, Typography, Box } from "@mui/material";

const FacilityManagerDashboard = () => {
  const navigate = useNavigate();

  // Sidebar links
  const links = [
    { path: "/facility/manage-facilitiesfm", label: "Manage Facilities" },
    { path: "/facility/manage-slotsfm", label: "Manage Parking Slots" },
    { path: "/facility/view-bookings", label: "View All Bookings" },
    { path: "/facility/reports", label: "Reports & Analytics" },
    { path: "/facility/profile", label: "Profile" },
  ];

  // Dashboard cards
  const cards = [
    { label: "Manage Facilities", path: "/facility/manage-facilitiesfm" },
    { label: "Manage Parking Slots", path: "/facility/manage-slotsfm" },
    { label: "View All Bookings", path: "/facility/view-bookings" },
    { label: "Reports & Analytics", path: "/facility/reports" },
    { label: "Profile Settings", path: "/facility/profile" },
  ];

  return (
    <DashboardLayout links={links}>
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
          src="https://static.vecteezy.com/system/resources/previews/019/787/048/non_2x/car-parking-icon-parking-space-on-transparent-background-free-png.png"
          alt="Parking"
          sx={{
            width: "50%",
            height: "400px",
            objectFit: "cover",
            borderRadius: "12px",
            mr: 3,
            opacity:'80%'
          }}
        />

        {/* Right Side - Text */}
        <Box sx={{ flex: 1, textAlign: "left" }}>
          <Typography variant="h3" sx={{ fontWeight: "bold", color: "#004030" }}>
            Facility Manager Dashboard
          </Typography>
          <Typography
            variant="h6"
            sx={{ mt: 2, maxWidth: "500px", color: "text.secondary" }}
          >
            Manage your facilities and parking slots, monitor bookings, and
            analyze reports — everything you need to run parking operations
            smoothly in one place.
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
          
          background: "#004030" ,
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

export default FacilityManagerDashboard;


