import React, { useState } from 'react';
import ServiceCard from '../components/ServiceCard';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

import banner from '../assets/easeserve-banner.png';
import community from '../assets/community.png';
import feature1 from '../assets/features.png';
import feature2 from '../assets/features2.png';
import feature3 from '../assets/features3.png';
import slider1 from '../assets/slider.png';
import slider2 from '../assets/slider2.png';
import slider3 from '../assets/slider3.png';

const services = [
  { name: 'Plumber', link: '/plumber', icon: '🚰' },
  { name: 'Electrician', link: '/electrician', icon: '💡' },
  { name: 'Maid', link: '/maid', icon: '🧹' },
  { name: 'Driver', link: '/driver', icon: '🚗' },
  { name: 'Doctor on Call', link: '/doctor', icon: '🩺' },
  { name: 'Medicine Delivery', link: '/delivery', icon: '💊' },
  { name: 'Courier', link: '/courier', icon: '📦' },
  { name: 'Vehicle Wash/Repair', link: '/vehicle', icon: '🧽' },
  { name: 'Home Tutor', link: '/tutor', icon: '📚' },
  { name: 'Utilities', link: '/utilities', icon: '🌐' },
  { name: 'Apartment Issues', link: '/apartment-issues', icon: '🏢' },
  { name: 'Carpenter', link: '/carpenter', icon: '🪚' },
  { name: 'Laundry & Ironing', link: '/laundry', icon: '👔' },
  { name: 'Visitor Management', link: '/visitor', icon: '📋' },
  { name: 'Bill Payments', link: '/bill-payment', icon: '💳' },
];

