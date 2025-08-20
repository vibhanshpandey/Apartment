import { useState } from 'react';

export default function LaundryForm() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    description: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:5000/api/laundry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (res.ok) setSubmitted(true);
    } catch (err) {
      console.error('Error submitting laundry request:', err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {!submitted ? (
          <>
            {/* Form Card */}
            <div className="md:col-span-2 bg-white p-8 rounded-xl shadow-lg">
              {/* Heading */}
              <div className="text-center mb-10">
                <h1 className="text-4xl font-extrabold text-blue-700 mb-2">👔 Laundry & Ironing Request</h1>
                <p className="text-gray-600 text-lg">Book pickup for laundry & ironing service at your doorstep</p>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-lg font-medium text-gray-700">Full Name</label>
                  <input
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    type="text"
                    className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                    placeholder="John Doe"
                    required
                  />
                </div>

                <div>
                  <label className="block text-lg font-medium text-gray-700">Phone Number</label>
                  <input
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    type="tel"
                    className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                    placeholder="9876543210"
                    required
                  />
                </div>

                <div>
                  <label className="block text-lg font-medium text-gray-700">Pickup Address</label>
                  <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    rows="2"
                    className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Flat No., Building, Area, City"
                    required
                  />
                </div>

                <div>
                  <label className="block text-lg font-medium text-gray-700">Service Description</label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    rows="3"
                    className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                    placeholder="e.g., 10 shirts, 5 trousers, steam ironing only"
                    required
                  />
                </div>

                {/* Estimated Time & Pricing */}
                <div className="bg-blue-50 border-l-4 border-blue-600 p-4 rounded-md shadow-sm">
                  <h4 className="font-semibold text-blue-700 text-lg mb-1">🕒 Estimated Time: 24–48 hours</h4>
                  <p className="text-sm text-gray-600">💰 Approx. Charges: ₹10 – ₹30 per item (depending on type)</p>
                </div>

                {/* Submit */}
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
              <h3 className="text-2xl font-bold text-blue-700">🧺 Laundry Tips</h3>
              <ul className="text-gray-700 list-disc pl-5 text-sm space-y-2">
                <li>Separate delicate and heavy items before pickup.</li>
                <li>Mention any stain or fabric care instructions clearly.</li>
                <li>Pack clothes securely in a laundry bag.</li>
                <li>Ironing-only service available on request.</li>
              </ul>
              <hr className="my-4" />
              <p className="text-sm text-gray-500">
                Need quick pickup? Contact: <span className="text-blue-600 font-medium">+91 98765 43210</span>
              </p>
            </div>
          </>
        ) : (
          <div className="col-span-3 text-center shadow-lg p-10 rounded-xl bg-green-50 border-l-4 border-green-500">
            <h2 className="text-2xl font-bold text-green-700 mb-2">✅ Request Submitted!</h2>
            <p className="text-gray-700 text-lg">Our laundry team will contact you for pickup shortly.</p>
          </div>
        )}
      </div>
    </div>
  );
}
