import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { setTokenInStorage } from '../utils/authUtils';

const EMAIL_REGEX = /^\S+@\S+\.\S+$/;

const showErrorToast = (message) => {
  const toast = document.createElement('div');
  toast.className = 'fixed top-4 right-4 bg-red-500 text-white px-6 py-3 rounded-lg shadow-lg z-50';
  toast.innerHTML = '<i class="fas fa-exclamation-circle mr-2"></i>' + message;
  document.body.appendChild(toast);
  setTimeout(() => document.body.removeChild(toast), 3000);
};

const showWarningToast = (message) => {
  const toast = document.createElement('div');
  toast.className = 'fixed top-4 right-4 bg-yellow-500 text-white px-6 py-3 rounded-lg shadow-lg z-50';
  toast.innerHTML = '<i class="fas fa-exclamation-triangle mr-2"></i>' + message;
  document.body.appendChild(toast);
  setTimeout(() => document.body.removeChild(toast), 3000);
};

const Signup = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    phoneNumber: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);
  const navigate = useNavigate();
  const { login } = useApp();

  // Phone number validation function
  const validatePhoneNumber = (phone) => {
    // Remove any non-digit characters
    const cleanPhone = phone.replace(/\D/g, '');
    // Check if it's exactly 10 digits and starts with 6, 7, 8, or 9
    const phoneRegex = /^[6-9]\d{9}$/;
    return phoneRegex.test(cleanPhone);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    console.log('Input changed:', name, value); // Debug log
    
    // Special handling for phone number
    if (name === 'phoneNumber') {
      // Only allow digits
      const digitsOnly = value.replace(/\D/g, '');
      // Limit to 10 digits
      const maxLength10 = digitsOnly.slice(0, 10);
      setFormData(prev => ({
        ...prev,
        [name]: maxLength10
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const trimmedFullName = formData.fullName.trim();
    const trimmedEmail = formData.email.trim();

    if (!trimmedFullName) {
      showErrorToast('Full name is required.');
      return;
    }

    if (!trimmedEmail) {
      showErrorToast('Email is required.');
      return;
    }

    if (!EMAIL_REGEX.test(trimmedEmail)) {
      showErrorToast('incorrect email, please enter valid email');
      return;
    }

    if (!formData.password) {
      showErrorToast('Password is required.');
      return;
    }

    if (formData.password.length < 6) {
      showErrorToast('Password must be at least 6 characters long');
      return;
    }

    if (!formData.confirmPassword) {
      showErrorToast('Confirm password is required.');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      showErrorToast('Passwords do not match!');
      return;
    }

    if (!formData.phoneNumber.trim()) {
      showErrorToast('Phone number is required.');
      return;
    }

    if (!validatePhoneNumber(formData.phoneNumber)) {
      showErrorToast('Please enter a valid 10-digit phone number starting with 6, 7, 8, or 9');
      return;
    }

    if (!acceptTerms) {
      showWarningToast('Please accept the terms and conditions');
      return;
    }

    try {
      // Normalize email to lowercase for consistency
      const normalizedEmail = trimmedEmail.toLowerCase();
      
      // Add timeout to the fetch request
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 10000); // 10 second timeout

      const response = await fetch('http://localhost:5002/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.fullName,
          email: normalizedEmail,
          password: formData.password,
          phone: formData.phoneNumber
        }),
        signal: controller.signal
      });

      clearTimeout(timeoutId);

      // Check if response is ok
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      if (data.success) {
        // Store user data and token using auth utilities
        setTokenInStorage(data.token, data.user);
        login(normalizedEmail, data.user);
        
        // Show success toast
        const toast = document.createElement('div');
        toast.className = 'fixed top-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50';
        toast.innerHTML = `<i class="fas fa-check-circle mr-2"></i>Welcome to GatherGO, ${formData.fullName}! Your account has been created successfully.`;
        document.body.appendChild(toast);
        setTimeout(() => document.body.removeChild(toast), 3000);
        
        navigate('/home');
      } else {
        showErrorToast(data.error || 'Registration failed. Please try again.');
      }
    } catch (error) {
      console.error('Registration error:', error);
      
      let errorMessage = 'Network error. Please check your connection and try again.';
      
      if (error.name === 'AbortError') {
        errorMessage = 'Request timed out. Please try again.';
      } else if (error.message.includes('Failed to fetch')) {
        errorMessage = 'Unable to connect to server. Please check if the backend is running.';
      } else if (error.message.includes('CORS')) {
        errorMessage = 'CORS error. Please check server configuration.';
      } else if (error.message && !error.message.includes('Network')) {
        errorMessage = error.message;
      }
      
      showErrorToast(errorMessage);
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-50 via-purple-50 to-indigo-50 py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
      
      <div className="max-w-lg w-full relative z-10">
        <div className="bg-white/90 backdrop-blur-lg rounded-2xl shadow-2xl p-8 md:p-10 border border-white/20">
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">Create Your Account</h2>
            <p className="text-gray-500">Join us to start planning your perfect event</p>
          </div>
        
          <form className="space-y-5" onSubmit={handleSubmit} noValidate>
            <div>
              <label htmlFor="fullName" className="block text-sm font-semibold text-gray-700 mb-2">
                Full Name
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <i className="fas fa-user text-gray-400"></i>
                </div>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  value={formData.fullName}
                  onChange={handleChange}
                  className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all relative z-10"
                  placeholder="John Doe"
                  autoComplete="name"
                />
              </div>
            </div>
          
            <div>
              <label htmlFor="signupEmail" className="block text-sm font-semibold text-gray-700 mb-2">
                Email Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <i className="fas fa-envelope text-gray-400"></i>
                </div>
                <input
                  id="signupEmail"
                  name="email"
                  type="text"
                  autoComplete="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all relative z-10"
                  placeholder="your.email@example.com"
                />
              </div>
            </div>
          
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label htmlFor="signupPassword" className="block text-sm font-semibold text-gray-700 mb-2">
                  Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <i className="fas fa-lock text-gray-400"></i>
                  </div>
                  <input
                    id="signupPassword"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="new-password"
                    value={formData.password}
                    onChange={handleChange}
                    className="block w-full pl-10 pr-10 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all relative z-10"
                    placeholder="Min. 6 characters"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center"
                  >
                    <i className={`fas ${showPassword ? 'fa-eye-slash' : 'fa-eye'} text-gray-400 hover:text-pink-600`}></i>
                  </button>
                </div>
              </div>
            
              <div>
                <label htmlFor="confirmPassword" className="block text-sm font-semibold text-gray-700 mb-2">
                  Confirm Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <i className="fas fa-lock text-gray-400"></i>
                  </div>
                  <input
                    id="confirmPassword"
                    name="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    autoComplete="new-password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    className="block w-full pl-10 pr-10 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all relative z-10"
                    placeholder="Confirm password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center"
                  >
                    <i className={`fas ${showConfirmPassword ? 'fa-eye-slash' : 'fa-eye'} text-gray-400 hover:text-pink-600`}></i>
                  </button>
                </div>
              </div>
            </div>
          
            <div>
              <label htmlFor="phoneNumber" className="block text-sm font-semibold text-gray-700 mb-2">
                Phone Number
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <i className="fas fa-phone text-gray-400"></i>
                </div>
                <input
                  id="phoneNumber"
                  name="phoneNumber"
                  type="tel"
                  maxLength="10"
                  inputMode="numeric"
                  autoComplete="tel"
                  value={formData.phoneNumber}
                  onChange={handleChange}
                  className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all relative z-10"
                  placeholder="9876543210"
                />
              </div>
            </div>
          
            <div className="flex items-start">
              <input
                id="acceptTerms"
                name="acceptTerms"
                type="checkbox"
                checked={acceptTerms}
                onChange={(e) => setAcceptTerms(e.target.checked)}
                className="h-4 w-4 text-pink-600 focus:ring-pink-500 border-gray-300 rounded cursor-pointer mt-1"
              />
              <label htmlFor="acceptTerms" className="ml-2 block text-sm text-gray-700 cursor-pointer">
                I agree to the <button type="button" onClick={() => window.open('/terms', '_blank')} className="text-pink-600 hover:text-pink-700 font-semibold bg-transparent border-none cursor-pointer">Terms and Conditions</button> and <button type="button" onClick={() => window.open('/privacy', '_blank')} className="text-pink-600 hover:text-pink-700 font-semibold bg-transparent border-none cursor-pointer">Privacy Policy</button>
              </label>
            </div>
          
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-pink-600 to-purple-600 text-white py-3.5 px-4 rounded-lg font-semibold text-lg hover:from-pink-700 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500 transition-all duration-300 shadow-lg transform hover:scale-[1.02]"
            >
              <i className="fas fa-user-plus mr-2"></i>Create Account
            </button>
          </form>
          
          <div className="mt-8">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-white text-gray-500">Or sign up with</span>
              </div>
            </div>
            
            <div className="mt-6 grid grid-cols-2 gap-3">
              <button className="w-full inline-flex justify-center items-center py-2.5 px-4 border border-gray-300 rounded-lg shadow-sm bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
                <i className="fab fa-google text-red-500 mr-2"></i> Google
              </button>
              <button className="w-full inline-flex justify-center items-center py-2.5 px-4 border border-gray-300 rounded-lg shadow-sm bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
                <i className="fab fa-facebook text-blue-600 mr-2"></i> Facebook
              </button>
            </div>
          </div>
        
          <p className="mt-8 text-center text-sm text-gray-600">
            Already have an account?{' '}
            <Link to="/login" className="font-semibold text-pink-600 hover:text-pink-700 transition-colors">
              Sign in here
            </Link>
          </p>
          
          <p className="mt-4 text-center text-sm">
            <Link to="/" className="text-gray-500 hover:text-gray-700 transition-colors">
              <i className="fas fa-arrow-left mr-2"></i>Back to landing page
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Signup;
