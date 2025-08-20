
/*import React from "react";
import DashboardLayout from "../common/DashboardLayout";
import { Grid, Card, CardContent, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";

const AdminDashboard = () => {
  const navigate = useNavigate();

  // Sidebar / navigation links
  const links = [
    { path: "/admin/manage-users", label: "Manage Users" },
   { path: "/admin/manage-facilities", label: "Manage Facilities" }
,
    { path: "/admin/manage-fm", label: "Manage Facility Managers" },
    { path: "/admin/manage-slots", label: "Manage Slots" }, // new link
    { path: "/admin/system-reports", label: "System Reports" },
    { path: "/admin/settings", label: "Settings" },
  ];

  // Dashboard cards
  const cards = [
    { label: "Manage Users", path: "/admin/manage-users" },
    { label: "Manage Facilities", path: "/admin/manage-facilities" },
    { label: "Manage Facility Managers", path: "/admin/manage-fm" },
    { label: "Manage Parking Slots", path: "/admin/manage-slots" }, // new card
    { label: "View Reports", path: "/admin/system-reports" },
  ];

  return (
    <DashboardLayout links={links}>
      <Typography variant="h4" sx={{ mb: 3 }}>
        Admin Dashboard
      </Typography>
      <Grid container spacing={3}>
        {cards.map((card) => (
          <Grid item xs={12} sm={6} md={3} key={card.label}>
            <Card
              sx={{ cursor: "pointer", ":hover": { boxShadow: 6 } }}
              onClick={() => navigate(card.path)}
            >
              <CardContent>
                <Typography variant="h6">{card.label}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </DashboardLayout>
  );
};

export default AdminDashboard;
*/
/*import React from "react";
import DashboardLayout from "../common/DashboardLayout";
import { Grid, Card, CardContent, Typography } from "@mui/material";
import { useNavigate, Outlet } from "react-router-dom";

const AdminDashboard = () => {
  const navigate = useNavigate();

  // Sidebar / navigation links
  const links = [
    { path: "/admin/user", label: "Manage Users" },
    { path: "/admin/manage-facilities", label: "Manage Facilities" },
    { path: "/admin/facility-managers", label: "Manage Facility Managers" },
    { path: "/admin/manage-slots", label: "Manage Slots" },
    { path: "/admin/system-reports", label: "System Reports" },
    { path: "/admin/settings", label: "Settings" },
  ];

  // Dashboard cards
  const cards = [
    { label: "Manage Users", path: "/admin/user" },
    { label: "Manage Facilities", path: "/admin/manage-facilities" },
    { label: "Manage Facility Managers", path: "/admin/facility-managers" },
    { label: "Manage Parking Slots", path: "/admin/manage-slots" },
    { label: "View Reports", path: "/admin/system-reports" },
  ];

  return (
    <DashboardLayout links={links}>
      <Typography variant="h4" sx={{ mb: 3 }}>
        Admin Dashboard
      </Typography>

     
      <Grid container spacing={3}>
        {cards.map((card) => (
          <Grid item xs={12} sm={6} md={3} key={card.label}>
            <Card
              sx={{ cursor: "pointer", ":hover": { boxShadow: 6 } }}
              onClick={() => navigate(card.path)}
            >
              <CardContent>
                <Typography variant="h6">{card.label}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

     
    </DashboardLayout>
  );
};

export default AdminDashboard;*/
/*import React from "react";
import DashboardLayout from "../common/DashboardLayout";
import {
  Grid,
  Card,
  CardContent,
  Typography,
  Box
} from "@mui/material";
import { useNavigate } from "react-router-dom";

// Icons
import PeopleIcon from "@mui/icons-material/People";
import BusinessIcon from "@mui/icons-material/Business";
import SupervisorAccountIcon from "@mui/icons-material/SupervisorAccount";
import LocalParkingIcon from "@mui/icons-material/LocalParking";
import AssessmentIcon from "@mui/icons-material/Assessment";
import SettingsIcon from "@mui/icons-material/Settings";

const AdminDashboard = () => {
  const navigate = useNavigate();

  // Sidebar / navigation links
  const links = [
    { path: "/admin/user", label: "Manage Users" },
    { path: "/admin/manage-facilities", label: "Manage Facilities" },
    { path: "/admin/facility-managers", label: "Manage Facility Managers" },
    { path: "/admin/manage-slots", label: "Manage Slots" },
    { path: "/admin/system-reports", label: "System Reports" },
    { path: "/admin/settings", label: "Settings" },
  ];

  // Dashboard cards with icons & colors
  const cards = [
    { label: "Manage Users", path: "/admin/user", icon: <PeopleIcon fontSize="large" />, color: "#1a614eff"  },
    { label: "Manage Facilities", path: "/admin/manage-facilities", icon: <BusinessIcon fontSize="large" />, color: "#1a614eff" },
    { label: "Manage Facility Managers", path: "/admin/facility-managers", icon: <SupervisorAccountIcon fontSize="large" />, color: "#1a614eff"  },
    { label: "Manage Parking Slots", path: "/admin/manage-slots", icon: <LocalParkingIcon fontSize="large" />, color: "#1a614eff"  },
    { label: "View Reports", path: "/admin/system-reports", icon: <AssessmentIcon fontSize="large" />, color:  "#1a614eff" },
    { label: "Settings", path: "/admin/settings", icon: <SettingsIcon fontSize="large" />, color: "#1a614eff"  },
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
                backgroundColor: "#4A9782", // fallback background
              }}
            >
       
        <Box
          component="img"
          src="https://vectorified.com/images/admin-icon-png-11.png"
          alt="Admin Dashboard"
          sx={{
            width: "30%",
            height: "350px",
            objectFit: "cover",
            borderRadius: "12px",
            mr: 3,
            opacity:'70%',
           marginLeft:'20px',
           marginRight:'30px'
          }}
        />

        <Box sx={{ flex: 1, textAlign: "left" ,marginLeft:'100px'}}>
          <Typography variant="h3" sx={{ fontWeight: "bold", color: "#004030" }}>
            Admin Dashboard
          </Typography>
          <Typography
            variant="h6"
            sx={{ mt: 2, maxWidth: "500px", color: "text.secondary" }}
          >
            Manage users, facilities, facility managers, and parking slots with ease. 
            Access reports and system settings all in one centralized dashboard.
          </Typography>
        </Box>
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
      </Box>
    </DashboardLayout>
  );
};

export default AdminDashboard;*/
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
import PeopleIcon from "@mui/icons-material/People";
import ApartmentIcon from "@mui/icons-material/Apartment";
import LocalParkingIcon from "@mui/icons-material/LocalParking";
import AssessmentIcon from "@mui/icons-material/Assessment";
import ManageAccountsIcon from "@mui/icons-material/ManageAccounts";