const Home = () => {
  const [activeTab, setActiveTab] = useState('Home Help');
  
  const serviceCategories = [
    {
      name: 'Home Help',
      services: [
        { title: 'Plumber', icon: '🔧', link: '/plumber' },
        { title: 'Electrician', icon: '⚡', link: '/electrician' },
        { title: 'Maid', icon: '🧹', link: '/maid' },
        { title: 'Carpenter', icon: '🪵', link: '/carpenter' },
        { title: 'Laundry & Ironing', icon: '👔', link: '/laundry' },
      ],
    },
    {
      name: 'Medical',
      services: [
        { title: 'Doctor on Call', icon: '👨‍⚕️', link: '/doctor' },
        { title: 'Medicine Delivery', icon: '💊', link: '/delivery' },
      ],
    },
    {
      name: 'Transport & Delivery',
      services: [
        { title: 'Driver', icon: '🚙', link: '/driver' },
        { title: 'Courier', icon: '📦', link: '/courier' },
        { title: 'Vehicle Wash/Repair', icon: '🧽', link: '/vehicle' },
      ],
    },
    {
      name: 'Education & Utilities',
      services: [
        { title: 'Home Tutor', icon: '✏️', link: '/tutor' },
        { title: 'Utilities', icon: '💡', link: '/utilities' },
      ],
    },
    {
      name: 'Community & Bills',
      services: [
        { title: 'Bill Payments', icon: '💳', link: '/bill-payment' },
        { title: 'Apartment Issues', icon: '🏢', link: '/apartment-issues' },
        { title: 'Visitor Management', icon: '👥', link: '/visitor' },
      ],
    },
  ];

  const currentCategory = serviceCategories.find(category => category.name === activeTab);

  return (
    <div className="pt-20 px-4 md:px-12 relative">
      {/* Hero Section */}
      <section
        className="relative text-center mb-10 rounded-xl overflow-hidden"
        style={{ backgroundImage: `url(${banner})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-white/70 backdrop-blur-sm"></div>

        {/* Content */}
        <div className="relative z-10 py-24 px-4">
          <motion.h1 
            className="text-4xl md:text-6xl font-bold text-blue-700"
            initial={{ opacity: 0, y: -50 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.6 }}
          >
            Welcome to EaseServe
          </motion.h1>
          <p className="mt-4 text-lg text-gray-800 max-w-xl mx-auto">
            Your one-stop solution for all apartment lifestyle services. From plumbing to bill payments — all in one place.
          </p>
          <Link to="/services">
            <button className="mt-6 px-6 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition">
              Explore Services
            </button>
          </Link>
        </div>
      </section>

      {/* Services Section with Tabs */}
      <section className="py-16 bg-gray-50" id="services">
        <div className="max-w-7xl mx-auto px-4">
          {/* Section Title */}
          <div className="flex justify-center mb-12">
            <div className=" text-3xl font-bold text-blue-700 border ">
               Major Services
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {serviceCategories.map((category) => (
              <button
                key={category.name}
                onClick={() => setActiveTab(category.name)}
                className={`px-5 py-3 font-medium rounded-md transition ${
                  activeTab === category.name
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-100'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {currentCategory.services.map((service, index) => (
              <Link to={service.link} key={index}>
                <div className="bg-white rounded-none shadow-sm border border-gray-200 p-4 cursor-pointer transition-colors hover:bg-gray-50 h-full flex flex-col items-center text-center">
                  <span className="text-3xl mb-2">{service.icon}</span>
                  <h3 className="text-sm font-medium text-gray-800">{service.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* The rest of your code remains exactly the same */}
      {/* About EaseServe */}
      <section className="mt-16 p-6 bg-white rounded-xl shadow-md border">
        <h2 className="text-3xl font-bold mb-4 text-center text-blue-700">About EaseServe</h2>
        <p className="text-gray-700 text-center max-w-3xl mx-auto leading-relaxed">
          EaseServe is your trusted partner for all in-apartment lifestyle services, providing everything from plumbing and repairs to doctor visits and utility payments. With a focus on convenience, safety, and verified professionals, we aim to simplify everyday living for residents across India.
        </p>
        <div className="mt-6 grid md:grid-cols-3 gap-6 text-center">
          <div className="bg-blue-50 p-4 rounded-lg shadow-sm">
            <h3 className="text-xl font-semibold text-blue-600">15+ Services</h3>
            <p className="text-gray-600 mt-2">All essential apartment services in one place.</p>
          </div>
          <div className="bg-blue-50 p-4 rounded-lg shadow-sm">
            <h3 className="text-xl font-semibold text-blue-600">Secure & Reliable</h3>
            <p className="text-gray-600 mt-2">Verified professionals with safety protocols.</p>
          </div>
          <div className="bg-blue-50 p-4 rounded-lg shadow-sm">
            <h3 className="text-xl font-semibold text-blue-600">24x7 Support</h3>
            <p className="text-gray-600 mt-2">We're here to help — anytime, anywhere.</p>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="mt-16">
        <h2 className="text-3xl font-bold text-center mb-8 text-blue-700">How It Works</h2>
        <div className="grid md:grid-cols-3 gap-8 text-center">
          <div className="bg-white shadow-md p-6 rounded-xl">
            <span className="text-4xl">📱</span>
            <h3 className="mt-4 text-xl font-semibold text-gray-800">Step 1</h3>
            <p className="text-gray-600">Choose a service and fill out the request form.</p>
          </div>
          <div className="bg-white shadow-md p-6 rounded-xl">
            <span className="text-4xl">🛠️</span>
            <h3 className="mt-4 text-xl font-semibold text-gray-800">Step 2</h3>
            <p className="text-gray-600">Our team contacts you & assigns a verified expert.</p>
          </div>
          <div className="bg-white shadow-md p-6 rounded-xl">
            <span className="text-4xl">✅</span>
            <h3 className="mt-4 text-xl font-semibold text-gray-800">Step 3</h3>
            <p className="text-gray-600">Service is completed and confirmation shared.</p>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="mt-16 bg-gray-100 p-8 rounded-xl">
        <h2 className="text-3xl font-bold text-center text-blue-700 mb-6">What Our Users Say</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-lg shadow">
            <p className="text-gray-700">"EaseServe made my life so much easier. Got a plumber within 20 minutes!"</p>
            <p className="mt-4 font-semibold text-blue-600">– Riya, Noida</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <p className="text-gray-700">"I didn't know paying bills could be this simple. Excellent interface."</p>
            <p className="mt-4 font-semibold text-blue-600">– Aman, Pune</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <p className="text-gray-700">"They have everything in one app. Doctors, maids, tutors — all verified."</p>
            <p className="mt-4 font-semibold text-blue-600">– Sneha, Bangalore</p>
          </div>
        </div>
      </section>

      {/* Slider Section */}
      <section className="mt-20 relative w-full overflow-hidden">
        <h2 className="text-3xl font-bold text-center text-blue-700 mb-8">Why Residents Love EaseServe</h2>
        <div className="flex gap-6 overflow-x-auto scroll-smooth pb-4 px-2 snap-x">
          {[slider1, feature1, community].map((img, i) => (
            <div key={i} className="min-w-[300px] md:min-w-[400px] lg:min-w-[500px] snap-center rounded-lg overflow-hidden shadow-lg">
              <img src={img} alt={`Slide ${i + 1}`} className="w-full h-64 object-cover" />
            </div>
          ))}
        </div>
      </section>

      {/* Feature Highlights */}
      <section className="mt-16">
        <h2 className="text-3xl font-bold text-center text-blue-700 mb-8">Key Highlights</h2>
        <div className="grid md:grid-cols-4 gap-6 text-center">
          <div className="bg-white p-6 rounded-lg shadow hover:shadow-md transition">
            <span className="text-4xl">🔐</span>
            <h3 className="text-xl font-semibold text-gray-800 mt-2">Secure Payment</h3>
            <p className="text-gray-600 text-sm mt-2">100% secure transactions with digital receipts.</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow hover:shadow-md transition">
            <span className="text-4xl">📍</span>
            <h3 className="text-xl font-semibold text-gray-800 mt-2">Real-time Tracking</h3>
            <p className="text-gray-600 text-sm mt-2">Track service providers in real-time.</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow hover:shadow-md transition">
            <span className="text-4xl">🧾</span>
            <h3 className="text-xl font-semibold text-gray-800 mt-2">Instant Invoice</h3>
            <p className="text-gray-600 text-sm mt-2">Get digital receipts for each service.</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow hover:shadow-md transition">
            <span className="text-4xl">📅</span>
            <h3 className="text-xl font-semibold text-gray-800 mt-2">Schedule Later</h3>
            <p className="text-gray-600 text-sm mt-2">Book now, get it done later at your time.</p>
          </div>
        </div>
      </section>

      {/* Blog / Latest Updates */}
      <section className="mt-20">
        <h2 className="text-3xl font-bold text-center text-blue-700 mb-6">Latest From Our Blog</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold text-blue-600">Smart Living Tips</h3>
            <p className="text-gray-600 text-sm mt-2">5 ways to save money on apartment services.</p>
            <a href="#" className="text-sm text-blue-500 mt-3 inline-block">Read More →</a>
          </div>
          <div className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold text-blue-600">EaseServe in 2025</h3>
            <p className="text-gray-600 text-sm mt-2">What's new and what's coming next!</p>
            <a href="#" className="text-sm text-blue-500 mt-3 inline-block">Read More →</a>
          </div>
          <div className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold text-blue-600">Top Requested Services</h3>
            <p className="text-gray-600 text-sm mt-2">Insights from 1000+ apartment users.</p>
            <a href="#" className="text-sm text-blue-500 mt-3 inline-block">Read More →</a>
          </div>
        </div>
      </section>

      {/* Community Section */}
      <section className="mt-20 grid md:grid-cols-2 items-center gap-8">
        <div>
          <h2 className="text-3xl font-bold text-blue-700 mb-4">Connecting Residents Seamlessly</h2>
          <p className="text-gray-600 leading-relaxed">
            EaseServe helps you stay connected with your community. Raise issues, track bills, manage visitors, and more—all in one place.
          </p>
          <Link to="/services">
            <button className="mt-6 px-6 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition">
              Explore Now
            </button>
          </Link>
        </div>
        <div>
          <img src={community} alt="Community" className="w-full rounded-lg shadow" />
        </div>
      </section>

      {/* Final CTA */}
      <section className="mt-20 relative">
        <img src={banner} alt="Join Banner" className="w-full h-72 object-cover rounded-lg shadow-md" />
        <div className="absolute inset-0 bg-black/40 rounded-lg flex flex-col items-center justify-center text-white text-center px-4">
          <h2 className="text-3xl font-bold">Join 50,000+ Happy Residents</h2>
          <p className="mt-2">Make your apartment life smarter and easier with EaseServe</p>
          <Link to="/services">
            <button className="mt-4 px-6 py-2 bg-white text-blue-600 rounded-full font-semibold hover:bg-gray-100 transition">
              Get Started
            </button>
          </Link>
        </div>
      </section>

      <section className="mt-16 text-center">
        <h2 className="text-3xl font-bold text-blue-700 mb-4">Community You Can Trust</h2>
        <img src={community} alt="Community" className="mx-auto w-3/4 rounded-lg shadow-md" />
        <p className="mt-4 text-gray-700 max-w-2xl mx-auto">
          EaseServe connects you to a reliable, safe and verified community of service professionals, ensuring you always get the best help.
        </p>
      </section>

      <section className="mt-16">
        <h2 className="text-3xl font-bold text-center text-blue-700 mb-8">Smart Features</h2>
        <div className="grid md:grid-cols-3 gap-6 text-center">
          <div className="bg-white p-6 rounded-lg shadow">
            <img src={feature1} alt="Feature 1" className="mx-auto w-32 h-32 mb-4" />
            <h3 className="text-xl font-semibold">Fast Booking</h3>
            <p className="text-gray-600 mt-2">Book any service in just 3 taps.</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <img src={feature2} alt="Feature 2" className="mx-auto w-32 h-32 mb-4" />
            <h3 className="text-xl font-semibold">Track Experts</h3>
            <p className="text-gray-600 mt-2">Know where your expert is in real time.</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <img src={feature3} alt="Feature 3" className="mx-auto w-32 h-32 mb-4" />
            <h3 className="text-xl font-semibold">Digital Billing</h3>
            <p className="text-gray-600 mt-2">Instant digital receipts for all services.</p>
          </div>
        </div>
      </section>

      <section className="mt-16">
        <h2 className="text-3xl font-bold text-center text-blue-700 mb-6">Explore in Action</h2>
        <div className="flex space-x-6 overflow-x-auto px-2 pb-4">
          <img src={slider1} alt="Slider 1" className="h-60 w-auto rounded-xl shadow" />
          <img src={slider2} alt="Slider 2" className="h-60 w-auto rounded-xl shadow" />
          <img src={slider3} alt="Slider 3" className="h-60 w-auto rounded-xl shadow" />
        </div>
      </section>

      {/* Call to Action */}
      <section className="mt-20 bg-blue-600 text-white text-center p-8 rounded-xl shadow-md">
        <h2 className="text-3xl font-bold">Ready to Simplify Your Apartment Life?</h2>
        <p className="mt-3 text-lg">Join thousands of users who trust EaseServe every day.</p>
        <Link to="/services">
          <button className="mt-6 px-6 py-3 bg-white text-blue-600 font-semibold rounded-full hover:bg-gray-100 transition">
            Get Started
          </button>
        </Link>
      </section>

      <section id="contact" className="py-20 bg-gray-100">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-blue-700 mb-10 text-center">📞 Contact Us</h2>

          <form className="bg-white shadow-md rounded-lg p-8 space-y-6">
            <div>
              <label className="block text-lg font-medium text-gray-700">Your Name</label>
              <input
                type="text"
                className="mt-1 block w-full border border-gray-300 px-4 py-3 rounded-md focus:ring-blue-500 focus:border-blue-500"
                placeholder="John Doe"
                required
              />
            </div>

            <div>
              <label className="block text-lg font-medium text-gray-700">Email</label>
              <input
                type="email"
                className="mt-1 block w-full border border-gray-300 px-4 py-3 rounded-md focus:ring-blue-500 focus:border-blue-500"
                placeholder="john@example.com"
                required
              />
            </div>

            <div>
              <label className="block text-lg font-medium text-gray-700">Message</label>
              <textarea
                rows="4"
                className="mt-1 block w-full border border-gray-300 px-4 py-3 rounded-md focus:ring-blue-500 focus:border-blue-500"
                placeholder="Your message here..."
                required
              ></textarea>
            </div>

            <div className="text-center">
              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-md shadow-lg transition duration-300"
              >
                Send Message
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Floating Chat Button */}
      <Link to="/contact-admin">
        <div className="fixed bottom-6 right-6 bg-blue-600 text-white p-4 rounded-full shadow-lg hover:bg-blue-700 transition cursor-pointer z-50">
          💬
        </div>
      </Link>
    </div>
  );
};

export default Home;