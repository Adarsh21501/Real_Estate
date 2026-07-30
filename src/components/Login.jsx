import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const navigate = useNavigate(); // hook to redirect

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };
  

  // const handleSubmit = (e) => {
  //   e.preventDefault();
  //   alert(`Logged in!\n\n${JSON.stringify(formData, null, 2)}`);
  //   setFormData({ email: "", password: ""} );
  // };
   const handleSubmit = (e) => {
    e.preventDefault();

    // Simulate successful login
    localStorage.setItem("isLoggedIn", true); // save login state

    alert(`Logged in!\n\n${JSON.stringify(formData, null, 2)}`);
    setFormData({ email: "", password: "" });

    // Redirect to home page after login
    navigate("/home");
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center relative"
      style={{
        backgroundImage:
          "url('https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg')", // luxury real estate background
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Login Card */}
      <div className="relative z-10 bg-white/20 backdrop-blur-lg shadow-lg rounded-2xl p-8 w-full max-w-md border border-white/30">
        {/* Title */}
        <h1 className="text-3xl font-bold text-white mb-2 text-center drop-shadow-lg">
          DreamHomes Login
        </h1>
        <p className="text-white/90 text-center mb-8">
          Access your real estate dashboard
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            className="w-full p-3 rounded-lg bg-white/80 focus:outline-none focus:ring-2 focus:ring-yellow-400 text-gray-800 placeholder-gray-500"
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            className="w-full p-3 rounded-lg bg-white/80 focus:outline-none focus:ring-2 focus:ring-yellow-400 text-gray-800 placeholder-gray-500"
            required
          />
          <button
            type="submit"
            className="w-full py-3 rounded-lg bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-orange-500 hover:to-red-500 text-white font-semibold text-lg shadow-lg transition-all duration-300"
          >
            Login
          </button>
        </form>

        {/* Extra Links */}
        <div className="flex justify-between mt-6 text-sm text-white/90">
          <a href="forgot-password" className="hover:underline">
            Forgot Password?
          </a>
          <a href="create-account" className="hover:underline">
            Create Account
          </a>
        </div>
      </div>
    </div>
  );
}

export default Login;
