// src/pages/About.js
export default function About() {
  return (
    <div className="min-h-screen bg-gray-50 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-blue-700 mb-4">🏢 About EaseServe</h1>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto">
            We are on a mission to make apartment living stress-free by providing on-demand household, medical, repair, and utility services—all from the comfort of your flat.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="bg-white p-8 rounded-xl shadow-md">
            <h2 className="text-2xl font-bold text-blue-600 mb-4">🚀 Our Mission</h2>
            <p className="text-gray-700 text-md">
              To connect residents with trusted service providers through a single platform, saving time, reducing effort, and enhancing daily life in apartments.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-md">
            <h2 className="text-2xl font-bold text-blue-600 mb-4">🤝 Why Choose Us</h2>
            <ul className="list-disc list-inside text-gray-700 space-y-2">
              <li>One-stop solution for all lifestyle services</li>
              <li>Instant booking & easy interface</li>
              <li>Trained & verified professionals</li>
              <li>Fast response with real-time tracking</li>
            </ul>
          </div>

          <div className="md:col-span-2 bg-blue-50 p-8 rounded-xl shadow-md text-center">
            <h2 className="text-2xl font-bold text-blue-700 mb-4">🌐 Join the EaseServe Family</h2>
            <p className="text-gray-700 max-w-2xl mx-auto">
              Whether you're a resident looking for quick help or a professional offering services—we bring everyone under one roof. Be part of the smarter way to live!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
