import React from 'react'
import { Routes, Route } from 'react-router-dom';

// Components
import Header from '../components/Header';
import Home from '../components/Home';
import About from '../components/About';
import Services from '../components/Services';
import Agents from '../components/Agents';           
import Contact from '../components/Contact';

// Property pages
import Buy from '../components/properties/Buy';
import Rent from '../components/properties/Rent';
import Sell from '../components/properties/Sell';
import Commercial from '../components/properties/Commercial';
import Maps from '../components/Maps';

// Auth
import Login from '../components/Login';
import ForgotPassword from '../components/ForgotPassword';
import CreateAccount from '../components/CreateAccount';

import ViewDetails from '../components/ViewDetails';
import RentDetails from "../components/RentDetails";


function AllRoutes() {
  return (
    <div>
      <Header />

      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/create-account" element={<CreateAccount />} />

        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/agents" element={<Agents />} />
        <Route path="/contact" element={<Contact />} />

        <Route path="/property/:id" element={<ViewDetails />} />

        {/* Properties */}
        <Route path="/buy" element={<Buy />} />
        <Route path="/viewDetails" element={<ViewDetails />} />
        <Route path="/rent" element={<Rent />} />
        <Route path="/rentDetails" element={<RentDetails />} />
        <Route path="/sell" element={<Sell />} />
        <Route path="/commercial" element={<Commercial />} />

        {/* Maps */}
        <Route path="/maps" element={<Maps />} />

      </Routes>
    </div>
  );
}

export default AllRoutes;
