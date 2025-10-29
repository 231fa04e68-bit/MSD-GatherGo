import React from 'react';
import { Link } from 'react-router-dom';

const Settings = () => {
  return (
    <>
      <section className="relative bg-cover bg-center h-[30vh] flex items-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1920&q=80')" }}>
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/40"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-2 font-['Playfair_Display',_serif] hero-text-shadow">Settings Dashboard</h1>
          <p className="text-white text-lg">Manage your account preferences</p>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-gradient-to-b from-white to-gray-50 min-h-screen">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* User Profile Card */}
              <div className="lg:col-span-1">
                <div className="bg-white rounded-2xl shadow-xl p-8 text-center border border-gray-100 sticky top-24">
                  <div className="relative inline-block mb-6">
                    <img
                      src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&q=80"
                      alt="User Avatar"
                      className="w-24 h-24 rounded-full border-4 border-pink-300 shadow-lg object-cover mx-auto"
                    />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-1">CH.SAI KRISHNA</h3>
                  <p className="text-gray-500 text-sm mb-6">saikrishna@example.com</p>
                  <Link 
                    to="/profile" 
                    className="inline-flex items-center text-pink-600 hover:text-pink-700 font-semibold text-sm transition-colors"
                  >
                    View Full Profile <i className="fas fa-arrow-right ml-2"></i>
                  </Link>
                </div>
              </div>
              
              {/* Settings Options */}
              <div className="lg:col-span-2 space-y-4">
                <Link 
                  to="/settings/account" 
                  className="group p-6 bg-white rounded-2xl shadow-lg flex justify-between items-center border-2 border-gray-200 hover:border-pink-300 hover:shadow-xl transition-all duration-300 hover-card"
                >
                  <div className="flex items-center">
                    <div className="w-14 h-14 bg-gradient-to-r from-pink-600 to-purple-600 rounded-xl flex items-center justify-center mr-4 shadow-lg">
                      <i className="fas fa-user-edit text-white text-xl"></i>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-800 text-xl mb-1">Account Information</h4>
                      <p className="text-sm text-gray-600">Update name, email, phone, and password</p>
                    </div>
                  </div>
                  <i className="fas fa-chevron-right text-gray-400 group-hover:text-pink-600 transition-colors"></i>
                </Link>
                
                <Link 
                  to="/settings/privacy" 
                  className="group p-6 bg-white rounded-2xl shadow-lg flex justify-between items-center border-2 border-gray-200 hover:border-purple-300 hover:shadow-xl transition-all duration-300 hover-card"
                >
                  <div className="flex items-center">
                    <div className="w-14 h-14 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-xl flex items-center justify-center mr-4 shadow-lg">
                      <i className="fas fa-shield-alt text-white text-xl"></i>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-800 text-xl mb-1">Privacy & Security</h4>
                      <p className="text-sm text-gray-600">Manage data sharing and account security</p>
                    </div>
                  </div>
                  <i className="fas fa-chevron-right text-gray-400 group-hover:text-purple-600 transition-colors"></i>
                </Link>
                
                <Link 
                  to="/settings/help" 
                  className="group p-6 bg-white rounded-2xl shadow-lg flex justify-between items-center border-2 border-gray-200 hover:border-blue-300 hover:shadow-xl transition-all duration-300 hover-card"
                >
                  <div className="flex items-center">
                    <div className="w-14 h-14 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-xl flex items-center justify-center mr-4 shadow-lg">
                      <i className="fas fa-question-circle text-white text-xl"></i>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-800 text-xl mb-1">Help & Support</h4>
                      <p className="text-sm text-gray-600">Access FAQs or contact our support team</p>
                    </div>
                  </div>
                  <i className="fas fa-chevron-right text-gray-400 group-hover:text-blue-600 transition-colors"></i>
                </Link>
                
                <div className="p-6 bg-gradient-to-r from-gray-50 to-gray-100 rounded-2xl shadow-md flex justify-between items-center border-2 border-gray-200">
                  <div className="flex items-center">
                    <div className="w-14 h-14 bg-gray-400 rounded-xl flex items-center justify-center mr-4">
                      <i className="fas fa-bell text-white text-xl"></i>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-800 text-xl mb-1">Notifications</h4>
                      <p className="text-sm text-gray-600">Control email and app notifications</p>
                    </div>
                  </div>
                  <span className="text-xs bg-gray-300 text-gray-600 px-3 py-1 rounded-full font-semibold">Coming Soon</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Settings;
