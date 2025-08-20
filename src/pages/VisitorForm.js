import { useState } from 'react';

export default function VisitorForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setTimeout(() => setSubmitted(true), 1000);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {!submitted ? (
          <>
            {/* Form Card */}
            <div className="md:col-span-2 bg-white p-8 rounded-xl shadow-lg">
              <div className="text-center mb-10">
                <h1 className="text-4xl font-extrabold text-blue-700 mb-2">📋 Visitor Entry Request</h1>
                <p className="text-gray-600 text-lg">Fill in visitor details to request entry approval</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-lg font-medium text-gray-700">Your Name</label>
                  <input
                    type="text"
                    className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                    placeholder="John Resident"
                    required
                  />
                </div>

                <div>
                  <label className="block text-lg font-medium text-gray-700">Flat / Apartment No.</label>
                  <input
                    type="text"
                    className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                    placeholder="A-104"
                    required
                  />
                </div>

                <div>
                  <label className="block text-lg font-medium text-gray-700">Visitor Name</label>
                  <input
                    type="text"
                    className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Mr. Sharma"
                    required
                  />
                </div>

                <div>
                  <label className="block text-lg font-medium text-gray-700">Visitor Phone</label>
                  <input
                    type="tel"
                    className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                    placeholder="9876543210"
                    required
                  />
                </div>

                <div>
                  <label className="block text-lg font-medium text-gray-700">Purpose of Visit</label>
                  <textarea
                    rows="3"
                    className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                    placeholder="e.g., delivery, guest, maintenance"
                    required
                  ></textarea>
                </div>

                {/* Time Info */}
                <div className="bg-blue-50 border-l-4 border-blue-600 p-4 rounded-md shadow-sm">
                  <h4 className="font-semibold text-blue-700 text-lg mb-1">⏰ Visit Time: 10am – 8pm</h4>
                  <p className="text-sm text-gray-600">Approval may take 5–10 minutes during busy hours</p>
                </div>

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
              <h3 className="text-2xl font-bold text-blue-700">🚪 Visitor Guidelines</h3>
              <ul className="text-gray-700 list-disc pl-5 text-sm space-y-2">
                <li>Inform security before visitor arrival if possible.</li>
                <li>Provide accurate visitor details to avoid entry denial.</li>
                <li>Delivery agents must leave parcels at the gate if no approval.</li>
              </ul>
              <hr className="my-4" />
              <p className="text-sm text-gray-500">
                Helpline: <span className="text-blue-600 font-medium">+91 98765 43210</span>
              </p>
            </div>
          </>
        ) : (
          <div className="col-span-3 text-center bg-white py-20 px-6 rounded-xl shadow-lg">
            <h2 className="text-3xl font-bold text-green-600 mb-4">✅ Visitor Approved!</h2>
            <p className="text-gray-700 text-lg">
              Your visitor entry has been registered successfully.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
