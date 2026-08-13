import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const AccountSettings = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: 'CH.SAI KRISHNA',
    email: 'saikrishna@example.com',
    phone: '+91 98765 43210',
    password: '',
    confirmPassword: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.password && formData.password !== formData.confirmPassword) {
      alert('New passwords do not match.');
      return;
    }
    alert(`Account details updated for ${formData.name}. ${formData.password ? '(Password change requested)' : ''}`);
    navigate('/profile');
  };

  return (
    <section className="py-16 lg:py-20 bg-gray-50 min-h-[calc(100vh-14rem)]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-12 section-heading">Account Information</h2>
        <div className="max-w-lg mx-auto bg-white p-8 rounded-lg shadow-lg">
          <Link to="/settings" className="text-sm text-pink-600 hover:underline mb-4 inline-block">
            <i className="fas fa-arrow-left mr-1"></i> Back to Settings
          </Link>
          
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
              <input
                type="email"
                value={formData.email}
                className="w-full p-2 border border-gray-300 rounded-md bg-gray-100 cursor-not-allowed"
                readOnly
              />
              <p className="text-xs text-gray-500 mt-1">Email cannot be changed here. Contact support if needed.</p>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500"
              />
            </div>
            
            <div className="border-t pt-5">
              <label className="block text-sm font-medium text-gray-700 mb-1">Change Password (Optional)</label>
              <input
                type="password"
                placeholder="Enter new password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500 mb-2"
              />
              <input
                type="password"
                placeholder="Confirm new password"
                value={formData.confirmPassword}
                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500"
              />
            </div>
            
            <button
              type="submit"
              className="w-full bg-pink-600 text-white px-6 py-3 rounded-lg hover:bg-pink-700 transition duration-300 font-semibold"
            >
              Save Changes
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default AccountSettings;

