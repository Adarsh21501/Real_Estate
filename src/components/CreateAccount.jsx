import React, { useState, useEffect } from 'react';
import { Check, Mail, Phone, Lock, User, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function SignUpWithOTP() {
  const backgroundImages = [
    'https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg',
    'https://images.pexels.com/photos/259962/pexels-photo-259962.jpeg',
    'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg',
  ];

  const [bgIndex, setBgIndex] = useState(0);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    otp: '',
  });
  const [errors, setErrors] = useState({});
  const [otpSent, setOtpSent] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);
  const [generatedOtp, setGeneratedOtp] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setBgIndex((prev) => (prev + 1) % backgroundImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    let newErrors = {};
    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^[6-9]\d{9}$/.test(formData.phone)) {
      newErrors.phone = 'Enter a valid 10-digit phone number';
    }
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const sendOtp = () => {
    if (validateForm()) {
      setLoading(true);
      setTimeout(() => {
        const otp = Math.floor(100000 + Math.random() * 900000).toString();
        setGeneratedOtp(otp);
        setOtpSent(true);
        setLoading(false);
        console.log('Generated OTP:', otp);
        alert(`✅ OTP Sent Successfully!\n\n📧 Email: ${formData.email}\n📱 Phone: ${formData.phone}\n\n🔒 Your OTP: ${otp}\n\nPlease enter this code to verify your account.`);
      }, 1000);
    }
  };

  const verifyOtp = () => {
    if (!formData.otp.trim()) {
      setErrors({ ...errors, otp: 'Please enter OTP' });
      return;
    }
    
    if (formData.otp !== generatedOtp) {
      setErrors({ ...errors, otp: 'Invalid OTP, please try again' });
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setOtpVerified(true);
      setLoading(false);
    }, 1000);
  };

  const goToLogin = () => {
    // Reset form and go back to initial state (simulating login page)
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      password: '',
      confirmPassword: '',
      otp: '',
    });
    setOtpVerified(false);
    setOtpSent(false);
    setGeneratedOtp('');
    setErrors({});
    alert('✅ Redirecting to Login Page...\n\nYour account has been created successfully!\nYou can now login with your credentials.');
  };

  const resendOtp = () => {
    setLoading(true);
    setTimeout(() => {
      const otp = Math.floor(100000 + Math.random() * 900000).toString();
      setGeneratedOtp(otp);
      setFormData({ ...formData, otp: '' });
      setErrors({});
      setLoading(false);
      console.log('Resent OTP:', otp);
      alert(`✅ OTP Resent Successfully!\n\n📧 Email: ${formData.email}\n📱 Phone: ${formData.phone}\n\n🔒 Your New OTP: ${otp}\n\nPlease enter this code to verify your account.`);
    }, 1000);
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center transition-all duration-1000 p-4"
      style={{
        backgroundImage: `url('${backgroundImages[bgIndex]}')`,
      }}
    >
      <div
        className="p-8 rounded-2xl shadow-2xl w-full max-w-lg border border-gray-200 relative overflow-hidden"
        style={{
          backgroundImage: `url('${backgroundImages[bgIndex]}')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-black/50 backdrop-blur-md rounded-2xl"></div>

        <div className="relative z-10">
          <div className="flex justify-center mb-4">
            <div className="bg-white bg-opacity-20 p-4 rounded-full backdrop-blur-sm">
              <User size={40} className="text-white" />
            </div>
          </div>

          <h1 className="text-4xl font-bold mb-2 text-center text-white">
            Create Account
          </h1>
          <p className="text-center text-gray-200 mb-6">
            {otpSent ? 'Verify your identity' : 'Sign up to get started'}
          </p>

          {!otpVerified ? (
            <div className="space-y-4">
              {!otpSent ? (
                <>
                  <div className="flex space-x-4">
                    <div className="flex-1">
                      <div className="relative">
                        <User className="absolute left-3 top-3 text-gray-300" size={20} />
                        <input
                          type="text"
                          name="firstName"
                          placeholder="First Name"
                          value={formData.firstName}
                          onChange={handleChange}
                          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-transparent bg-white/10 text-white placeholder-gray-300 backdrop-blur-sm"
                        />
                      </div>
                      {errors.firstName && (
                        <p className="text-red-300 text-sm mt-1">{errors.firstName}</p>
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="relative">
                        <User className="absolute left-3 top-3 text-gray-300" size={20} />
                        <input
                          type="text"
                          name="lastName"
                          placeholder="Last Name"
                          value={formData.lastName}
                          onChange={handleChange}
                          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-transparent bg-white/10 text-white placeholder-gray-300 backdrop-blur-sm"
                        />
                      </div>
                      {errors.lastName && (
                        <p className="text-red-300 text-sm mt-1">{errors.lastName}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3 text-gray-300" size={20} />
                      <input
                        type="email"
                        name="email"
                        placeholder="Email Address"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-transparent bg-white/10 text-white placeholder-gray-300 backdrop-blur-sm"
                      />
                    </div>
                    {errors.email && (
                      <p className="text-red-300 text-sm mt-1">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <div className="relative">
                      <Phone className="absolute left-3 top-3 text-gray-300" size={20} />
                      <input
                        type="tel"
                        name="phone"
                        placeholder="Phone Number"
                        value={formData.phone}
                        onChange={handleChange}
                        maxLength="10"
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-transparent bg-white/10 text-white placeholder-gray-300 backdrop-blur-sm"
                      />
                    </div>
                    {errors.phone && (
                      <p className="text-red-300 text-sm mt-1">{errors.phone}</p>
                    )}
                  </div>

                  <div>
                    <div className="relative">
                      <Lock className="absolute left-3 top-3 text-gray-300" size={20} />
                      <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        value={formData.password}
                        onChange={handleChange}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-transparent bg-white/10 text-white placeholder-gray-300 backdrop-blur-sm"
                      />
                    </div>
                    {errors.password && (
                      <p className="text-red-300 text-sm mt-1">{errors.password}</p>
                    )}
                  </div>

                  <div>
                    <div className="relative">
                      <Lock className="absolute left-3 top-3 text-gray-300" size={20} />
                      <input
                        type="password"
                        name="confirmPassword"
                        placeholder="Confirm Password"
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-transparent bg-white/10 text-white placeholder-gray-300 backdrop-blur-sm"
                      />
                    </div>
                    {errors.confirmPassword && (
                      <p className="text-red-300 text-sm mt-1">{errors.confirmPassword}</p>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={sendOtp}
                    disabled={loading}
                    className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                  >
                    {loading ? 'Sending OTP...' : 'Send OTP'}
                  </button>
                </>
              ) : (
                <>
                  <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 mb-4">
                    <p className="text-white text-sm text-center">
                      OTP sent to <span className="font-semibold">{formData.email}</span> and <span className="font-semibold">{formData.phone}</span>
                    </p>
                  </div>

                  <div>
                    <div className="relative">
                      <Check className="absolute left-3 top-3 text-gray-300" size={20} />
                      <input
                        type="text"
                        name="otp"
                        placeholder="Enter 6-digit OTP"
                        value={formData.otp}
                        onChange={handleChange}
                        maxLength="6"
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-400 focus:border-transparent bg-white/10 text-white placeholder-gray-300 backdrop-blur-sm text-center text-2xl tracking-widest font-bold"
                      />
                    </div>
                    {errors.otp && (
                      <p className="text-red-300 text-sm mt-1">{errors.otp}</p>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={verifyOtp}
                    disabled={loading}
                    className="w-full py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-all font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                  >
                    {loading ? 'Verifying...' : (
                      <>
                        <CheckCircle size={20} />
                        Verify OTP
                      </>
                    )}
                  </button>

                  <div className="flex justify-between items-center mt-4">
                    <button
                      type="button"
                      onClick={resendOtp}
                      disabled={loading}
                      className="text-blue-300 hover:text-blue-100 font-semibold text-sm transition-colors disabled:opacity-50"
                    >
                      Resend OTP
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setOtpSent(false);
                        setFormData({ ...formData, otp: '' });
                        setErrors({});
                      }}
                      className="text-gray-300 hover:text-white font-semibold text-sm transition-colors"
                    >
                      ← Change Details
                    </button>
                  </div>
                </>
              )}
            </div>
          ) : (
            <div className="text-center text-white py-8">
              <div className="bg-green-500 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce">
                <CheckCircle size={48} className="text-white" />
              </div>
              <h2 className="text-2xl font-bold mb-2">Success!</h2>
              <p className="text-gray-200 mb-4">
                Account Created Successfully
              </p>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 mt-4">
                <p className="text-sm text-gray-200 mb-4">
                  Welcome, <span className="font-semibold">{formData.firstName} {formData.lastName}</span>!
                </p>
                <Link to="/login">
                <button
                  
                  className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all font-semibold shadow-lg hover:shadow-xl transform hover:scale-105"
                >
                  Go to Login
                </button>
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>

     
    </div>
  );
}
