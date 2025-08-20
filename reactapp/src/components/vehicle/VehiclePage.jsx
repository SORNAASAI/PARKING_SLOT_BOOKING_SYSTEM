import React from "react";
import DashboardLayout from "../common/DashboardLayout";
import { Box, Typography, Paper } from "@mui/material";
import VehicleForm from "./VehicleForm";

const VehiclePage = () => {
  const links = [
    { path: "/user/book-slot", label: "Book Slot" },
    { path: "/user/my-bookings", label: "My Bookings" },
    { path: "/user/profile", label: "Profile" },
    { path: "/user/vehicles", label: "My Vehicles" },
    { path: "/user/notifications", label: "Notifications" },
    { path: "/user/payment", label: "Payments" },
  ];

  return (
    <DashboardLayout links={links}>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          minHeight: "80vh",
          textAlign: "center",
        }}
      >
        <Paper
          elevation={3}
          sx={{
            p: 4,
            borderRadius: "20px",
            maxWidth: 600,
            width: "100%",
            mt: 5,
            backgroundColor: "#f1e7c4ff",
          }}
        >
          <Typography variant="h5" sx={{ mb: 3, color: "#004030" }}>
            Add Your Vehicle
          </Typography>

          <VehicleForm
            onSuccess={(vehicle) => {
              alert(`✅ Vehicle added: ${vehicle.licensePlate}`);
            }}
          />
        </Paper>
      </Box>
    </DashboardLayout>
  );
};

export default VehiclePage;
