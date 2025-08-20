import { useState } from "react";

export default function ElectricianForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
    description: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    console.log("📤 Submitting form data:", formData);

    try {
      const res = await fetch("http://localhost:5000/api/electrician", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        const data = await res.json();
        console.log("✅ Response:", data);
        setSubmitted(true);
      } else {
        const errorData = await res.text();
        console.error("❌ Failed response:", errorData);
        alert("Failed to submit the form.");
      }
    } catch (err) {
      console.error("🚨 Network/server error:", err);
      alert("Server error. Check console.");
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">
      <div className="bg-white shadow-md rounded px-8 py-6 w-full max-w-lg">
        {!submitted ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            <h2 className="text-2xl font-bold text-center text-blue-600">Electrician Request</h2>

            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full border px-3 py-2 rounded"
            />

            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={handleChange}
              required
              className="w-full border px-3 py-2 rounded"
            />

            <textarea
              name="address"
              placeholder="Address"
              value={formData.address}
              onChange={handleChange}
              required
              className="w-full border px-3 py-2 rounded"
            />

            <textarea
              name="description"
              placeholder="Issue Description"
              value={formData.description}
              onChange={handleChange}
              required
              className="w-full border px-3 py-2 rounded"
            />

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
            >
              Submit Request
            </button>
          </form>
        ) : (
          <div className="text-center text-green-600 font-bold text-xl">
            ✅ Request Submitted!
          </div>
        )}
      </div>
    </div>
  );
}
