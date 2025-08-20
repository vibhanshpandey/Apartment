import { useState } from 'react';

export default function DriverForm() {
  const [submitted, setSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    flat: '',
    contact: '',
    bookingTime: '',
    destination: '',
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch('http://localhost:5000/api/driver', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setSubmitted(true);
        setFormData({
          name: '',
          flat: '',
          contact: '',
          bookingTime: '',
          destination: '',
        });
      } else {
        alert("❌ Submission failed");
      }
    } catch (err) {
      console.error("❌ Error submitting driver request:", err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {!submitted ? (
          <>
            {/* Form Section */}
            <div className="md:col-span-2 bg-white p-8 rounded-xl shadow-lg">
              <div className="text-center mb-10">
                <h1 className="text-4xl font-extrabold text-blue-700 mb-2">🚗 Driver & Cab Booking</h1>
                <p className="text-gray-600 text-lg">Book a driver or cab at your convenience</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-lg font-medium text-gray-700">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="mt-1 w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label className="block text-lg font-medium text-gray-700">Flat Number</label>
                  <input
                    type="text"
                    name="flat"
                    value={formData.flat}
                    onChange={handleChange}
                    required
                    className="mt-1 w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm"
                    placeholder="Flat 204, Tower A"
                  />
                </div>

                <div>
                  <label className="block text-lg font-medium text-gray-700">Contact Number</label>
                  <input
                    type="tel"
                    name="contact"
                    value={formData.contact}
                    onChange={handleChange}
                    required
                    className="mt-1 w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm"
                    placeholder="9876543210"
                  />
                </div>

                <div>
                  <label className="block text-lg font-medium text-gray-700">Booking Time</label>
                  <input
                    type="datetime-local"
                    name="bookingTime"
                    value={formData.bookingTime}
                    onChange={handleChange}
                    required
                    className="mt-1 w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm"
                  />
                </div>

                <div>
                  <label className="block text-lg font-medium text-gray-700">Destination</label>
                  <input
                    type="text"
                    name="destination"
                    value={formData.destination}
                    onChange={handleChange}
                    required
                    className="mt-1 w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm"
                    placeholder="Airport, Railway Station, etc."
                  />
                </div>

                {/* Estimated Time & Pricing */}
                <div className="bg-blue-50 border-l-4 border-blue-600 p-4 rounded-md shadow-sm">
                  <h4 className="font-semibold text-blue-700 text-lg mb-1">🕒 Estimated Arrival: 20–40 mins</h4>
                  <p className="text-sm text-gray-600">💰 Charges depend on destination & time</p>
                </div>

                {/* Submit Button */}
                <div className="text-center">
                  <button
                    type="submit"
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-md transition duration-300 shadow-lg"
                  >
                    Submit Request
                  </button>
                </div>
              </form>
            </div>

            {/* Sidebar */}
            <div className="bg-white p-6 rounded-xl shadow-md space-y-4 h-fit">
              <h3 className="text-2xl font-bold text-blue-700">🧭 Travel Tips</h3>
              <ul className="text-sm text-gray-700 list-disc pl-5 space-y-2">
                <li>Book in advance for early morning trips.</li>
                <li>Double-check pickup location & time.</li>
                <li>Senior citizens get priority booking.</li>
              </ul>
              <hr />
              <p className="text-sm text-gray-500">
                24x7 Driver Support: <span className="text-blue-600 font-medium">+91 98765 43210</span>
              </p>
            </div>
          </>
        ) : (
          <div className="col-span-3 text-center shadow-lg p-10 rounded-xl bg-green-50 border-l-4 border-green-500">
            <h2 className="text-2xl font-bold text-green-700 mb-2">✅ Booking Confirmed!</h2>
            <p className="text-gray-700 text-lg">A driver will contact you shortly.</p>
          </div>
        )}
      </div>
    </div>
  );
}
