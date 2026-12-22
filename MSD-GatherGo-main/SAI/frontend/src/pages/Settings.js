import React, { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { createAuthenticatedRequest, handleAuthError, setTokenInStorage, getTokenFromStorage } from '../utils/authUtils';
import { showToast } from '../utils/environment';
import { API_BASE, getProfileImageUrl, toSessionUser } from '../config/api';

const Settings = () => {
  const { user, setUser } = useApp();
  const [userData, setUserData] = useState(user || {});
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef(null);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const response = await createAuthenticatedRequest(`${API_BASE}/api/auth/me`);
        const data = await response.json();
        if (data.success && data.user) {
          setUserData(data.user);
          const token = getTokenFromStorage();
          if (token) {
            const sessionUser = toSessionUser(data.user);
            setTokenInStorage(token, sessionUser);
            setUser(sessionUser);
          }
        }
      } catch (error) {
        console.error('Error fetching user data:', error);
        handleAuthError(error);
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
          try {
            setUserData(JSON.parse(storedUser));
          } catch (e) {
            // ignore parse errors
          }
        }
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, [setUser]);

  const handleProfilePictureChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      showToast('Please select a valid image file', 'error');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      showToast('Image must be smaller than 5MB', 'error');
      return;
    }

    setUploading(true);
    try {
      const token = getTokenFromStorage();
      const formData = new FormData();
      formData.append('profilePicture', file);

      const response = await fetch(`${API_BASE}/api/users/profile-picture`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`
        },
        body: formData
      });

      const data = await response.json();

      if (data.success) {
        setUserData(data.user);
        const sessionUser = toSessionUser(data.user);
        setTokenInStorage(token, sessionUser);
        setUser(sessionUser);
        showToast('Profile picture updated successfully!', 'success');
      } else {
        showToast(data.error || 'Failed to upload profile picture', 'error');
      }
    } catch (error) {
      console.error('Upload error:', error);
      handleAuthError(error);
      showToast('Failed to upload profile picture. Please try again.', 'error');
    } finally {
      setUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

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
                  <div className="relative inline-block mb-6 group">
                    {loading ? (
                      <div className="w-24 h-24 rounded-full border-4 border-pink-300 shadow-lg mx-auto bg-gray-200 animate-pulse"></div>
                    ) : (
                      <>
                        <img
                          src={getProfileImageUrl(userData)}
                          alt="User Avatar"
                          className="w-24 h-24 rounded-full border-4 border-pink-300 shadow-lg object-cover mx-auto"
                        />
                        <button
                          type="button"
                          onClick={() => fileInputRef.current?.click()}
                          disabled={uploading}
                          className="absolute bottom-0 right-0 w-8 h-8 bg-pink-600 text-white rounded-full flex items-center justify-center shadow-lg hover:bg-pink-700 transition-colors disabled:opacity-50"
                          title="Upload profile picture"
                        >
                          {uploading ? (
                            <i className="fas fa-spinner fa-spin text-xs"></i>
                          ) : (
                            <i className="fas fa-camera text-xs"></i>
                          )}
                        </button>
                        <input
                          ref={fileInputRef}
                          type="file"
                          accept="image/jpeg,image/jpg,image/png,image/gif"
                          onChange={handleProfilePictureChange}
                          className="hidden"
                        />
                      </>
                    )}
                  </div>
                  {loading ? (
                    <>
                      <div className="h-7 bg-gray-200 rounded animate-pulse mb-2 mx-auto w-48"></div>
                      <div className="h-4 bg-gray-200 rounded animate-pulse mb-6 mx-auto w-56"></div>
                    </>
                  ) : (
                    <>
                      <h3 className="text-2xl font-bold text-gray-800 mb-1">{userData.name || 'User'}</h3>
                      <p className="text-gray-500 text-sm mb-2">{userData.email || ''}</p>
                      <p className="text-xs text-pink-600 mb-6">
                        <button
                          type="button"
                          onClick={() => fileInputRef.current?.click()}
                          disabled={uploading}
                          className="hover:underline disabled:opacity-50"
                        >
                          {uploading ? 'Uploading...' : 'Click camera icon to upload photo'}
                        </button>
                      </p>
                    </>
                  )}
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
