// src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer'; // ✅ Import Footer here
import Home from './pages/Home';
import ServiceForm from './pages/ServiceForm';
import PlumberForm from './pages/PlumberForm';
import ElectricianForm from './pages/ElectricianForm';
import MaidForm from './pages/MaidForm';
import DriverForm from './pages/DriverForm';
import DoctorForm from './pages/DoctorForm';
import DeliveryForm from './pages/DeliveryForm';
import CourierForm from './pages/CourierForm';
import VehicleForm from './pages/VehicleForm';
import TutorForm from './pages/TutorForm';
import UtilitiesForm from './pages/UtilitiesForm';
import ApartmentIssuesForm from './pages/ApartmentIssuesForm';
import CarpenterForm from './pages/CarpenterForm';
import LaundryForm from './pages/LaundryForm';
import VisitorForm from './pages/VisitorForm';
import BillPaymentForm from './pages/BillPaymentForm';
import Services from './pages/Services';
import About from './pages/About';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
// import ProtectedRoute from './components/ProtectedRoute'; // will use later

function App() {
  return (
    <div className="min-h-screen bg-gray-100 text-gray-800 flex flex-col">
      <Router>
        <Navbar />
        {/* <div className="flex-grow max-w-7xl mx-auto px-4 py-6"> */}
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<ServiceForm />} />
            <Route path="/plumber" element={<PlumberForm />} />
            <Route path="/electrician" element={<ElectricianForm />} />
            <Route path="/maid" element={<MaidForm />} />
            <Route path="/driver" element={<DriverForm />} />
            <Route path="/doctor" element={<DoctorForm />} />
            <Route path="/delivery" element={<DeliveryForm />} />
            <Route path="/courier" element={<CourierForm />} />
            <Route path="/vehicle" element={<VehicleForm />} />
            <Route path="/tutor" element={<TutorForm />} />
            <Route path="/utilities" element={<UtilitiesForm />} />
            <Route path="/apartment-issues" element={<ApartmentIssuesForm />} />
            <Route path="/carpenter" element={<CarpenterForm />} />
            <Route path="/laundry" element={<LaundryForm />} />
            <Route path="/visitor" element={<VisitorForm />} />
            <Route path="/bill-payment" element={<BillPaymentForm />} />
            <Route path="/services" element={<Services />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/login" element={<Login />} />
            <Route path="/dashboard" element={<Dashboard />} />
          </Routes>
        {/* </div> */}
        <Footer /> {/* ✅ Correct usage */}
      </Router>
    </div>
  );
}

export default App;
