import { useState } from 'react';

export default function CarpenterForm() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    flatNumber: '',
    phone: '',
    issue: '',
    preferredTime: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:5000/api/carpenter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setSubmitted(true);
      } else {
        alert('Failed to submit carpenter request.');
      }
    } catch (err) {
      console.error('Error submitting carpenter form:', err);
      alert('Server error.');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {!submitted ? (
          <>
            <div className="md:col-span-2 bg-white p-8 rounded-xl shadow-lg">
              <div className="text-center mb-10">
                <h1 className="text-4xl font-extrabold text-blue-700 mb-2">🪚 Carpenter Service Request</h1>
                <p className="text-gray-600 text-lg">Need furniture repair or custom work? Book now!</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-lg font-medium text-gray-700">Full Name</label>
                  <input
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    type="text"
                    className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md"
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
                    className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md"
                    placeholder="9876543210"
                    required
                  />
                </div>

                <div>
                  <label className="block text-lg font-medium text-gray-700">Flat Number</label>
                  <input
                    name="flatNumber"
                    value={formData.flatNumber}
                    onChange={handleChange}
                    type="text"
                    className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md"
                    placeholder="e.g., A-101"
                    required
                  />
                </div>

                <div>
                  <label className="block text-lg font-medium text-gray-700">Service Needed</label>
                  <textarea
                    name="issue"
                    value={formData.issue}
                    onChange={handleChange}
                    rows="3"
                    className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md"
                    placeholder="e.g., Fixing door hinge, making shelves"
                    required
                  />
                </div>

                <div>
                  <label className="block text-lg font-medium text-gray-700">Preferred Time</label>
                  <input
                    name="preferredTime"
                    value={formData.preferredTime}
                    onChange={handleChange}
                    type="text"
                    className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md"
                    placeholder="e.g., Morning 10–11 AM"
                  />
                </div>

                <div className="bg-blue-50 border-l-4 border-blue-600 p-4 rounded-md">
                  <h4 className="font-semibold text-blue-700 text-lg mb-1">🕒 Estimated Time: 1–3 hours</h4>
                  <p className="text-sm text-gray-600">💰 Charges: ₹300 – ₹1000</p>
                </div>

                <div className="text-center">
                  <button
                    type="submit"
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-md transition shadow-lg"
                  >
                    Submit Request
                  </button>
                </div>
              </form>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-md space-y-4 h-fit">
              <h3 className="text-2xl font-bold text-blue-700">🧰 Tips for Smooth Work</h3>
              <ul className="list-disc pl-5 text-sm space-y-2 text-gray-700">
                <li>Clear the area before work begins.</li>
                <li>Provide measurements for custom builds.</li>
                <li>Mention any deadlines or urgency.</li>
                <li>Ensure access to power supply if tools are used.</li>
              </ul>
            </div>
          </>
        ) : (
          <div className="col-span-3 text-center shadow-lg p-10 rounded-xl bg-green-50 border-l-4 border-green-500">
            <h2 className="text-2xl font-bold text-green-700 mb-2">✅ Request Submitted!</h2>
            <p className="text-gray-700 text-lg">Our carpenter will contact you shortly to discuss the task.</p>
          </div>
        )}
      </div>
    </div>
  );
}
