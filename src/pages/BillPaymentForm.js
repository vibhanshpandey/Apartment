import { useState } from "react";

export default function BillPaymentForm() {
  const [formData, setFormData] = useState({
    name: "",
    flatNo: "",
    mobileNumber: "",
    billType: "",
    amount: "",
    date: "",
    notes: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/api/bill-payments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setSubmitted(true);
        setFormData({
          name: "",
          flatNo: "",
          mobileNumber: "",
          billType: "",
          amount: "",
          date: "",
          notes: "",
        });
        setError("");
      } else {
        const data = await res.json();
        setError(data.message || "Submission failed.");
      }
    } catch (err) {
      console.error(err);
      setError("Something went wrong. Try again later.");
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white shadow-md rounded-xl mt-10">
      {!submitted ? (
        <>
          <h2 className="text-3xl font-bold mb-4 text-blue-700">💳 Bill Payment Form</h2>
          {error && (
            <div className="bg-red-100 text-red-700 px-4 py-2 rounded mb-4">{error}</div>
          )}
          <form onSubmit={handleSubmit} className="space-y-4">
            <input name="name" value={formData.name} onChange={handleChange} required placeholder="Full Name" className="w-full border p-2 rounded" />
            <input name="flatNo" value={formData.flatNo} onChange={handleChange} required placeholder="Flat Number" className="w-full border p-2 rounded" />
            <input name="mobileNumber" value={formData.mobileNumber} onChange={handleChange} required placeholder="Mobile Number" className="w-full border p-2 rounded" />
            <select name="billType" value={formData.billType} onChange={handleChange} required className="w-full border p-2 rounded">
              <option value="">Select Bill Type</option>
              <option value="Electricity">Electricity</option>
              <option value="Water">Water</option>
              <option value="Gas">Gas</option>
              <option value="Internet">Internet</option>
              <option value="Other">Other</option>
            </select>
            <input type="number" name="amount" value={formData.amount} onChange={handleChange} required placeholder="Amount" className="w-full border p-2 rounded" />
            <input type="date" name="date" value={formData.date} onChange={handleChange} required className="w-full border p-2 rounded" />
            <textarea name="notes" value={formData.notes} onChange={handleChange} placeholder="Additional Notes (optional)" className="w-full border p-2 rounded" />
            <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">Submit</button>
          </form>
        </>
      ) : (
        <div className="text-center py-12">
          <h2 className="text-2xl font-bold text-green-600 mb-2">✅ Payment Request Submitted!</h2>
          <p className="text-gray-700">We'll process your bill soon.</p>
        </div>
      )}
    </div>
  );
}
