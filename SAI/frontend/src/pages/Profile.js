import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';

const Profile = () => {
  const { user, userEmail } = useApp();
  const [userData, setUserData] = useState(user || {});

  useEffect(() => {
    // Get user data from localStorage if not in context
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser);
        setUserData(parsedUser);
      } catch (e) {
        // Fallback data
        setUserData({
          name: userEmail?.split('@')[0].replace(/[^a-zA-Z]/g, ' ').replace(/\b\w/g, l => l.toUpperCase()) || 'User',
          email: userEmail || '',
          phone: '',
          joinDate: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
        });
      }
    } else if (user) {
      setUserData(user);
    } else if (userEmail) {
      setUserData({
        name: userEmail.split('@')[0].replace(/[^a-zA-Z]/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
        email: userEmail,
        phone: '',
        joinDate: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
      });
    }
  }, [user, userEmail]);

  // Mock booking data - in real app, this would come from API
  const [bookings] = useState([
    {
      id: 1,
      venue: 'Royal Palace Hotel',
      date: 'October 25, 2024',
      guests: 500,
      location: 'Mumbai',
      status: 'Confirmed'
    }
  ]);

  const [savedVenues] = useState([
    {
      id: 1,
      name: 'Lakeside Manor',
      location: 'Bangalore'
    }
  ]);

  const stats = {
    bookings: bookings.length,
    saved: savedVenues.length,
    reviews: 8
  };

  return (
    <>
      <section className="relative bg-cover bg-center h-[30vh] flex items-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=1920&q=80')" }}>
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/40"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-2 font-['Playfair_Display',_serif] hero-text-shadow">
            My Profile
          </h1>
          <p className="text-white text-lg">Manage your account and bookings</p>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-gradient-to-b from-white to-gray-50 min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Profile Sidebar */}
              <div className="lg:col-span-1">
                <div className="bg-white rounded-2xl shadow-xl p-8 text-center border border-gray-100 sticky top-24">
                  <div className="relative inline-block mb-6">
                    <img
                      src={`https://ui-avatars.com/api/?name=${encodeURIComponent(userData.name || 'User')}&background=pink&color=white&size=128&bold=true`}
              alt="User Avatar"
                      className="w-32 h-32 rounded-full border-4 border-pink-300 shadow-lg object-cover mx-auto"
                    />
                    <button className="absolute bottom-2 right-2 bg-pink-600 text-white w-10 h-10 rounded-full flex items-center justify-center shadow-lg hover:bg-pink-700 transition-colors">
                      <i className="fas fa-camera text-sm"></i>
                    </button>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-1">{userData.name || 'User'}</h3>
                  <p className="text-gray-500 text-sm mb-2">{userData.email || userEmail}</p>
                  <div className="flex items-center justify-center text-yellow-400 mb-6">
                    {[...Array(5)].map((_, i) => (
                      <i key={i} className="fas fa-star text-sm"></i>
                    ))}
                  </div>
                  <div className="space-y-3">
              <Link
                to="/settings/account"
                      className="w-full bg-gradient-to-r from-pink-600 to-purple-600 text-white px-4 py-3 rounded-lg hover:from-pink-700 hover:to-purple-700 transition-all duration-300 font-semibold flex items-center justify-center shadow-lg transform hover:scale-105"
              >
                <i className="fas fa-edit mr-2"></i> Edit Profile
              </Link>
              <Link
                to="/settings"
                      className="w-full bg-gray-100 text-gray-700 px-4 py-3 rounded-lg hover:bg-gray-200 transition-all duration-300 font-semibold flex items-center justify-center border-2 border-gray-200"
                    >
                      <i className="fas fa-cog mr-2"></i> Settings
              </Link>
                  </div>
                  
                  <div className="mt-8 pt-8 border-t border-gray-200">
                    <div className="flex justify-around">
                      <div className="text-center">
                        <p className="text-2xl font-bold text-gray-800">{stats.bookings}</p>
                        <p className="text-xs text-gray-600">Bookings</p>
                      </div>
                      <div className="text-center">
                        <p className="text-2xl font-bold text-gray-800">{stats.saved}</p>
                        <p className="text-xs text-gray-600">Saved</p>
                      </div>
                      <div className="text-center">
                        <p className="text-2xl font-bold text-gray-800">{stats.reviews}</p>
                        <p className="text-xs text-gray-600">Reviews</p>
                      </div>
                    </div>
                  </div>
            </div>
          </div>
          
              {/* Main Content */}
              <div className="lg:col-span-2 space-y-6">
                {/* Account Details */}
                <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
                  <div className="flex items-center mb-6">
                    <div className="w-12 h-12 bg-gradient-to-r from-pink-600 to-purple-600 rounded-lg flex items-center justify-center mr-4">
                      <i className="fas fa-user text-white text-xl"></i>
                    </div>
                    <h4 className="text-2xl font-bold text-gray-800">Account Details</h4>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-center p-4 bg-gray-50 rounded-lg border border-gray-200">
                      <i className="fas fa-envelope text-pink-600 text-xl mr-4 w-8"></i>
                      <div>
                        <p className="text-xs text-gray-500 uppercase tracking-wide">Email</p>
                        <p className="text-gray-800 font-semibold">{userData.email || userEmail || 'Not set'}</p>
                      </div>
                    </div>
                    <div className="flex items-center p-4 bg-gray-50 rounded-lg border border-gray-200">
                      <i className="fas fa-phone text-pink-600 text-xl mr-4 w-8"></i>
                      <div>
                        <p className="text-xs text-gray-500 uppercase tracking-wide">Phone</p>
                        <p className="text-gray-800 font-semibold">{userData.phone || 'Not provided'}</p>
                      </div>
                    </div>
                    <div className="flex items-center p-4 bg-gray-50 rounded-lg border border-gray-200">
                      <i className="fas fa-map-marker-alt text-pink-600 text-xl mr-4 w-8"></i>
                      <div>
                        <p className="text-xs text-gray-500 uppercase tracking-wide">Location</p>
                        <p className="text-gray-800 font-semibold">{userData.location || 'Not set'}</p>
                      </div>
                    </div>
                    <div className="flex items-center p-4 bg-gray-50 rounded-lg border border-gray-200">
                      <i className="fas fa-calendar text-pink-600 text-xl mr-4 w-8"></i>
                      <div>
                        <p className="text-xs text-gray-500 uppercase tracking-wide">Member Since</p>
                        <p className="text-gray-800 font-semibold">{userData.joinDate || 'Recent'}</p>
              </div>
              </div>
              </div>
            </div>
            
                {/* Bookings & Activity */}
                <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center">
                      <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center mr-4">
                        <i className="fas fa-calendar-check text-white text-xl"></i>
                      </div>
                      <h4 className="text-2xl font-bold text-gray-800">My Bookings & Activity</h4>
                    </div>
                    <button className="text-pink-600 hover:text-pink-700 font-semibold text-sm">
                      View All <i className="fas fa-arrow-right ml-1"></i>
                    </button>
                  </div>
            <div className="space-y-4">
                    {bookings.length > 0 ? (
                      bookings.map((booking) => (
                        <div key={booking.id} className="bg-gradient-to-r from-pink-50 to-purple-50 p-6 rounded-xl border-2 border-pink-200 hover-card">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="flex items-center mb-2">
                                <span className="bg-green-500 text-white text-xs font-bold px-2 py-1 rounded-full mr-2">{booking.status}</span>
                                <p className="text-gray-700 font-bold text-lg">Wedding at {booking.venue}</p>
                              </div>
                              <p className="text-sm text-gray-600 mb-2"><i className="far fa-calendar mr-2"></i>Event Date: {booking.date}</p>
                              <p className="text-sm text-gray-600"><i className="fas fa-users mr-2"></i>{booking.guests} guests | <i className="fas fa-map-marker-alt mr-2"></i>{booking.location}</p>
                            </div>
                            <Link to="#" className="text-pink-600 hover:text-pink-700 font-semibold text-sm ml-4">
                              View <i className="fas fa-chevron-right"></i>
                            </Link>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="text-center py-8">
                        <i className="fas fa-calendar-times text-gray-300 text-4xl mb-3"></i>
                        <p className="text-gray-500">No bookings yet</p>
                      </div>
                    )}
                    
                    {savedVenues.length > 0 && (
                      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-xl border-2 border-blue-200 hover-card">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center mb-2">
                              <span className="bg-yellow-500 text-white text-xs font-bold px-2 py-1 rounded-full mr-2">Saved</span>
                              <p className="text-gray-700 font-bold text-lg">{savedVenues[0].name}</p>
                            </div>
                            <p className="text-sm text-gray-600">Venue saved for future reference</p>
                          </div>
                          <Link to={`/venue/${savedVenues[0].name}`} className="text-blue-600 hover:text-blue-700 font-semibold text-sm ml-4">
                            View <i className="fas fa-chevron-right"></i>
                          </Link>
                        </div>
                      </div>
                    )}
              </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    </>
  );
};

export default Profile;
