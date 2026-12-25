import { Routes, Route } from "react-router-dom";
import Layout from "../components/layout/Layout";
import Protected from "./Protected";

import LandingPage from "../pages/LandingPage";
import About from "../pages/About";
import Contact from "../pages/Contact";
import NotFound from "../pages/NotFound";

import Cars from "../features/vehicles/Cars";
import VehicleDetails from "../features/vehicles/VehicleDetails";
import Bike from "../features/vehicles/Bike";
import GroupCars from "../features/vehicles/GroupCars";
import Tourist from "../features/vehicles/Tourist";

import Login from "../features/auth/Login";
import Signup from "../features/auth/Signup";
import Forget from "../features/auth/Forget";

import Booking from "../features/booking/Booking";
import Payment from "../features/booking/Payment";
import Agreement from "../features/booking/Agreement";
import Confirmation from "../features/booking/Confirmation";
import MyBookings from "../features/booking/MyBooking";

import AdminDashboard from "../features/admin/AdminDashboard";
import AdminVehicles from "../features/admin/AdminVehicles";
import AdminBookings from "../features/admin/AdminBookings";
import Reset from "../features/auth/Reset";

function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        {/* Public */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/cars" element={<Cars />} />
        <Route path="/cars/:slug" element={<VehicleDetails />} />
        <Route path="/bikes" element={<Bike />} />
        <Route path="/group-cars" element={<GroupCars />} />
        <Route path="/tourist" element={<Tourist />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/forgot-password" element={<Forget />} />
        <Route path="/reset-password" element={<Reset />} />

        {/* Logged-in users */}
        <Route element={<Protected />}>
          <Route path="/book/:id" element={<Booking />} />
          <Route path="/payment/:id" element={<Payment />} />
          <Route path="/agreement/:id" element={<Agreement />} />
          <Route path="/confirmation/:id" element={<Confirmation />} />
          <Route path="/my-bookings" element={<MyBookings />} />
        </Route>

        {/* Admin only */}
        <Route element={<Protected role="admin" />}>
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/vehicles" element={<AdminVehicles />} />
          <Route path="/admin/bookings" element={<AdminBookings />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default AppRoutes;
