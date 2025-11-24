import React, { useState } from "react";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../firebase";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await addDoc(collection(db, "contacts"), form);
    alert("Message sent successfully!");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <div className="relative w-full h-[40vh]">
        <img
          src="/images/charity2.jpg" // replace with your own image
          alt="Contact SmileBridge"
          className="w-full h-full object-cover brightness-75 rounded-b-3xl"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white drop-shadow-lg">
            Contact Us
          </h1>
        </div>
      </div>

      {/* Contact Form Section */}
      <div className="max-w-3xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-blue-700 text-center mb-8">
          We’d Love to Hear From You
        </h2>

        <p className="text-lg text-gray-600 text-center mb-10 max-w-2xl mx-auto">
          Have a question, suggestion, or want to collaborate? Fill out the form
          below — our team at <strong>SmileBridge</strong> will get back to you
          shortly.
        </p>

        <form
          onSubmit={handleSubmit}
          className="bg-white p-8 rounded-2xl shadow-lg space-y-6"
        >
          <input
            type="text"
            placeholder="Full Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="border border-gray-300 p-3 w-full rounded-lg text-lg outline-blue-500"
            required
          />

          <input
            type="email"
            placeholder="Email Address"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="border border-gray-300 p-3 w-full rounded-lg text-lg outline-blue-500"
            required
          />

          <textarea
            placeholder="Write your message..."
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            className="border border-gray-300 p-3 w-full rounded-lg text-lg min-h-[150px] outline-blue-500"
            required
          />

          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 rounded-lg text-lg w-full font-semibold shadow-md transition hover:scale-[1.02]"
          >
            Send Message
          </button>
        </form>
      </div>

      {/* Contact Info Section */}
      <div className="bg-blue-700 text-white py-12 text-center">
        <h3 className="text-2xl font-bold mb-4">Reach Us Directly</h3>
        <p className="text-lg mb-1">📍 Mohali, Punjab, India</p>
        <p className="text-lg mb-1">📞 +91 98765 43210</p>
        <p className="text-lg">✉ contact@smilebridge.org</p>
      </div>
    </div>
  );
};

export default Contact;
