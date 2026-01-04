/*import React from "react";
import { Routes, Route } from "react-router-dom";

import Login from "./components/Auth/LoginPage";
import Register from "./components/Auth/RegisterPage";

// Dashboards
import AdminDashboard from "./components/DashBoard/AdminDashboard";
import FacilityManagerDashboard from "./components/DashBoard/FacilityManagerDashboard";
import UserDashboard from "./components/DashBoard/UserDashboard";

// User Pages
import BookingForm from "./components/Booking/BookingForm";
import MyBookings from "./components/Booking/MyBookings";
import BookingDetails from "./components/Booking/BookingDetails";

// Admin / Manager Pages

import PaymentPage from "./components/payment/PaymentPage";
import PaymentStatus from "./components/payment/PaymentStatus";
import ManageFacilityManagers from "./components/DashBoard/ManageFacilityManagers";
import FacilityPage from "./components/DashBoard/FacilityPage";
import ManageUsers from "./components/DashBoard/ManageUsers";
import ManageParkingSlots from "./components/DashBoard/ManageParkingSlots";
import ManageFacilities from "./components/DashBoard/ManageFacilities";
import { useAuth } from "./context/AuthContext";
import VehicleList from "./components/vehicle/VehicleList";
import LandingPage from './components/Auth/LandingPage';
function App() {
   const { userId } = useAuth();
  return (
    <Routes>

      <Route path='/'element={<LandingPage/>}/>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      
      
      <Route path="/admin/*" element={<AdminDashboard />}>
        <Route path="manage-slots" element={<ManageParkingSlots />} />
        <Route path="manage-facilities" element={<FacilityPage />} />
         <Route path="facility-managers" element={<ManageFacilityManagers />} />
         <Route path="user"element={<ManageUsers/>}/>
        
      </Route>

      
      <Route path="/facility/*" element={<FacilityManagerDashboard />}>
        <Route path="manage-slotsfm" element={<ManageParkingSlots />} />
        <Route path="manage-facilitiesfm" element={<ManageFacilities />} />
        <Route path="view-bookings" element={<MyBookings userId={userId}/>} />
        
      </Route>

      
      <Route path="/user/*" element={<UserDashboard />}>
        <Route path="book-slot" element={<BookingForm userId={userId} slotId={23}/>} />
        <Route path="my-bookings" element={<MyBookings userId={userId} />} />
        <Route path="vehicles" element={<VehicleList  />} />
<Route path="payment" element={<PaymentPage userId={userId} />} />
          <Route path="payment-status" element={<PaymentStatus userId={userId} />} />
        
        
          
       
      </Route>
    </Routes>
  );
}

export default App;*/
import React from "react";
import { Routes, Route } from "react-router-dom";

import Login from "./components/Auth/LoginPage";
import Register from "./components/Auth/RegisterPage";

// Dashboards
import AdminDashboard from "./components/DashBoard/AdminDashboard";
import FacilityManagerDashboard from "./components/DashBoard/FacilityManagerDashboard";
import UserDashboard from "./components/DashBoard/UserDashboard";

// User Pages
import BookingForm from "./components/Booking/BookingForm";
import MyBookings from "./components/Booking/MyBookings";

import PaymentPage from "./components/payment/PaymentPage";
import PaymentStatus from "./components/payment/PaymentStatus";
import ManageFacilityManagers from "./components/DashBoard/ManageFacilityManagers";
import FacilityPage from "./components/DashBoard/FacilityPage";
import ManageUsers from "./components/DashBoard/ManageUsers";
import ManageParkingSlots from "./components/DashBoard/ManageParkingSlots";
import ManageFacilities from "./components/DashBoard/ManageFacilities";
import { useAuth } from "./context/AuthContext";
import VehicleList from "./components/vehicle/VehicleList";
import LandingPage from "./components/Auth/LandingPage";
import DashboardLayout from "./components/common/DashboardLayout";
import ProfilePage from "./components/Auth/Profile/ProfilePage";
import VehiclePage from "./components/vehicle/VehiclePage";
import { NotificationProvider } from "./context/NotificationContext";
 import NotificationList from "./components/notification/NotificationList";
