import React from "react";
import "./index.css";
import { BrowserRouter as Router, Routes, Route, Outlet } from "react-router-dom";
import Home from "./components/Home";
import Navbar from "./components/Navbar";
import Wallet from "./components/wallet";
import PaymentForm from "./components/PaymentForm";
import AboutUs from "./components/AboutUs";
import PaymentPopup from "./components/PaymentPopup"; 
import Footer from "./components/Footer";
import MyAccountPopup from "./components/MyAccountPopup";
import BackgroundDesign from "./components/BackgroundDesign";
import VehiclePopup from "./components/VehiclePopup";
import HomeSlider from "./components/HomeSlider";
import Signup from "./components/singup";
import Login from "./components/login";
import AllBookingsDetail from "./components/allBookingsDetail";
import Transaction from "./components/Transaction";

// Admin imports
import AdminLayout from "./admin/components/AdminLayout";
import ManageStations from "./admin/components/ManageStations";
import AllUser from "./admin/components/AllUser";
import AdminBooking from "./admin/components/AdminBooking";

function App() {
  return (
    <Router>
      <Routes>
        {/* Admin Routes */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route path="stations" element={<ManageStations />} />
          <Route path="allUser" element={<AllUser />} />
          <Route path="bookings" element={<AdminBooking />} />
        </Route>

        {/* User Routes with Layout */}
        <Route
          element={
            <>
              <Navbar  />
              <div >
                <Outlet />
              </div>
              <Footer />
            </>
          }
        >
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home/>}/>
          <Route path="/wallet" element={<Wallet />} />
          <Route path="/payment" element={<PaymentForm />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/payment-popup" element={<PaymentPopup />} />
          <Route path="/vehicle" element={<VehiclePopup />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          <Route path="/allBookingsDetail" element={<AllBookingsDetail />} />
          <Route path="/transaction" element={<Transaction />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
