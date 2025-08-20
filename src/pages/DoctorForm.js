import { useState } from 'react';

export default function DoctorForm() {
  const [submitted, setSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    flat: '',
    contact: '',
    issue: '',
    preferredTime: '',
    date: ''
  });

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/api/doctor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });

      if (res.ok) {
        setSubmitted(true);
        setFormData({
          name: '',
          flat: '',
          contact: '',
          issue: '',
          preferredTime: '',
          date: ''
        });
      } else {
        console.error("❌ Failed to submit doctor form");
      }
    } catch (err) {
      console.error("❌ Error submitting doctor form:", err);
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
                <h1 className="text-4xl font-extrabold text-blue-700 mb-2">🩺 Doctor On Call</h1>
                <p className="text-gray-600 text-lg">Request a qualified doctor visit at your home</p>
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
                    className="mt-1 w-full px-4 py-3 border rounded-md shadow-sm"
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
                    className="mt-1 w-full px-4 py-3 border rounded-md shadow-sm"
                    placeholder="Flat 102, Tower B"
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
                    className="mt-1 w-full px-4 py-3 border rounded-md shadow-sm"
                    placeholder="9876543210"
                  />
                </div>

                <div>
                  <label className="block text-lg font-medium text-gray-700">Symptoms / Description</label>
                  <textarea
                    name="issue"
                    value={formData.issue}
                    onChange={handleChange}
                    required
                    className="mt-1 w-full px-4 py-3 border rounded-md shadow-sm"
                    placeholder="e.g., Fever, body pain, vomiting"
                    rows="3"
                  />
                </div>

                <div>
                  <label className="block text-lg font-medium text-gray-700">Preferred Visit Time</label>
                  <input
                    type="text"
                    name="preferredTime"
                    value={formData.preferredTime}
                    onChange={handleChange}
                    required
                    className="mt-1 w-full px-4 py-3 border rounded-md shadow-sm"
                    placeholder="Morning / Afternoon / Evening"
                  />
                </div>

                <div>
                  <label className="block text-lg font-medium text-gray-700">Preferred Date</label>
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    required
                    className="mt-1 w-full px-4 py-3 border rounded-md shadow-sm"
                  />
                </div>

                {/* Estimated Time & Pricing */}
                <div className="bg-blue-50 border-l-4 border-blue-600 p-4 rounded-md shadow-sm">
                  <h4 className="font-semibold text-blue-700 text-lg mb-1">🕒 Estimated Time: 30–90 mins</h4>
                  <p className="text-sm text-gray-600">
                    💰 Visit Charge: ₹300 – ₹700 depending on urgency and availability.
                  </p>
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
              <h3 className="text-2xl font-bold text-blue-700">🩺 Health Tips</h3>
              <ul className="text-gray-700 list-disc pl-5 text-sm space-y-2">
                <li>Keep basic medical history ready for the doctor.</li>
                <li>Note temperature and symptoms before the visit.</li>
                <li>Ensure patient is in a calm environment.</li>
                <li>Call helpline if symptoms worsen before arrival.</li>
              </ul>
              <hr className="my-4" />
              <p className="text-sm text-gray-500">
                24x7 Medical Helpdesk: <span className="text-blue-600 font-medium">+91 98765 43210</span>
              </p>
            </div>
          </>
        ) : (
          <div className="col-span-3 text-center shadow-lg p-10 rounded-xl bg-green-50 border-l-4 border-green-500">
            <h2 className="text-2xl font-bold text-green-700 mb-2">✅ Request Submitted!</h2>
            <p className="text-gray-700 text-lg">A doctor will contact you and visit shortly.</p>
          </div>
        )}
      </div>
    </div>
  );
}
