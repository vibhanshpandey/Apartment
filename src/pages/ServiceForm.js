import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  FaTools,
  FaUserNurse,
  FaTruck,
  FaChalkboardTeacher,
  FaWifi,
  FaBuilding,
  FaTshirt,
  FaCar,
  FaUserShield,
  FaMoneyBillAlt,
  FaHandsHelping,
} from 'react-icons/fa';

const serviceCategories = [
  {
    name: 'Home Help',
    services: [
      { name: 'Plumber', icon: <FaTools />, link: '/plumber' },
      { name: 'Electrician', icon: <FaTools />, link: '/electrician' },
      { name: 'Maid', icon: <FaHandsHelping />, link: '/maid' },
      { name: 'Carpenter', icon: <FaTools />, link: '/carpenter' },
      { name: 'Laundry & Ironing', icon: <FaTshirt />, link: '/laundry' },
    ],
  },
  {
    name: 'Medical',
    services: [
      { name: 'Doctor on Call', icon: <FaUserNurse />, link: '/doctor' },
      { name: 'Medicine Delivery', icon: <FaTruck />, link: '/delivery' },
    ],
  },
  {
    name: 'Transport & Delivery',
    services: [
      { name: 'Driver', icon: <FaCar />, link: '/driver' },
      { name: 'Courier', icon: <FaTruck />, link: '/courier' },
      { name: 'Vehicle Wash/Repair', icon: <FaCar />, link: '/vehicle' },
    ],
  },
  {
    name: 'Education & Utilities',
    services: [
      { name: 'Home Tutor', icon: <FaChalkboardTeacher />, link: '/tutor' },
      { name: 'Utilities', icon: <FaWifi />, link: '/utilities' },
    ],
  },
  {
    name: 'Community & Bills',
    services: [
      { name: 'Apartment Issues', icon: <FaBuilding />, link: '/apartment-issues' },
      { name: 'Visitor Management', icon: <FaUserShield />, link: '/visitor' },
      { name: 'Bill Payments', icon: <FaMoneyBillAlt />, link: '/bill-payment' },
    ],
  },
];

export default function Services() {
  const [activeTab, setActiveTab] = useState(serviceCategories[0].name);

  const currentCategory = serviceCategories.find(
    (category) => category.name === activeTab
  );

  return (
    <div className="pt-24 pb-16 px-6 md:px-16">
      <h1 className="text-4xl font-bold text-center text-blue-700 mb-6">
        Explore Our Services
      </h1>

      {/* Tabs */}
      <div className="flex flex-wrap justify-center gap-4 mb-10">
        {serviceCategories.map((category) => (
          <button
            key={category.name}
            onClick={() => setActiveTab(category.name)}
            className={`px-4 py-2 font-semibold rounded shadow transition ${
              activeTab === category.name
                ? 'bg-indigo-600 text-white'
                : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-100'
            }`}
          >
            {category.name}
          </button>
        ))}
      </div>

      {/* Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
        {currentCategory.services.map((service) => (
          <Link to={service.link} key={service.name}>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white border rounded-xl p-6 shadow hover:shadow-lg flex flex-col items-center text-center transition"
            >
              <div className="text-4xl text-blue-600 mb-3">{service.icon}</div>
              <h3 className="text-md font-medium text-gray-800">{service.name}</h3>
            </motion.div>
          </Link>
        ))}
      </div>
    </div>
  );
}