const AdminDashboard = () => {
  const navigate = useNavigate();

  // Sidebar links
  const links = [
    { path: "/admin/user", label: "Manage Users" },
    { path: "/admin/manage-facilities", label: "Manage Facilities" },
    { path: "/admin/facility-managers", label: "Manage Facility Managers" },
    { path: "/admin/manage-slots", label: "Manage Slots" },
    { path: "/admin/system-reports", label: "System Reports" },
    { path: "/admin/settings", label: "Settings" },
  ];

  // Navigation cards
  const cards = [
    { label: "Manage Users", path: "/admin/user", icon: <PeopleIcon fontSize="large" />, color: "#1a614eff" },
    { label: "Manage Facilities", path: "/admin/manage-facilities", icon: <ApartmentIcon fontSize="large" />, color: "#1a614eff" },
    { label: "Manage Facility Managers", path: "/admin/facility-managers", icon: <ManageAccountsIcon fontSize="large" />, color: "#1a614eff"},
    { label: "Manage Parking Slots", path: "/admin/manage-slots", icon: <LocalParkingIcon fontSize="large" />, color:"#1a614eff" },
    { label: "View Reports", path: "/admin/system-reports", icon: <AssessmentIcon fontSize="large" />, color:"#1a614eff" },
  ];

  return (
    <DashboardLayout links={links}>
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
          src="https://www.pngmart.com/files/21/Admin-Profile-PNG-Isolated-Photo.png"
          alt="Admin Dashboard"
          sx={{
            width: "40%",
            height: "300px",
            objectFit: "contain",
            borderRadius: "12px",
            mr: 4,
            opacity:'30%'
          }}
        />

        {/* Right Side - Text */}
        <Box sx={{ flex: 1, textAlign: "left" }}>
          <Typography variant="h3" sx={{ fontWeight: "bold", color: "#004030" }}>
            Welcome Admin 
          </Typography>
          <Typography variant="h6" sx={{ mt: 2, maxWidth: "600px", color: "text.secondary" }}>
            Oversee the entire parking system. Manage users, facilities, slots, facility managers, and monitor system-wide reports all in one place.
          </Typography>
        </Box>
      </Box>


      
<Box
  sx={{
    display: "flex",
    justifyContent: "center",
    mt: 4,
  }}
>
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

export default AdminDashboard;


