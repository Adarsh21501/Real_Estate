import React, { useState } from "react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Message Sent!\n\n${JSON.stringify(formData, null, 2)}`);
    setFormData({
      name: "",
      email: "",
      phone: "",
      message: "",
    });
  };

  return (
    <div className="w-full">
      {/* Hero Section */}
      <div
        className="relative h-[50vh] bg-cover bg-center flex items-center justify-center text-white"
        style={{
          backgroundImage:
            "url('https://images.pexels.com/photos/313782/pexels-photo-313782.jpeg')", // Modern city skyline
        }}
      >
        {/* Animated Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-blue-800/50 to-black/70 animate-pulse"></div>

        <div className="relative z-10 text-center px-6">
          <h1 className="text-5xl font-bold mb-4">Contact Us</h1>
          <p className="text-lg max-w-2xl mx-auto">
            Let’s talk about your dream property — we’re here to help.
          </p>
        </div>
      </div>

      {/* Contact Form Section */}
      <div className="bg-gray-100 py-16 px-6">
        <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-lg p-8">
          <h2 className="text-3xl font-bold mb-8 text-center text-gray-800">
            Send Us a Message
          </h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                className="border border-gray-300 rounded-lg p-3 w-full focus:outline-none focus:border-blue-500"
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                className="border border-gray-300 rounded-lg p-3 w-full focus:outline-none focus:border-blue-500"
                required
              />
              <input
                type="tel"
                name="phone"
                placeholder="Your Phone"
                value={formData.phone}
                onChange={handleChange}
                className="border border-gray-300 rounded-lg p-3 w-full focus:outline-none focus:border-blue-500"
                required
              />
            </div>

            <textarea
              name="message"
              placeholder="Your Message"
              value={formData.message}
              onChange={handleChange}
              rows="4"
              className="border border-gray-300 rounded-lg p-3 w-full focus:outline-none focus:border-blue-500"
              required
            ></textarea>

            <div className="text-center">
              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg text-lg font-semibold shadow-lg transition cursor-pointer"
              >
                Send Message
              </button>
            </div>
          </form>
        </div>

        {/* Contact Info */}
        <div className="max-w-4xl mx-auto mt-12 text-center">
          <h3 className="text-xl font-semibold mb-4">Our Office</h3>
          <p>123 Real Estate Avenue, City, State</p>
          <p>Email: info@dreamhomes.com</p>
          <p>Phone: +91 98765 43210</p>
        </div>
      </div>
    </div>
  );
}

export default Contact;
