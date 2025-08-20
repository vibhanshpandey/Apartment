import { useState } from 'react';

export default function TutorForm() {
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
              {/* Heading */}
              <div className="text-center mb-10">
                <h1 className="text-4xl font-extrabold text-blue-700 mb-2">📚 Home Tutor Request</h1>
                <p className="text-gray-600 text-lg">Book a tutor for academic or skill-based learning</p>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-lg font-medium text-gray-700">Full Name</label>
                  <input
                    type="text"
                    className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                    placeholder="John Doe"
                    required
                  />
                </div>

                <div>
                  <label className="block text-lg font-medium text-gray-700">Phone Number</label>
                  <input
                    type="tel"
                    className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                    placeholder="9876543210"
                    required
                  />
                </div>

                <div>
                  <label className="block text-lg font-medium text-gray-700">Address</label>
                  <textarea
                    rows="2"
                    className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Flat No., Building, Area, City"
                    required
                  ></textarea>
                </div>

                <div>
                  <label className="block text-lg font-medium text-gray-700">Subject/Skill Required</label>
                  <input
                    type="text"
                    className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                    placeholder="e.g., Maths, Science, Yoga, Guitar"
                    required
                  />
                </div>

                <div>
                  <label className="block text-lg font-medium text-gray-700">Student's Class/Level</label>
                  <input
                    type="text"
                    className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                    placeholder="e.g., Class 5, Beginner, Advanced"
                    required
                  />
                </div>

                {/* Estimated Time & Pricing */}
                <div className="bg-blue-50 border-l-4 border-blue-600 p-4 rounded-md shadow-sm">
                  <h4 className="font-semibold text-blue-700 text-lg mb-1">🕒 Session Time: 45–90 mins</h4>
                  <p className="text-sm text-gray-600">💰 Approx. Charges: ₹300 – ₹700 per session</p>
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
              <h3 className="text-2xl font-bold text-blue-700">🎓 Learning Tips</h3>
              <ul className="text-gray-700 list-disc pl-5 text-sm space-y-2">
                <li>Clearly mention the subject and level.</li>
                <li>Ensure a quiet learning space at home.</li>
                <li>Share preferred time slots if any.</li>
                <li>We offer both academic & non-academic tutors.</li>
              </ul>
              <hr className="my-4" />
              <p className="text-sm text-gray-500">
                For support, contact us at: <span className="text-blue-600 font-medium">+91 98765 43210</span>
              </p>
            </div>
          </>
        ) : (
          <div className="col-span-3 text-center shadow-lg p-10 rounded-xl bg-green-50 border-l-4 border-green-500">
            <h2 className="text-2xl font-bold text-green-700 mb-2">✅ Request Submitted!</h2>
            <p className="text-gray-700 text-lg">Our tutor coordinator will connect with you soon.</p>
          </div>
        )}
      </div>
    </div>
  );
}
