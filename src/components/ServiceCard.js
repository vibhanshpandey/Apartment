import React from 'react';
import { Link } from 'react-router-dom';

const ServiceCard = ({ title, icon, link }) => {
  return (
    <Link to={link}>
      <div className="bg-white shadow p-4 rounded-lg text-center hover:shadow-lg transition">
        <div className="text-4xl mb-2">{icon}</div>
        <h3 className="text-lg font-semibold text-gray-700">{title}</h3>
      </div>
    </Link>
  );
};

export default ServiceCard;
