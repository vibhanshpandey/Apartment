import { useState } from "react";

export default function DeliveryForm() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    contact: "",
    flat: "",
    items: "",
    type: ""
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/api/delivery", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });

      if (res.ok) {
        setSubmitted(true);
        setFormData({
          name: "",
          contact: "",
          flat: "",
          items: "",
          type: ""
        });
      } else {
        alert("Failed to submit delivery request.");
      }
    } catch (err) {
      console.error("❌ Error submitting delivery form:", err);
      alert("Server error");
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
                <h1 className="text-4xl font-extrabold text-blue-700 mb-2">💊 Medicine / Grocery Delivery</h1>
                <p className="text-gray-600 text-lg">Request essential items to be delivered at your doorstep</p>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-lg font-medium text-gray-700">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label className="block text-lg font-medium text-gray-700">Phone Number</label>
                  <input
                    type="tel"
                    name="contact"
                    value={formData.contact}
                    onChange={handleChange}
                    required
                    className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md"
                    placeholder="9876543210"
                  />
                </div>

                <div>
                  <label className="block text-lg font-medium text-gray-700">Delivery Address</label>
                  <input
                    type="text"
                    name="flat"
                    value={formData.flat}
                    onChange={handleChange}
                    required
                    className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md"
                    placeholder="Flat No., Building, Area, City"
                  />
                </div>

                <div>
                  <label className="block text-lg font-medium text-gray-700">Item Details</label>
                  <textarea
                    name="items"
                    value={formData.items}
                    onChange={handleChange}
                    rows="3"
                    required
                    className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md"
                    placeholder="e.g., Paracetamol, Bread, Milk, Sugar"
                  ></textarea>
                </div>

                <div>
                  <label className="block text-lg font-medium text-gray-700">Delivery Type</label>
                  <input
                    name="type"
                    value={formData.type}
                    onChange={handleChange}
                    type="text"
                    className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md"
                    placeholder="e.g., Urgent / Scheduled"
                  />
                </div>

                {/* Estimated Time & Pricing */}
                <div className="bg-blue-50 border-l-4 border-blue-600 p-4 rounded-md shadow-sm">
                  <h4 className="font-semibold text-blue-700 text-lg mb-1">🕒 Delivery Time: 45–90 mins</h4>
                  <p className="text-sm text-gray-600">
                    💰 Delivery Charges: ₹30 – ₹80 (free for senior citizens)
                  </p>
                </div>

                {/* Submit */}
                <div className="text-center">
                  <button
                    type="submit"
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-md transition duration-300 shadow-lg"
                  >
                    Submit Delivery Request
                  </button>
                </div>
              </form>
            </div>

            {/* Sidebar */}
            <div className="bg-white p-6 rounded-xl shadow-md space-y-4 h-fit">
              <h3 className="text-2xl font-bold text-blue-700">📦 Delivery Tips</h3>
              <ul className="text-gray-700 list-disc pl-5 text-sm space-y-2">
                <li>Clearly mention quantity & brand (if needed).</li>
                <li>Attach a prescription (via WhatsApp) for medicines if required.</li>
                <li>Ensure someone is available to collect the delivery.</li>
                <li>Use online payment methods for faster processing.</li>
              </ul>
              <hr className="my-4" />
              <p className="text-sm text-gray-500">
                Support Helpline: <span className="text-blue-600 font-medium">+91 98765 43210</span>
              </p>
            </div>
          </>
        ) : (
          <div className="col-span-3 text-center shadow-lg p-10 rounded-xl bg-green-50 border-l-4 border-green-500">
            <h2 className="text-2xl font-bold text-green-700 mb-2">✅ Request Received!</h2>
            <p className="text-gray-700 text-lg">Our delivery agent will contact you shortly.</p>
          </div>
        )}
      </div>
    </div>
  );
}
