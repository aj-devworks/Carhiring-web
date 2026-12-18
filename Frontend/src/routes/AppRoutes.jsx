import { Routes, Route } from "react-router-dom";
import Layout from "../components/layout/Layout";
import LandingPage from "../pages/LandingPage";
import About from "../pages/About";
import Contact from "../pages/Contact";
import Cars from "../features/vehicles/Cars";
import VehicleDetails from "../features/vehicles/VehicleDetails";
import Login from "../features/auth/Login";
import Signup from "../features/auth/Signup";
import Booking from "../features/booking/Booking";
import Payment from "../features/booking/Payment";
import Agreement from "../features/booking/Agreement";
import Confirmation from "../features/booking/Confirmation";
import AdminVehicles from "../features/admin/AdminVehicles";
import Bike from "../features/vehicles/Bike";
import GroupCars from "../features/vehicles/GroupCars";
import Tourist from "../features/vehicles/Tourist";
import Protected from "./Protected";
import MyBooking from "../features/booking/MyBooking";
import AdminBookings from "../features/admin/AdminBookings";
import AdminDashboard from "../features/admin/AdminDashboard";
function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<LandingPage />} />
        <Route path="/bikes" element={<Bike />} />
        <Route path="/group-cars" element={<GroupCars />} />
        <Route path="/tourist" element={<Tourist />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/cars" element={<Cars />} />
        <Route path="/cars/:id" element={<VehicleDetails />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route element={<Protected />}>
          <Route path="/book/:id" element={<Booking />} />
          <Route path="/my-bookings" element={<MyBooking />} />
          <Route path="/payment/:id" element={<Payment />} />
          <Route path="/agreement/:id" element={<Agreement />} />
          <Route path="/confirmation/:id" element={<Confirmation />} />
        </Route>
        <Route element={<Protected role="admin" />}>
          <Route path="/admin/vehicles" element={<AdminVehicles />} />
          <Route path="/admin/bookings" element={<AdminBookings />} />
          <Route path="/admin" element={<AdminDashboard />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default AppRoutes;
