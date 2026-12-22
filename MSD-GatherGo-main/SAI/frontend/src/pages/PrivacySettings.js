import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { showToast } from '../utils/environment';

const PrivacySettings = () => {
  const [settings, setSettings] = useState({
    personalized: true,
    anonymized: false,
    twoFactor: false
  });

  const handleSave = () => {
    showToast('Privacy settings saved successfully!', 'success');
  };

  return (
    <section className="py-16 lg:py-20 bg-gray-50 min-h-[calc(100vh-14rem)]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-12 section-heading">Privacy & Security</h2>
        <div className="max-w-lg mx-auto bg-white p-8 rounded-lg shadow-lg space-y-6">
          <Link to="/settings" className="text-sm text-pink-600 hover:underline mb-4 inline-block">
            <i className="fas fa-arrow-left mr-1"></i> Back to Settings
          </Link>
          
          <div>
            <h4 className="font-semibold text-gray-800 mb-2">Data Sharing</h4>
            <label className="flex items-center space-x-3 cursor-pointer">
              <input
                type="checkbox"
                id="personalized"
                name="personalized"
                checked={settings.personalized}
                onChange={(e) => setSettings({ ...settings, personalized: e.target.checked })}
                className="form-checkbox h-5 w-5 text-pink-600 border-gray-300 rounded focus:ring-pink-500"
              />
              <span className="text-gray-700 text-sm">Allow personalized recommendations based on activity.</span>
            </label>
            <label className="flex items-center space-x-3 mt-2 cursor-pointer">
              <input
                type="checkbox"
                id="anonymized"
                name="anonymized"
                checked={settings.anonymized}
                onChange={(e) => setSettings({ ...settings, anonymized: e.target.checked })}
                className="form-checkbox h-5 w-5 text-pink-600 border-gray-300 rounded focus:ring-pink-500"
              />
              <span className="text-gray-700 text-sm">Share anonymized data for service improvement.</span>
            </label>
          </div>
          
          <div className="border-t pt-6">
            <h4 className="font-semibold text-gray-800 mb-2">Account Security</h4>
            <label className="flex items-center space-x-3 cursor-pointer">
              <input
                type="checkbox"
                id="twoFactor"
                name="twoFactor"
                checked={settings.twoFactor}
                onChange={(e) => setSettings({ ...settings, twoFactor: e.target.checked })}
                className="form-checkbox h-5 w-5 text-pink-600 border-gray-300 rounded focus:ring-pink-500"
              />
              <span className="text-gray-700 text-sm">Enable Two-Factor Authentication (2FA).</span>
            </label>
            <p className="text-xs text-gray-500 mt-1 ml-8">Requires phone number verification.</p>
          </div>
          
          <button
            onClick={handleSave}
            className="w-full bg-pink-600 text-white px-6 py-3 rounded-lg hover:bg-pink-700 transition duration-300 font-semibold mt-4"
          >
            Save Privacy Settings
          </button>
        </div>
      </div>
    </section>
  );
};

export default PrivacySettings;

