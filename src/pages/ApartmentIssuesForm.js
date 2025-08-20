import React, { useState } from 'react';

export default function ApartmentIssuesForm() {
  const [formData, setFormData] = useState({
    name: '',
    contact: '',
    flat: '',
    issueType: '',
    description: '',
    notes: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:5000/api/apartment-issues', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSubmitted(true);
        setError('');
        setFormData({
          name: '',
          contact: '',
          flat: '',
          issueType: '',
          description: '',
          notes: '',
        });
      } else {
        const data = await response.json();
        setError(data.message || 'Submission failed.');
      }
    } catch (err) {
      console.error('Error:', err);
      setError('Something went wrong. Please try again.');
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-xl shadow mt-10">
      <h2 className="text-2xl font-bold text-blue-800 mb-4">🏢 Report Apartment Issue</h2>

      {submitted && (
        <div className="bg-green-100 text-green-700 p-3 rounded mb-4">✅ Submitted successfully!</div>
      )}
      {error && (
        <div className="bg-red-100 text-red-700 p-3 rounded mb-4">❌ {error}</div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {[
          { label: "Full Name", name: "name" },
          { label: "Contact Number", name: "contact", type: "tel" },
          { label: "Flat / Apartment No.", name: "flat" },
        ].map(({ label, name, type = "text" }) => (
          <div key={name}>
            <label className="block font-semibold">{label}</label>
            <input
              type={type}
              name={name}
              value={formData[name]}
              onChange={handleChange}
              required
              className="w-full p-2 border border-gray-300 rounded"
            />
          </div>
        ))}

        <div>
          <label className="block font-semibold">Issue Type</label>
          <select
            name="issueType"
            value={formData.issueType}
            onChange={handleChange}
            required
            className="w-full p-2 border border-gray-300 rounded"
          >
            <option value="">-- Select --</option>
            <option value="Water Leakage">Water Leakage</option>
            <option value="Lift Not Working">Lift Not Working</option>
            <option value="Lighting Problem">Lighting Problem</option>
            <option value="Cleaning Issue">Cleaning Issue</option>
            <option value="Security Concern">Security Concern</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div>
          <label className="block font-semibold">Issue Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows={3}
            required
            className="w-full p-2 border border-gray-300 rounded"
          />
        </div>

        <div>
          <label className="block font-semibold">Additional Notes (optional)</label>
          <textarea
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            rows={2}
            className="w-full p-2 border border-gray-300 rounded"
          />
        </div>

        <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
          Submit Issue
        </button>
      </form>
    </div>
  );
}
