import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { createAuthenticatedRequest, handleAuthError, setTokenInStorage, getTokenFromStorage } from '../utils/authUtils';
import { showToast } from '../utils/environment';
import { API_BASE, toSessionUser } from '../config/api';

const AccountSettings = () => {
  const navigate = useNavigate();
  const { setUser } = useApp();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    currentPassword: '',
    password: '',
    confirmPassword: ''
  });

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const response = await createAuthenticatedRequest(`${API_BASE}/api/auth/me`);
        const data = await response.json();
        if (data.success && data.user) {
          setFormData((prev) => ({
            ...prev,
            name: data.user.name || '',
            email: data.user.email || '',
            phone: data.user.phone || ''
          }));
        }
      } catch (error) {
        console.error('Error fetching user data:', error);
        handleAuthError(error);
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
          try {
            const parsed = JSON.parse(storedUser);
            setFormData((prev) => ({
              ...prev,
              name: parsed.name || '',
              email: parsed.email || '',
              phone: parsed.phone || ''
            }));
          } catch (e) {
            // ignore parse errors
          }
        }
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password && formData.password !== formData.confirmPassword) {
      showToast('New passwords do not match.', 'error');
      return;
    }

    if (formData.password && formData.password.length < 6) {
      showToast('New password must be at least 6 characters long.', 'error');
      return;
    }

    if (formData.password && !formData.currentPassword) {
      showToast('Please enter your current password to change it.', 'error');
      return;
    }

    setSaving(true);
    try {
      const profileResponse = await createAuthenticatedRequest(`${API_BASE}/api/users/profile`, {
        method: 'PUT',
        body: JSON.stringify({
          name: formData.name.trim(),
          phone: formData.phone.trim()
        })
      });

      const profileData = await profileResponse.json();

      if (!profileData.success) {
        showToast(profileData.error || 'Failed to update account details', 'error');
        return;
      }

      if (formData.password) {
        const passwordResponse = await createAuthenticatedRequest(`${API_BASE}/api/auth/change-password`, {
          method: 'PUT',
          body: JSON.stringify({
            currentPassword: formData.currentPassword,
            newPassword: formData.password
          })
        });

        const passwordData = await passwordResponse.json();

        if (!passwordData.success) {
          showToast(passwordData.error || 'Failed to change password', 'error');
          return;
        }
      }

      const token = getTokenFromStorage();
      const sessionUser = toSessionUser(profileData.user);
      setTokenInStorage(token, sessionUser);
      setUser(sessionUser);

      showToast(
        formData.password
          ? 'Account details and password updated successfully!'
          : 'Account details updated successfully!',
        'success'
      );
      navigate('/profile');
    } catch (error) {
      console.error('Save error:', error);
      handleAuthError(error);
      showToast('Failed to save changes. Please try again.', 'error');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <section className="py-16 lg:py-20 bg-gray-50 min-h-[calc(100vh-14rem)]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <i className="fas fa-spinner fa-spin text-pink-600 text-4xl mb-4"></i>
          <p className="text-gray-600">Loading account information...</p>
        </div>
      </section>
    );
  }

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
                required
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
              <p className="text-xs text-gray-500 mt-1">This is the email you used to sign up. Contact support to change it.</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="10-digit mobile number"
                className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500"
              />
            </div>

            <div className="border-t pt-5">
              <label className="block text-sm font-medium text-gray-700 mb-1">Change Password (Optional)</label>
              <input
                type="password"
                placeholder="Current password"
                value={formData.currentPassword}
                onChange={(e) => setFormData({ ...formData, currentPassword: e.target.value })}
                className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500 mb-2"
              />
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
              disabled={saving}
              className="w-full bg-pink-600 text-white px-6 py-3 rounded-lg hover:bg-pink-700 transition duration-300 font-semibold disabled:opacity-50"
            >
              {saving ? (
                <>
                  <i className="fas fa-spinner fa-spin mr-2"></i>Saving...
                </>
              ) : (
                'Save Changes'
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default AccountSettings;
