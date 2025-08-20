import { useState } from 'react';

export default function VehicleForm() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    flat: '',
    contact: '',
    vehicleType: '',
    vehicleNumber: '',
    serviceType: '',
    notes: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch('http://localhost:5000/api/vehicle', {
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
          vehicleType: '',
          vehicleNumber: '',
          serviceType: '',
          notes: '',
        });
      } else {
        alert('❌ Submission failed');
      }
    } catch (err) {
      console.error('❌ Error submitting vehicle service request:', err);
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
                <h1 className="text-4xl font-extrabold text-blue-700 mb-2">🧽 Vehicle Wash/Repair Request</h1>
                <p className="text-gray-600 text-lg">Fill in the details to schedule a vehicle service</p>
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
                    required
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
                    className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm"
                    required
                    placeholder="Flat 204, Tower A"
                  />
                </div>

                <div>
                  <label className="block text-lg font-medium text-gray-700">Contact</label>
                  <input
                    type="tel"
                    name="contact"
                    value={formData.contact}
                    onChange={handleChange}
                    className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm"
                    required
                    placeholder="9876543210"
                  />
                </div>

                <div>
                  <label className="block text-lg font-medium text-gray-700">Vehicle Type</label>
                  <input
                    type="text"
                    name="vehicleType"
                    value={formData.vehicleType}
                    onChange={handleChange}
                    className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm"
                    required
                    placeholder="Car / Bike / Auto"
                  />
                </div>

                <div>
                  <label className="block text-lg font-medium text-gray-700">Vehicle Number</label>
                  <input
                    type="text"
                    name="vehicleNumber"
                    value={formData.vehicleNumber}
                    onChange={handleChange}
                    className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm"
                    required
                    placeholder="MH12 AB 1234"
                  />
                </div>

                <div>
                  <label className="block text-lg font-medium text-gray-700">Service Type</label>
                  <select
                    name="serviceType"
                    value={formData.serviceType}
                    onChange={handleChange}
                    className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm"
                    required
                  >
                    <option value="">Select</option>
                    <option value="wash">Wash</option>
                    <option value="repair">Repair</option>
                    <option value="both">Both</option>
                  </select>
                </div>

                <div>
                  <label className="block text-lg font-medium text-gray-700">Additional Notes</label>
                  <textarea
                    name="notes"
                    value={formData.notes}
                    onChange={handleChange}
                    rows="3"
                    className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm"
                    placeholder="Any specific issues or instructions"
                  ></textarea>
                </div>

                {/* Estimate Note */}
                <div className="bg-blue-50 border-l-4 border-blue-600 p-4 rounded-md shadow-sm">
                  <h4 className="font-semibold text-blue-700 text-lg mb-1">🕒 Service Time: 1–3 hrs</h4>
                  <p className="text-sm text-gray-600">💰 Charges: ₹150 – ₹800 depending on service type</p>
                </div>

                {/* Submit */}
                <div className="text-center">
                  <button
                    type="submit"
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-md transition duration-300 shadow-lg"
                  >
                    Book Vehicle Service
                  </button>
                </div>
              </form>
            </div>

            {/* Sidebar */}
            <div className="bg-white p-6 rounded-xl shadow-md space-y-4 h-fit">
              <h3 className="text-2xl font-bold text-blue-700">🛠 Vehicle Tips</h3>
              <ul className="text-gray-700 list-disc pl-5 text-sm space-y-2">
                <li>Keep keys ready if pick-up is requested.</li>
                <li>Mention known issues clearly.</li>
                <li>Ensure vehicle is parked in an accessible spot.</li>
                <li>Provide water access (for wash).</li>
              </ul>
              <hr className="my-4" />
              <p className="text-sm text-gray-500">
                For urgent service, contact: <span className="text-blue-600 font-medium">+91 98765 43210</span>
              </p>
            </div>
          </>
        ) : (
          <div className="col-span-3 text-center shadow-lg p-10 rounded-xl bg-green-50 border-l-4 border-green-500">
            <h2 className="text-2xl font-bold text-green-700 mb-2">✅ Request Submitted!</h2>
            <p className="text-gray-700 text-lg">Our vehicle service team will contact you shortly.</p>
          </div>
        )}
      </div>
    </div>
  );
}