import MyPayment from "./components/payment/MyPayment";
function App() {
  const { userId } = useAuth();

  // user sidebar links
  const userLinks = [
    { path: "/user/book-slot", label: "Book Slot" },
    { path: "/user/my-bookings", label: "My Bookings" },
    { path: "/user/profile", label: "Profile" },
    { path: "/user/vehicles", label: "My Vehicles" },
    {path:"/user/vehiclesform",label:"Vehicle Form"},
    { path: "/user/notifications", label: "Notifications" },
    
  ];
const facilityLinks = [
  { path: "/facility/manage-facilitiesfm", label: "Manage Facilities" },
  { path: "/facility/manage-slotsfm", label: "Manage Parking Slots" },
  { path: "/facility/view-bookings", label: "View All Bookings" },
 
  { path: "/facility/notifications", label: "Notifications" },
];

      const adminLinks = [
    { path: "/admin/user", label: "Manage Users" },
    { path: "/admin/manage-facilities", label: "Manage Facilities" },
    { path: "/admin/facility-managers", label: "Manage Facility Managers" },
    { path: "/admin/manage-slots", label: "Manage Slots" },
    
  ];
  return (
    <NotificationProvider userId={userId}>
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      
      <Route
        path="/user"
        element={
          <DashboardLayout links={userLinks}>
            <UserDashboard />
          </DashboardLayout>
        }
      />
      <Route
        path="/user/book-slot"
        element={
          <DashboardLayout links={userLinks}>
            <BookingForm userId={userId} />
          </DashboardLayout>
        }
      />
      <Route
        path="/user/my-bookings"
        element={
          <DashboardLayout links={userLinks}>
            <MyBookings userId={userId} />
          </DashboardLayout>
        }
      />
      <Route
        path="/user/vehicles"
        element={
          <DashboardLayout links={userLinks}>
            <VehicleList />
          </DashboardLayout>
        }
      />
       <Route
        path="/user/vehiclesform"
        element={
          <DashboardLayout links={userLinks}>
            <VehiclePage />
          </DashboardLayout>
        }
      />

      
      <Route
        path="/user/profile"
        element={
          <DashboardLayout links={userLinks}>
            <ProfilePage  />
          </DashboardLayout>
        }
      />
       <Route
          path="/user/notifications"
          element={
            <DashboardLayout links={userLinks}>
              <NotificationList />
            </DashboardLayout>
          }
        />
        {/*} <Route
          path="/user/payment"
          element={
            <DashboardLayout links={userLinks}>
              <MyPayment />
            </DashboardLayout>
          }
        />
      {/* Facility Manager Dashboard Routes */}
<Route
  path="/facility"
  element={
    <DashboardLayout links={facilityLinks}>
      <FacilityManagerDashboard />
    </DashboardLayout>
  }
/>
<Route
  path="/facility/manage-slotsfm"
  element={
    <DashboardLayout links={facilityLinks}>
      <ManageParkingSlots />
    </DashboardLayout>
  }
/>

<Route
  path="/facility/manage-facilitiesfm"
  element={
    <DashboardLayout links={facilityLinks}>
      <ManageFacilities />
    </DashboardLayout>
  }
/>
<Route
  path="/facility/view-bookings"
  element={
    <DashboardLayout links={facilityLinks}>
      <MyBookings userId={userId} />
    </DashboardLayout>
  }
/>
<Route
  path="/facility/notifications"
  element={
     <DashboardLayout links={userLinks}>
            <NotificationList  />
          </DashboardLayout>
  }
/>
 <Route
        path="/admin"
        element={
          <DashboardLayout links={adminLinks}>
            <AdminDashboard />
          </DashboardLayout>
        }
      />
      <Route
        path="/admin/user"
        element={
          <DashboardLayout links={adminLinks}>
            <ManageUsers />
          </DashboardLayout>
        }
      />
      <Route
        path="/admin/manage-facilities"
        element={
          <DashboardLayout links={adminLinks}>
            <FacilityPage />
          </DashboardLayout>
        }
      />
      <Route
        path="/admin/facility-managers"
        element={
          <DashboardLayout links={adminLinks}>
            <ManageFacilityManagers />
          </DashboardLayout>
        }
      />
      <Route
        path="/admin/manage-slots"
        element={
          <DashboardLayout links={adminLinks}>
            <ManageParkingSlots />
          </DashboardLayout>
        }
      />

    </Routes>
    </NotificationProvider>
  );
}

export default App;

