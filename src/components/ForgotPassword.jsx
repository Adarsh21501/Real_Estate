import React, { useState, useEffect } from "react";
import { LockClosedIcon, CheckCircleIcon, KeyIcon } from "@heroicons/react/24/solid";

function ForgotPassword() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    contact: "",
    otp: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [timer, setTimer] = useState(0);

  useEffect(() => {
    let countdown;
    if (timer > 0) {
      countdown = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(countdown);
  }, [timer]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSendOTP = (e) => {
    e.preventDefault();
    alert(`OTP sent to ${formData.contact}`);
    setStep(2);
    setTimer(30);
  };

  const handleResendOTP = () => {
    alert(`OTP resent to ${formData.contact}`);
    setTimer(30);
  };

  const handleVerifyOTP = (e) => {
    e.preventDefault();
    if (formData.otp === "1234") {
      alert("OTP Verified!");
      setStep(3);
    } else {
      alert("Invalid OTP");
    }
  };

  const handleResetPassword = (e) => {
    e.preventDefault();
    if (formData.newPassword !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    alert("Password reset successfully!");
    setStep(1);
    setFormData({ contact: "", otp: "", newPassword: "", confirmPassword: "" });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-600 p-6">
      <div className="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-md transform transition-all duration-500 hover:scale-105">
        <div className="flex items-center justify-center mb-6">
          {step === 1 && <LockClosedIcon className="w-12 h-12 text-blue-600" />}
          {step === 2 && <KeyIcon className="w-12 h-12 text-green-600" />}
          {step === 3 && <CheckCircleIcon className="w-12 h-12 text-purple-600" />}
        </div>
        <h1 className="text-3xl font-bold text-center mb-6 text-gray-800">
          Forgot Password
        </h1>

        {/* Step 1: Contact */}
        {step === 1 && (
          <form onSubmit={handleSendOTP} className="space-y-4">
            <input
              type="text"
              name="contact"
              placeholder="Enter Email or Phone"
              value={formData.contact}
              onChange={handleChange}
              className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
              required
            />
            <button
              type="submit"
              className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 transition"
            >
              Send OTP
            </button>
          </form>
        )}

        {/* Step 2: OTP */}
        {step === 2 && (
          <form onSubmit={handleVerifyOTP} className="space-y-4">
            <input
              type="text"
              name="otp"
              placeholder="Enter OTP"
              value={formData.otp}
              onChange={handleChange}
              className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-green-400"
              required
            />
            <button
              type="submit"
              className="w-full bg-green-600 text-white p-3 rounded-lg hover:bg-green-700 transition"
            >
              Verify OTP
            </button>

            {timer > 0 ? (
              <p className="text-gray-500 text-center">
                Resend OTP in <span className="font-bold">{timer}s</span>
              </p>
            ) : (
              <button
                type="button"
                onClick={handleResendOTP}
                className="w-full bg-yellow-500 text-white p-3 rounded-lg hover:bg-yellow-600 transition"
              >
                Resend OTP
              </button>
            )}
          </form>
        )}

        {/* Step 3: Reset Password */}
        {step === 3 && (
          <form onSubmit={handleResetPassword} className="space-y-4">
            <input
              type="password"
              name="newPassword"
              placeholder="New Password"
              value={formData.newPassword}
              onChange={handleChange}
              className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-purple-400"
              required
            />
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              value={formData.confirmPassword}
              onChange={handleChange}
              className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-purple-400"
              required
            />
            <button
              type="submit"
              className="w-full bg-purple-600 text-white p-3 rounded-lg hover:bg-purple-700 transition"
            >
              Reset Password
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default ForgotPassword;
