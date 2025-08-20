// src/components/Footer.js
import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-blue-900 text-white mt-20 pt-10 pb-6 px-6 rounded-t-xl shadow-inner">
      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-8 mb-8">
        
        {/* Brand Info */}
        <div>
          <h3 className="text-xl font-bold mb-3">EaseServe</h3>
          <p className="text-sm text-gray-200">
            Your trusted apartment service partner. Secure. Verified. Fast.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-lg font-semibold mb-3">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/" className="hover:underline">Home</Link></li>
            <li><Link to="/services" className="hover:underline">Services</Link></li>
            <li><Link to="/about" className="hover:underline">About Us</Link></li>
            <li><Link to="/contact" className="hover:underline">Contact</Link></li>
          </ul>
        </div>

        {/* Popular Services */}
        <div>
          <h4 className="text-lg font-semibold mb-3">Popular Services</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/plumber" className="hover:underline">Plumber</Link></li>
            <li><Link to="/maid" className="hover:underline">Maid</Link></li>
            <li><Link to="/doctor" className="hover:underline">Doctor on Call</Link></li>
            <li><Link to="/bill-payment" className="hover:underline">Bill Payment</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-lg font-semibold mb-3">Contact Us</h4>
          <p className="text-sm">📍 Delhi NCR, India</p>
          <p className="text-sm mt-1">📞 +91-9876543210</p>
          <p className="text-sm mt-1">📧 support@easeserve.in</p>
        </div>
      </div>

      <div className="border-t border-blue-700 pt-4 text-sm text-center text-gray-300">
        © {new Date().getFullYear()} EaseServe. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
