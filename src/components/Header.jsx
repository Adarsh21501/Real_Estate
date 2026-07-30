import React, { useState } from 'react';
import { Link } from "react-router-dom";

import { Menu, X, Phone, Mail, MapPin, ChevronDown } from 'lucide-react';

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isPropertiesDropdownOpen, setIsPropertiesDropdownOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const togglePropertiesDropdown = () => {
    setIsPropertiesDropdownOpen(!isPropertiesDropdownOpen);
  };

  return (
  <header className="bg-white sticky top-0 z-50 shadow-lg">

      {/* Top Contact Bar */}
      <div className="bg-blue-900 text-white py-2 px-4 hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center text-sm">
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2">
              <Phone className="w-4 h-4" />
              <span>+91-9000090000</span>
            </div>
            <div className="flex items-center space-x-2">
              <Mail className="w-4 h-4" />
              <span>info@dreamhomes.com</span>
            </div>
            <div className="flex items-center space-x-2">
              <MapPin className="w-4 h-4" />
              <span>123 Real Estate Ave, City, State</span>
            </div>
          </div>
          <div className="text-sm">
            <span>Follow us on social media</span>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <div className="flex items-center">
            <div className="bg-gradient-to-r from-blue-600 to-blue-800 p-2 rounded-lg mr-3">
              <div className="w-8 h-8 bg-white rounded flex items-center justify-center">
                <div className="w-4 h-4 bg-blue-600 rounded-sm transform rotate-45"></div>
              </div>
            </div>
            <div>
              <a href="home"><h1 className="text-2xl font-bold text-gray-900">CrownEnterprizes</h1></a>
              <p className="text-sm text-gray-600">Premium Real Estate</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="home" className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200">
              Home
            </a>
            <div className="relative">
              <button
                onClick={togglePropertiesDropdown}
                className="flex items-center text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200"
              >
                Properties
                <ChevronDown className="w-4 h-4 ml-1" />
              </button>
              {isPropertiesDropdownOpen && (
                <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-md shadow-lg border border-gray-200 z-50">
                  <div className="py-1">
                    <a href="buy" className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600">Buy</a>
                    <a href="rent" className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600">Rent</a>
                    <a href="sell" className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600">Sell</a>
                    <a href="commercial" className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600">Commercial</a>
                  </div>
                </div>
              )}
            </div>
            <a href="about" className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200">
              About
            </a>
            <a href="services" className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200">
              Services
            </a>
            <a href="agents" className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200">
              Agents
            </a>
            <a href="contact" className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200">
              Contact
            </a>
            
          </nav>

          {/* CTA Button & Mobile Menu */}
          <div className="flex items-center space-x-4">
            <button className="hidden md:block bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors duration-200 shadow-md">
             <a href="login">Login</a>
            </button>
            
            {/* Mobile Menu Button */}
            <button
              onClick={toggleMenu}
              className="md:hidden p-2 rounded-md text-gray-700 hover:text-blue-600 focus:outline-none"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

     {/* Mobile Menu */}
{isMenuOpen && (
  <div className="md:hidden bg-white border-t border-gray-200">
    <div className="px-4 py-2 space-y-1">

      {/* Mobile Contact Info */}
      <div className="border-b border-gray-200 pb-4 mb-4">
        <div className="flex items-center space-x-2 text-sm text-gray-600 mb-2">
          <Phone className="w-4 h-4" />
          <span>+1 (555) 123-4567</span>
        </div>
        <div className="flex items-center space-x-2 text-sm text-gray-600">
          <Mail className="w-4 h-4" />
          <span>info@dreamhomes.com</span>
        </div>
      </div>

      {/* Mobile Navigation Links */}
      <Link
        to="/"
        onClick={() => setIsMenuOpen(false)}
        className="block px-3 py-2 rounded-md text-gray-700 hover:text-blue-600 hover:bg-blue-50"
      >
        Home
      </Link>

      <div className="px-3 py-2">
        <span className="text-gray-700 font-medium">Properties</span>
        <div className="ml-4 mt-2 space-y-1">

          <Link
            to="/buy"
            onClick={() => setIsMenuOpen(false)}
            className="block py-1 text-gray-600 hover:text-blue-600"
          >
            Buy
          </Link>

          <Link
            to="/rent"
            onClick={() => setIsMenuOpen(false)}
            className="block py-1 text-gray-600 hover:text-blue-600"
          >
            Rent
          </Link>

          <Link
            to="/sell"
            onClick={() => setIsMenuOpen(false)}
            className="block py-1 text-gray-600 hover:text-blue-600"
          >
            Sell
          </Link>

          <Link
            to="/commercial"
            onClick={() => setIsMenuOpen(false)}
            className="block py-1 text-gray-600 hover:text-blue-600"
          >
            Commercial
          </Link>

        </div>
      </div>

      <Link
        to="/about"
        onClick={() => setIsMenuOpen(false)}
        className="block px-3 py-2 rounded-md text-gray-700 hover:text-blue-600 hover:bg-blue-50"
      >
        About
      </Link>

      <Link
        to="/services"
        onClick={() => setIsMenuOpen(false)}
        className="block px-3 py-2 rounded-md text-gray-700 hover:text-blue-600 hover:bg-blue-50"
      >
        Services
      </Link>

      <Link
        to="/agents"
        onClick={() => setIsMenuOpen(false)}
        className="block px-3 py-2 rounded-md text-gray-700 hover:text-blue-600 hover:bg-blue-50"
      >
        Agents
      </Link>

      <Link
        to="/contact"
        onClick={() => setIsMenuOpen(false)}
        className="block px-3 py-2 rounded-md text-gray-700 hover:text-blue-600 hover:bg-blue-50"
      >
        Contact
      </Link>

      {/* Mobile CTA */}
      <div className="px-3 py-4 border-t border-gray-200">
        <Link
          to="/login"
          onClick={() => setIsMenuOpen(false)}
          className="block w-full bg-blue-600 text-white text-center px-4 py-2 rounded-lg font-medium hover:bg-blue-700"
        >
          Login
        </Link>
      </div>
    </div>
  </div>
)}

    </header>
  );
}

export default Header;