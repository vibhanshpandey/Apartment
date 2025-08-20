import { useState } from 'react';

export default function CourierForm() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    pickupAddress: '',
    deliveryAddress: '',
    parcel: '',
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
      const res = await fetch('http://localhost:5000/api/courier', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setSubmitted(true);
        setFormData({
          name: '',
          phone: '',
          pickupAddress: '',
          deliveryAddress: '',
          parcel: '',
        });
      } else {
        alert('❌ Submission failed');
      }
    } catch (err) {
      console.error('❌ Error submitting courier request:', err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {!submitted ? (
          <>
            {/* Form Card */}
            <div className="md:col-span-2 bg-white p-8 rounded-xl shadow-lg">
              <div className="text-center mb-10">
                <h1 className="text-4xl font-extrabold text-blue-700 mb-2">📦 Courier Pickup/Drop Request</h1>
                <p className="text-gray-600 text-lg">Schedule your courier pickup or delivery easily</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-lg font-medium text-gray-700">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm"
                    placeholder="John Doe"
                    required
                  />
                </div>

                <div>
                  <label className="block text-lg font-medium text-gray-700">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm"
                    placeholder="9876543210"
                    required
                  />
                </div>

                <div>
                  <label className="block text-lg font-medium text-gray-700">Pickup Address</label>
                  <textarea
                    name="pickupAddress"
                    value={formData.pickupAddress}
                    onChange={handleChange}
                    rows="2"
                    className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm"
                    placeholder="Flat No., Building, Area, City"
                    required
                  ></textarea>
                </div>

                <div>
                  <label className="block text-lg font-medium text-gray-700">Delivery Address</label>
                  <textarea
                    name="deliveryAddress"
                    value={formData.deliveryAddress}
                    onChange={handleChange}
                    rows="2"
                    className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm"
                    placeholder="Receiver’s Address"
                    required
                  ></textarea>
                </div>

                <div>
                  <label className="block text-lg font-medium text-gray-700">Parcel Description</label>
                  <input
                    type="text"
                    name="parcel"
                    value={formData.parcel}
                    onChange={handleChange}
                    className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm"
                    placeholder="e.g., Documents, Small Box"
                    required
                  />
                </div>

                <div className="bg-blue-50 border-l-4 border-blue-600 p-4 rounded-md shadow-sm">
                  <h4 className="font-semibold text-blue-700 text-lg mb-1">🕒 Pickup within 1–2 hours</h4>
                  <p className="text-sm text-gray-600">💰 Charges: ₹50 – ₹200 based on distance & parcel size</p>
                </div>

                <div className="text-center">
                  <button
                    type="submit"
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-md transition duration-300 shadow-lg"
                  >
                    Book Courier Service
                  </button>
                </div>
              </form>
            </div>

            {/* Sidebar */}
            <div className="bg-white p-6 rounded-xl shadow-md space-y-4 h-fit">
              <h3 className="text-2xl font-bold text-blue-700">🚚 Courier Tips</h3>
              <ul className="text-gray-700 list-disc pl-5 text-sm space-y-2">
                <li>Seal your package properly.</li>
                <li>Label fragile items clearly.</li>
                <li>Ensure accurate delivery address and phone number.</li>
                <li>Cash on Delivery (COD) option available if requested.</li>
              </ul>
              <hr className="my-4" />
              <p className="text-sm text-gray-500">
                For urgent dispatches, call: <span className="text-blue-600 font-medium">+91 98765 43210</span>
              </p>
            </div>
          </>
        ) : (
          <div className="col-span-3 text-center shadow-lg p-10 rounded-xl bg-green-50 border-l-4 border-green-500">
            <h2 className="text-2xl font-bold text-green-700 mb-2">✅ Request Submitted!</h2>
            <p className="text-gray-700 text-lg">
              Your courier request has been placed. Our agent will contact you soon.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
