import { useState } from 'react';

export default function MaidForm() {
  const [formData, setFormData] = useState({
    name: '',
    flat: '',
    contact: '',
    maidType: '',
    timings: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/api/maid", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setSubmitted(true);
      }
    } catch (err) {
      console.error("Error submitting maid request:", err);
    }
  };

  return (
    <div className="min-h-screen p-10">
      {!submitted ? (
        <form onSubmit={handleSubmit} className="space-y-4 bg-white shadow-lg p-6 rounded-lg max-w-xl mx-auto">
          <h2 className="text-2xl font-bold text-blue-700">Maid Request Form</h2>
          <input type="text" name="name" onChange={handleChange} required placeholder="Name" className="w-full p-2 border" />
          <input type="text" name="flat" onChange={handleChange} required placeholder="Flat Number" className="w-full p-2 border" />
          <input type="text" name="contact" onChange={handleChange} required placeholder="Phone" className="w-full p-2 border" />
          <select name="maidType" onChange={handleChange} required className="w-full p-2 border">
            <option value="">Select Type</option>
            <option value="part-time">Part-Time</option>
            <option value="full-time">Full-Time</option>
          </select>
          <input type="text" name="timings" onChange={handleChange} required placeholder="e.g., 9–11 AM" className="w-full p-2 border" />
          <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">Submit</button>
        </form>
      ) : (
        <div className="text-center text-green-600 text-xl">✅ Request Submitted Successfully!</div>
      )}
    </div>
  );
}
