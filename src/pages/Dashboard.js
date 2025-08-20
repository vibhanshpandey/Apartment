import { useEffect, useState } from "react";
import io from "socket.io-client";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const socket = io("http://localhost:5000"); // Update to prod URL if needed

export default function Dashboard() {
  const [requests, setRequests] = useState({});
  const [expandedService, setExpandedService] = useState(null);
  const user = JSON.parse(localStorage.getItem("user")) || { name: "Admin" };

  const services = [
    { key: "plumber", label: "🚰 Plumber" },
    { key: "electrician", label: "💡 Electrician" },
    { key: "maid", label: "🧹 Maid" },
    { key: "carpenter", label: "🪚 Carpenter" },
    { key: "laundry", label: "🧺 Laundry" },
    { key: "doctor", label: "🩺 Doctor" },
    { key: "delivery", label: "📦 Delivery" },
    { key: "driver", label: "🚗 Driver" },
    { key: "courier", label: "📬 Courier" },
    { key: "vehicle", label: "🚙 Vehicle" },
    { key: "tutor", label: "📘 Tutor" },
    { key: "utilities", label: "🌐 Utilities" },
    { key: "apartment-issues", label: "🏢 Apartment Issues" },
    { key: "visitor", label: "🚪 Visitor" },
    { key: "bill-payments", label: "💸 Bill Payment" },
  ];

  const serviceFields = {
    plumber: [
      { label: "Phone", key: "phone", icon: "📞" },
      { label: "Address", key: "address", icon: "🏠" },
      { label: "Issue", key: "description", icon: "🛠️" },
    ],
    electrician: [
      { label: "Phone", key: "phone", icon: "📞" },
      { label: "Address", key: "address", icon: "🏠" },
      { label: "Description", key: "description", icon: "💡" },
    ],
    maid: [
    { label: "Flat No.", key: "flat", icon: "🏢" },
    { label: "Contact", key: "contact", icon: "📞" },
    { label: "Maid Type", key: "maidType", icon: "👩‍🍳" },
    { label: "Timings", key: "timings", icon: "⏰" },
  ],
  carpenter: [
    { label: "Flat Number", key: "flatNumber", icon: "🏢" },
    { label: "Phone", key: "phone", icon: "📞" },
    { label: "Issue", key: "issue", icon: "🪚" },
    { label: "Preferred Time", key: "preferredTime", icon: "⏰" },
  ],
  laundry: [
  { label: "Phone", key: "phone", icon: "📞" },
  { label: "Address", key: "address", icon: "🏠" },
  { label: "Description", key: "description", icon: "🧺" },
],
doctor: [
    { label: "Flat", key: "flat", icon: "🏠" },
    { label: "Contact", key: "contact", icon: "📞" },
    { label: "Symptoms", key: "issue", icon: "🤒" },
    { label: "Preferred Time", key: "preferredTime", icon: "🕒" },
    { label: "Preferred Date", key: "date", icon: "📅" },
  ],
  delivery: [
    { label: "Flat", key: "flat", icon: "🏠" },
    { label: "Contact", key: "contact", icon: "📞" },
    { label: "Items", key: "items", icon: "📦" },
    { label: "Type", key: "type", icon: "🛒" },
  ],
  driver: [
    { label: "Flat", key: "flat", icon: "🏠" },
    { label: "Contact", key: "contact", icon: "📞" },
    { label: "Booking Time", key: "bookingTime", icon: "🕒" },
    { label: "Destination", key: "destination", icon: "📍" },
  ],
  courier: [
  { label: "Name", key: "name", icon: "🧑" },
  { label: "Phone", key: "phone", icon: "📞" },
  { label: "Pickup Address", key: "pickupAddress", icon: "📦" },
  { label: "Delivery Address", key: "deliveryAddress", icon: "📍" },
  { label: "Parcel", key: "parcel", icon: "📄" },
],
vehicle: [
  { label: "Name", key: "name", icon: "🧑" },
  { label: "Flat Number", key: "flat", icon: "🏠" },
  { label: "Contact", key: "contact", icon: "📞" },
  { label: "Vehicle Type", key: "vehicleType", icon: "🚗" },
  { label: "Vehicle Number", key: "vehicleNumber", icon: "🔢" },
  { label: "Service Type", key: "serviceType", icon: "🛠️" },
  { label: "Notes", key: "notes", icon: "📝" },
  { label: "Submitted At", key: "submittedAt", icon: "⏰" },
],
tutor: [
  { label: "Name", key: "name", icon: "🧑" },
  { label: "Flat", key: "flat", icon: "🏠" },
  { label: "Tutor Type", key: "tutorType", icon: "📘" },
  { label: "Subject/Sport", key: "subjectOrSport", icon: "🎯" },
  { label: "Days", key: "days", icon: "📅" },
  { label: "Contact", key: "contact", icon: "📞" },
  { label: "Notes", key: "notes", icon: "📝" },
  { label: "Submitted At", key: "submittedAt", icon: "⏰" },
],
utilities: [
  { label: "Name", key: "name", icon: "🧑" },
  { label: "Flat", key: "flat", icon: "🏠" },
  { label: "Utility Type", key: "utilityType", icon: "⚡" },
  { label: "Issue", key: "issue", icon: "🛠️" },
  { label: "Urgency", key: "urgency", icon: "🚨" },
  { label: "Contact", key: "contact", icon: "📞" },
  { label: "Notes", key: "notes", icon: "📝" },
  { label: "Submitted At", key: "submittedAt", icon: "⏰" },
],
"apartment-issues": [
  { label: "Name", key: "name", icon: "🧑" },
  { label: "Contact", key: "contact", icon: "📞" },
  { label: "Flat", key: "flat", icon: "🏠" },
  { label: "Issue Type", key: "issueType", icon: "⚠️" },
  { label: "Description", key: "description", icon: "📝" },
  { label: "Notes", key: "notes", icon: "🗒️" },
],
"visitor": [
  { label: "Visitor Name", key: "visitorName", icon: "👤" },
  { label: "Flat Number", key: "flatNumber", icon: "🏠" },
  { label: "Resident Name", key: "residentName", icon: "🧑‍🤝‍🧑" },
  { label: "Phone", key: "phone", icon: "📞" },
  { label: "Purpose", key: "purpose", icon: "🎯" },
  { label: "Visit Time", key: "visitTime", icon: "⏱️" },
  { label: "Expected Exit", key: "expectedExit", icon: "🚪" },
],
billpayment: [
  { label: "Name", key: "name", icon: "👤" },
  { label: "Flat No", key: "flatNo", icon: "🏢" },
  { label: "Mobile Number", key: "mobileNumber", icon: "📱" },
  { label: "Bill Type", key: "billType", icon: "💡" },
  { label: "Amount", key: "amount", icon: "💰" },
  { label: "Date", key: "date", icon: "📅" },
  { label: "Notes", key: "notes", icon: "🗒️" },
],






    // Add more fields for other services as needed...
  };

  useEffect(() => {
    services.forEach(({ key }) => {
      fetch(`http://localhost:5000/api/${key}`)
        .then((res) => {
          if (!res.ok) throw new Error(`HTTP error ${res.status}`);
          return res.json();
        })
        .then((data) => {
          console.log(`✅ Fetched ${key} data:`, data);
          setRequests((prev) => ({ ...prev, [key]: data }));
        })
        .catch((err) => console.error(`❌ Failed to fetch ${key}:`, err));
    });
  }, []);

  useEffect(() => {
    socket.emit("admin-join");

    socket.on("receiveNotification", (data) => {
      toast.info(`📢 New ${data.serviceType} request from ${data.name}`);
    });

    return () => {
      socket.off("receiveNotification");
    };
  }, []);

  const updateStatus = async (type, id, newStatus) => {
    try {
      const res = await fetch(`http://localhost:5000/api/${type}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      if (!res.ok) throw new Error("Failed to update status");

      setRequests((prev) => ({
        ...prev,
        [type]: prev[type].map((req) =>
          req._id === id ? { ...req, status: newStatus } : req
        ),
      }));
    } catch (err) {
      console.error(`Error updating ${type} status`, err);
    }
  };

  const renderStatus = (status) => {
    const color =
      status === "Done"
        ? "green"
        : status === "In Progress"
        ? "yellow"
        : "red";
    return <span className={`text-${color}-600`}>{status || "Pending"}</span>;
  };

  const renderCard = (req, type, fields) => (
    <div
      key={req._id}
      className="bg-white border rounded-lg p-4 shadow hover:shadow-md"
    >
      <h3 className="font-bold text-blue-700 text-lg">{req.name}</h3>
      {fields?.map((f) => (
        <p key={f.key}>
          <strong>{f.icon} {f.label}:</strong> {req[f.key]}
        </p>
      ))}
      <p className="text-sm text-gray-400">
        Submitted:{" "}
        {new Date(req.createdAt || req.date).toLocaleString()}
      </p>
      <p>Status: {renderStatus(req.status)}</p>
      <div className="mt-2 flex gap-2">
        <button
          onClick={() => updateStatus(type, req._id, "In Progress")}
          className="bg-yellow-500 text-white px-3 py-1 rounded text-sm"
        >
          In Progress
        </button>
        <button
          onClick={() => updateStatus(type, req._id, "Done")}
          className="bg-green-600 text-white px-3 py-1 rounded text-sm"
        >
          Done
        </button>
      </div>
    </div>
  );

  return (
    <div className="bg-gray-100 py-10">
      <ToastContainer position="top-right" autoClose={4000} />
      <div className="max-w-7xl mx-auto px-4">
        <div className="bg-white rounded-xl shadow-xl p-6">
          <h1 className="text-3xl font-bold text-blue-700 mb-2">👨‍💼 Admin Dashboard</h1>
          <p className="mb-6">Welcome, <strong>{user?.name}</strong></p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => {
              const data = requests[service.key] || [];
              const counts = {
                total: data.length,
                pending: data.filter((r) => !r.status || r.status === "Pending").length,
                progress: data.filter((r) => r.status === "In Progress").length,
                done: data.filter((r) => r.status === "Done").length,
              };

              return (
                <div
                  key={service.key}
                  className="border rounded-xl p-5 shadow hover:shadow-lg transition bg-blue-50 cursor-pointer"
                  onClick={() =>
                    setExpandedService((prev) =>
                      prev === service.key ? null : service.key
                    )
                  }
                >
                  <h2 className="text-xl font-bold text-blue-800 mb-2">
                    {service.label}
                  </h2>
                  <p>📋 Total: {counts.total}</p>
                  <p>⏳ Pending: {counts.pending}</p>
                  <p>🚧 In Progress: {counts.progress}</p>
                  <p>✅ Done: {counts.done}</p>
                </div>
              );
            })}
          </div>

          {expandedService && (
            <div className="mt-10">
              <h3 className="text-2xl font-semibold mb-4 text-blue-700">
                {services.find((s) => s.key === expandedService)?.label} Requests
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {(requests[expandedService] || []).map((req) =>
                  renderCard(req, expandedService, serviceFields[expandedService])
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
