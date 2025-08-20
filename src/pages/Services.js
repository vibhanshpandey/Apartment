import React from "react";
import ServiceCard from "../components/ServiceCard";

const Services = () => {
  return (
    <section className="py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-blue-600 mb-10 text-center">Our Services</h2>

        {/* Home Services */}
        <div className="mb-12">
          <h3 className="text-2xl font-semibold text-gray-700 mb-6">🏠 Home Services</h3>
          <div className="grid gap-6 md:grid-cols-3">
            <ServiceCard title="Plumber" icon="🛠️" link="/services/plumber" />
            <ServiceCard title="Electrician" icon="💡" link="/services/electrician" />
            <ServiceCard title="Carpenter" icon="🪚" link="/services/carpenter" />
          </div>
        </div>

        {/* Medical Services */}
        <div className="mb-12">
          <h3 className="text-2xl font-semibold text-gray-700 mb-6">🩺 Medical Services</h3>
          <div className="grid gap-6 md:grid-cols-3">
            <ServiceCard title="Doctor on Call" icon="👨‍⚕️" link="/services/doctor" />
            <ServiceCard title="Medicine Delivery" icon="💊" link="/services/medicine" />
          </div>
        </div>

        {/* Utility Services */}
        <div className="mb-12">
          <h3 className="text-2xl font-semibold text-gray-700 mb-6">🔧 Utility Services</h3>
          <div className="grid gap-6 md:grid-cols-3">
            <ServiceCard title="Driver" icon="🚗" link="/services/driver" />
            <ServiceCard title="Laundry" icon="👕" link="/services/laundry" />
            <ServiceCard title="Internet/Bill Help" icon="🌐" link="/services/internet" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
