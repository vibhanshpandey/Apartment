import { useState } from 'react';
import io from 'socket.io-client';

const socket = io('http://localhost:5000'); // change to your backend domain in prod

export default function PlumberServiceForm() {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = {
      name,
      phone,
      address,
      description,
      serviceType: 'Plumber',
    };

    try {
      const res = await fetch("http://localhost:5000/api/plumber", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setSubmitted(true);
        socket.emit("newServiceRequest", {
          name: formData.name,
          serviceType: "Plumber",
        });

        setName('');
        setPhone('');
        setAddress('');
        setDescription('');
      } else {
        alert("❌ Failed to submit request.");
      }
    } catch (err) {
      console.error("Error:", err);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-green-50 flex items-center justify-center p-8">
        <div className="bg-white p-10 rounded-xl shadow-xl text-center">
          <p className="text-green-600 font-semibold text-xl">
            ✅ Your request has been submitted! Our plumber will reach out shortly.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Form */}
        <div className="md:col-span-2 bg-white p-8 rounded-xl shadow-lg">
          <div className="text-center mb-10">
            <h1 className="text-4xl font-extrabold text-blue-700 mb-2">🚰 Plumber Service Request</h1>
            <p className="text-gray-600 text-lg">Fill in your details and issue below</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-lg font-medium text-gray-700">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                placeholder="John Doe"
                required
              />
            </div>

            <div>
              <label className="block text-lg font-medium text-gray-700">Phone Number</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                placeholder="9876543210"
                required
              />
            </div>

            <div>
              <label className="block text-lg font-medium text-gray-700">Address</label>
              <textarea
                rows="2"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                placeholder="Flat No., Building, Area, City"
                required
              ></textarea>
            </div>

            <div>
              <label className="block text-lg font-medium text-gray-700">Issue Description</label>
              <textarea
                rows="3"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                placeholder="e.g., Leakage under the sink or blocked pipe"
                required
              ></textarea>
            </div>

            <div className="bg-blue-50 border-l-4 border-blue-600 p-4 rounded-md shadow-sm">
              <h4 className="font-semibold text-blue-700 text-lg mb-1">🕒 Estimated Time: 30–60 mins</h4>
              <p className="text-sm text-gray-600">💰 Approx. Charges: ₹200 – ₹500 depending on issue</p>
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
          <h3 className="text-2xl font-bold text-blue-700">💡 Quick Tips</h3>
          <ul className="text-gray-700 list-disc pl-5 text-sm space-y-2">
            <li>Turn off the main water valve for heavy leaks.</li>
            <li>Keep the area clear for plumber access.</li>
            <li>Describe the issue clearly in the form.</li>
            <li>You can attach photos via WhatsApp after submission.</li>
          </ul>
          <hr className="my-4" />
          <p className="text-sm text-gray-500">
            For urgent support, contact: <span className="text-blue-600 font-medium">+91 98765 43210</span>
          </p>
        </div>
      </div>
    </div>
  );
}
