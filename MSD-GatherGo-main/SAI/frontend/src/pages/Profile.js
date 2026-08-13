import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { createAuthenticatedRequest, handleAuthError, isTokenExpired, getTokenFromStorage } from '../utils/authUtils';
import { showToast, showConfirm } from '../utils/environment';

const Profile = () => {
  const { user, userEmail } = useApp();
  const [userData, setUserData] = useState(user || {});
  const [bookings, setBookings] = useState([]);
  const [payments, setPayments] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('bookings');

  const handleCancelBooking = async (bookingId) => {
    const confirmed = await showConfirm('Are you sure you want to cancel this booking?');
    if (!confirmed) {
      return;
    }

    try {
      const response = await createAuthenticatedRequest(`http://localhost:5002/api/bookings/${bookingId}/cancel`, {
        method: 'PATCH'
      });

      const data = await response.json();

      if (data.success) {
        showToast('Booking cancelled successfully', 'success');

        const bookingsResponse = await createAuthenticatedRequest('http://localhost:5002/api/bookings/my-bookings');
        const bookingsData = await bookingsResponse.json();
        if (bookingsData.success) {
          setBookings(bookingsData.bookings);
        }
      } else {
        showToast(data.error || 'Failed to cancel booking', 'error');
      }
    } catch (error) {
      console.error('Error cancelling booking:', error);
      handleAuthError(error);
      showToast('Failed to cancel booking. Please try again.', 'error');
    }
  };

  const handleCancelOrder = async (orderId) => {
    const confirmed = await showConfirm('Are you sure you want to cancel this order?');
    if (!confirmed) {
      return;
    }

    try {
      const response = await createAuthenticatedRequest(`http://localhost:5002/api/orders/${orderId}/cancel`, {
        method: 'PATCH'
      });

      const data = await response.json();

      if (data.success) {
        showToast('Order cancelled successfully', 'success');

        const ordersResponse = await createAuthenticatedRequest('http://localhost:5002/api/orders/my-orders');
        const ordersData = await ordersResponse.json();
        if (ordersData.success) {
          setOrders(ordersData.orders);
        }
      } else {
        showToast(data.message || data.error || 'Failed to cancel order', 'error');
      }
    } catch (error) {
      console.error('Error cancelling order:', error);
      handleAuthError(error);
      showToast('Failed to cancel order. Please try again.', 'error');
    }
  };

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

  // Fetch user bookings and payments
  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = getTokenFromStorage();
        
        if (!token) {
          setLoading(false);
          return;
        }

        // Check if token is expired
        if (isTokenExpired(token)) {
          handleAuthError(new Error('Token expired'));
          setLoading(false);
          return;
        }

        // Fetch orders (with auth)
        try {
          const ordersResponse = await createAuthenticatedRequest('http://localhost:5002/api/orders/my-orders');
          const ordersData = await ordersResponse.json();
          if (ordersData.success) {
            setOrders(ordersData.orders);
          }
        } catch (error) {
          console.error('Error fetching orders:', error);
          handleAuthError(error);
        }

        // Fetch bookings
        try {
          const bookingsResponse = await createAuthenticatedRequest('http://localhost:5002/api/bookings/my-bookings');
          const bookingsData = await bookingsResponse.json();
          if (bookingsData.success) {
            setBookings(bookingsData.bookings);
          }
        } catch (error) {
          console.error('Error fetching bookings:', error);
          handleAuthError(error);
        }

        // Fetch payments
        try {
          const paymentsResponse = await createAuthenticatedRequest('http://localhost:5002/api/payments/my-payments');
          const paymentsData = await paymentsResponse.json();
          if (paymentsData.success) {
            setPayments(paymentsData.payments);
          }
        } catch (error) {
          console.error('Error fetching payments:', error);
          handleAuthError(error);
        }

        // Fetch user details
        try {
          const userResponse = await createAuthenticatedRequest('http://localhost:5002/api/auth/me');
          const userData = await userResponse.json();
          if (userData.success) {
            setUserData(userData.user);
          }
        } catch (error) {
          console.error('Error fetching user data:', error);
          handleAuthError(error);
        }
      } catch (error) {
        console.error('Error in fetchData:', error);
        handleAuthError(error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const [savedVenues] = useState([
    {
      id: 1,
      name: 'Lakeside Manor',
      location: 'Bangalore'
    }
  ]);

  const stats = {
    bookings: bookings.length,
    payments: payments.length,
    orders: orders.length,
    saved: savedVenues.length,
    totalSpent: payments.reduce((sum, payment) => sum + payment.amount, 0) + orders.reduce((sum, order) => sum + order.totalAmount, 0)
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
                    <button 
                      className="absolute bottom-2 right-2 bg-pink-600 text-white w-10 h-10 rounded-full flex items-center justify-center shadow-lg hover:bg-pink-700 transition-colors"
                      title="Change profile picture"
                      aria-label="Change profile picture"
                    >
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
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                      <div className="text-center">
                        <div className="bg-gradient-to-r from-pink-500 to-purple-600 text-white text-2xl font-bold rounded-lg p-3 mb-2">
                          {stats.bookings}
                        </div>
                        <p className="text-gray-600 text-xs">Bookings</p>
                      </div>
                      <div className="text-center">
                        <div className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white text-2xl font-bold rounded-lg p-3 mb-2">
                          {stats.orders}
                        </div>
                        <p className="text-gray-600 text-xs">Orders</p>
                      </div>
                      <div className="text-center">
                        <div className="bg-gradient-to-r from-green-500 to-teal-600 text-white text-2xl font-bold rounded-lg p-3 mb-2">
                          {stats.payments}
                        </div>
                        <p className="text-gray-600 text-xs">Payments</p>
                      </div>
                      <div className="text-center">
                        <div className="bg-gradient-to-r from-yellow-500 to-orange-600 text-white text-2xl font-bold rounded-lg p-3 mb-2">
                          ₹{stats.totalSpent.toLocaleString()}
                        </div>
                        <p className="text-gray-600 text-xs">Total Spent</p>
                      </div>
                      <div className="text-center">
                        <div className="bg-gradient-to-r from-purple-500 to-pink-600 text-white text-2xl font-bold rounded-lg p-3 mb-2">
                          {stats.saved}
                        </div>
                        <p className="text-gray-600 text-xs">Saved</p>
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
                      <h4 className="text-2xl font-bold text-gray-800">My Activity</h4>
                    </div>
                  </div>

                  {/* Tabs */}
                  <div className="flex border-b border-gray-200 mb-6 overflow-x-auto">
                    <button
                      onClick={() => setActiveTab('bookings')}
                      className={`px-4 py-2 font-semibold text-sm border-b-2 transition-colors whitespace-nowrap ${
                        activeTab === 'bookings'
                          ? 'border-pink-600 text-pink-600'
                          : 'border-transparent text-gray-500 hover:text-gray-700'
                      }`}
                    >
                      Bookings ({bookings.length})
                    </button>
                    <button
                      onClick={() => setActiveTab('orders')}
                      className={`px-4 py-2 font-semibold text-sm border-b-2 transition-colors whitespace-nowrap ${
                        activeTab === 'orders'
                          ? 'border-pink-600 text-pink-600'
                          : 'border-transparent text-gray-500 hover:text-gray-700'
                      }`}
                    >
                      Orders ({orders.length})
                    </button>
                    <button
                      onClick={() => setActiveTab('payments')}
                      className={`px-4 py-2 font-semibold text-sm border-b-2 transition-colors whitespace-nowrap ${
                        activeTab === 'payments'
                          ? 'border-pink-600 text-pink-600'
                          : 'border-transparent text-gray-500 hover:text-gray-700'
                      }`}
                    >
                      Payments ({payments.length})
                    </button>
                  </div>

                  {/* Bookings Tab */}
                  {activeTab === 'bookings' && (
                    <div className="space-y-4">
                      {loading ? (
                        <div className="text-center py-8">
                          <i className="fas fa-spinner fa-spin text-gray-300 text-4xl mb-3"></i>
                          <p className="text-gray-500">Loading bookings...</p>
                        </div>
                      ) : bookings.length > 0 ? (
                        bookings.map((booking) => (
                          <div key={booking._id} className="bg-gradient-to-r from-pink-50 to-purple-50 p-6 rounded-xl border-2 border-pink-200 hover-card">
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <div className="flex items-center mb-2">
                                  <span className={`text-white text-xs font-bold px-2 py-1 rounded-full mr-2 ${
                                    booking.status === 'confirmed' ? 'bg-green-500' : 
                                    booking.status === 'pending' ? 'bg-yellow-500' : 
                                    booking.status === 'cancelled' ? 'bg-red-500' : 'bg-gray-500'
                                  }`}>
                                    {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                                  </span>
                                  <p className="text-gray-700 font-bold text-lg">{booking.eventType.charAt(0).toUpperCase() + booking.eventType.slice(1)} at {booking.venueName}</p>
                                </div>
                                <p className="text-sm text-gray-600 mb-2">
                                  <i className="far fa-calendar mr-2"></i>
                                  Event Date: {new Date(booking.eventDate).toLocaleDateString('en-US', { 
                                    year: 'numeric', 
                                    month: 'long', 
                                    day: 'numeric' 
                                  })}
                                </p>
                                <p className="text-sm text-gray-600 mb-2">
                                  <i className="far fa-clock mr-2"></i>
                                  Time: {booking.eventTime || '18:00'}
                                </p>
                                <p className="text-sm text-gray-600 mb-2">
                                  <i className="fas fa-users mr-2"></i>
                                  {booking.numberOfGuests} guests
                                </p>
                                <p className="text-sm text-gray-600 mb-2">
                                  <i className="fas fa-rupee-sign mr-2"></i>
                                  Total Amount: ₹{booking.totalAmount.toLocaleString()}
                                </p>
                                {booking.venue && booking.venue.location && (
                                  <p className="text-sm text-gray-600">
                                    <i className="fas fa-map-marker-alt mr-2"></i>
                                    {booking.venue.location}
                                  </p>
                                )}
                              </div>
                              <div className="flex flex-col space-y-2">
                                <Link 
                                  to={`/booking-detail/${booking._id}`} 
                                  className="text-pink-600 hover:text-pink-700 font-semibold text-sm"
                                >
                                  View <i className="fas fa-chevron-right"></i>
                                </Link>
                                {booking.status === 'pending' && (
                                  <button 
                                    className="text-red-600 hover:text-red-700 font-semibold text-xs"
                                    onClick={() => handleCancelBooking(booking._id)}
                                  >
                                    Cancel
                                  </button>
                                )}
                              </div>
                            </div>
                          </div>
                        ))
                      ) : (
                        <div className="text-center py-8">
                          <i className="fas fa-calendar-times text-gray-300 text-4xl mb-3"></i>
                          <p className="text-gray-500">No bookings yet</p>
                          <Link 
                            to="/home" 
                            className="text-pink-600 hover:text-pink-700 font-semibold text-sm mt-2 inline-block"
                          >
                            Browse Venues <i className="fas fa-arrow-right ml-1"></i>
                          </Link>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Orders Tab */}
                  {activeTab === 'orders' && (
                    <div className="space-y-4">
                      {loading ? (
                        <div className="text-center py-8">
                          <i className="fas fa-spinner fa-spin text-gray-300 text-4xl mb-3"></i>
                          <p className="text-gray-500">Loading orders...</p>
                        </div>
                      ) : orders.length > 0 ? (
                        orders.map((order) => (
                          <div key={order._id} className="bg-gradient-to-r from-orange-50 to-red-50 p-6 rounded-xl border-2 border-orange-200 hover-card">
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <div className="flex items-center mb-2">
                                  <span className={`text-white text-xs font-bold px-2 py-1 rounded-full mr-2 ${
                                    order.status === 'confirmed' ? 'bg-green-500' : 
                                    order.status === 'pending' ? 'bg-yellow-500' : 
                                    order.status === 'cancelled' ? 'bg-red-500' : 'bg-gray-500'
                                  }`}>
                                    {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                                  </span>
                                  <p className="text-gray-700 font-bold text-lg">{order.item}</p>
                                </div>
                                <p className="text-sm text-gray-600 mb-2">
                                  <i className="fas fa-utensils mr-2"></i>
                                  {(order.itemCategory || order.type) === 'veg' ? 'Vegetarian' : 'Non-Vegetarian'} • {order.itemStyle || order.style} • {order.category}
                                </p>
                                <p className="text-sm text-gray-600 mb-2">
                                  <i className="far fa-calendar mr-2"></i>
                                  Order Date: {new Date(order.createdAt || order.orderDate).toLocaleDateString('en-US', { 
                                    year: 'numeric', 
                                    month: 'long', 
                                    day: 'numeric' 
                                  })}
                                </p>
                                <p className="text-sm text-gray-600 mb-2">
                                  <i className="far fa-clock mr-2"></i>
                                  Event: {order.eventDetails?.eventName || 'N/A'} on {order.eventDetails?.eventDate ? new Date(order.eventDetails.eventDate).toLocaleDateString() : 'N/A'}
                                </p>
                                <p className="text-sm text-gray-600 mb-2">
                                  <i className="fas fa-clock mr-2"></i>
                                  Time: {order.eventDetails?.eventTime || 'N/A'}
                                </p>
                                <p className="text-sm text-gray-600 mb-2">
                                  <i className="fas fa-users mr-2"></i>
                                  {order.numberOfPlates} plates
                                </p>
                                <p className="text-sm text-gray-600 mb-2">
                                  <i className="fas fa-rupee-sign mr-2"></i>
                                  Total Amount: ₹{order.totalAmount.toLocaleString()}
                                </p>
                                <p className="text-sm text-gray-600 mb-2">
                                  <i className="fas fa-credit-card mr-2"></i>
                                  Payment: {order.paymentMethod.replace('_', ' ').toUpperCase()}
                                </p>
                                {order.eventDetails?.venue && (
                                  <p className="text-sm text-gray-600">
                                    <i className="fas fa-map-marker-alt mr-2"></i>
                                    Venue: {order.eventDetails.venue}
                                  </p>
                                )}
                                {order.eventDetails?.address && (
                                  <p className="text-sm text-gray-600">
                                    <i className="fas fa-home mr-2"></i>
                                    Address: {order.eventDetails.address}
                                  </p>
                                )}
                              </div>
                              <div className="flex flex-col space-y-2">
                                <span className="text-orange-600 font-semibold text-sm">
                                  {(order.orderType || 'Catering').toUpperCase()}
                                </span>
                                <button 
                                  className="text-blue-600 hover:text-blue-700 font-semibold text-sm"
                                  onClick={() => {
                                    // Create custom modal instead of alert
                                    const modal = document.createElement('div');
                                    modal.className = 'fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4';
                                    modal.innerHTML = `
                                      <div class='bg-white rounded-2xl shadow-2xl max-w-md w-full p-8'>
                                        <div class='text-center'>
                                          <div class='w-16 h-16 bg-gradient-to-r from-blue-400 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4'>
                                            <i class='fas fa-receipt text-white text-2xl'></i>
                                          </div>
                                          <h3 class='text-2xl font-bold text-gray-800 mb-2'>Order Details</h3>
                                          <div class='text-left bg-gray-50 p-4 rounded-lg mb-4'>
                                            <p class='text-sm text-gray-600 mb-2'><strong>Order ID:</strong> ${order._id}</p>
                                            <p class='text-sm text-gray-600 mb-2'><strong>Item:</strong> ${order.item}</p>
                                            <p class='text-sm text-gray-600 mb-2'><strong>Amount:</strong> ₹${order.totalAmount.toLocaleString()}</p>
                                            <p class='text-sm text-gray-600'><strong>Status:</strong> <span class='px-2 py-1 rounded-full text-xs font-bold ${
                                              order.status === 'confirmed' ? 'bg-green-100 text-green-800' : 
                                              order.status === 'pending' ? 'bg-yellow-100 text-yellow-800' : 
                                              'bg-red-100 text-red-800'
                                            }'>${order.status.charAt(0).toUpperCase() + order.status.slice(1)}</span></p>
                                          </div>
                                          <button onclick='this.closest(".fixed").remove()' class='px-6 py-2 bg-gradient-to-r from-pink-600 to-purple-600 text-white rounded-lg hover:from-pink-700 hover:to-purple-700 transition-all font-medium w-full'>
                                            Close
                                          </button>
                                        </div>
                                      </div>
                                    `;
                                    document.body.appendChild(modal);
                                  }}
                                >
                                  View Details <i className="fas fa-chevron-right"></i>
                                </button>
                                {['pending', 'confirmed'].includes(order.status) && (
                                  <button 
                                    className="text-red-600 hover:text-red-700 font-semibold text-xs"
                                    onClick={() => handleCancelOrder(order._id)}
                                  >
                                    Cancel
                                  </button>
                                )}
                              </div>
                            </div>
                          </div>
                        ))
                      ) : (
                        <div className="text-center py-8">
                          <i className="fas fa-shopping-bag text-gray-300 text-4xl mb-3"></i>
                          <p className="text-gray-500">No orders yet</p>
                          <Link 
                            to="/catering" 
                            className="text-pink-600 hover:text-pink-700 font-semibold text-sm mt-2 inline-block"
                          >
                            Place Order <i className="fas fa-arrow-right ml-1"></i>
                          </Link>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Payments Tab */}
                  {activeTab === 'payments' && (
                    <div className="space-y-4">
                      {loading ? (
                        <div className="text-center py-8">
                          <i className="fas fa-spinner fa-spin text-gray-300 text-4xl mb-3"></i>
                          <p className="text-gray-500">Loading payments...</p>
                        </div>
                      ) : payments.length > 0 ? (
                        payments.map((payment) => (
                          <div key={payment._id} className="bg-gradient-to-r from-green-50 to-blue-50 p-6 rounded-xl border-2 border-green-200 hover-card">
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <div className="flex items-center mb-2">
                                  <span className={`text-white text-xs font-bold px-2 py-1 rounded-full mr-2 ${
                                    payment.paymentStatus === 'completed' ? 'bg-green-500' : 
                                    payment.paymentStatus === 'pending' ? 'bg-yellow-500' : 
                                    payment.paymentStatus === 'failed' ? 'bg-red-500' : 'bg-gray-500'
                                  }`}>
                                    {payment.paymentStatus.charAt(0).toUpperCase() + payment.paymentStatus.slice(1)}
                                  </span>
                                  <p className="text-gray-700 font-bold text-lg">
                                    {payment.order?.item
                                      ? `Order: ${payment.order.item}`
                                      : payment.booking?.venueName
                                        ? `${payment.booking.venueName} - ${payment.paymentMethod.replace('_', ' ').toUpperCase()}`
                                        : `Payment - ${payment.paymentMethod.replace('_', ' ').toUpperCase()}`}
                                  </p>
                                </div>
                                <p className="text-sm text-gray-600 mb-2">
                                  <i className="fas fa-credit-card mr-2"></i>
                                  Transaction ID: {payment.gatewayTransactionId || payment.paymentNumber}
                                </p>
                                <p className="text-sm text-gray-600 mb-2">
                                  <i className="far fa-calendar mr-2"></i>
                                  Payment Date: {new Date(payment.paymentDate).toLocaleDateString('en-US', { 
                                    year: 'numeric', 
                                    month: 'long', 
                                    day: 'numeric' 
                                  })}
                                </p>
                                <p className="text-sm text-gray-600 mb-2">
                                  <i className="fas fa-rupee-sign mr-2"></i>
                                  Amount: ₹{payment.amount.toLocaleString()}
                                </p>
                                {payment.booking && (
                                  <p className="text-sm text-gray-600">
                                    <i className="fas fa-calendar-check mr-2"></i>
                                    Event: {payment.booking.eventType} on {new Date(payment.booking.eventDate).toLocaleDateString()}
                                  </p>
                                )}
                                {payment.order && (
                                  <p className="text-sm text-gray-600">
                                    <i className="fas fa-utensils mr-2"></i>
                                    Catering Order: {payment.order.item} (₹{payment.order.totalAmount?.toLocaleString()})
                                  </p>
                                )}
                              </div>
                              <div className="flex flex-col space-y-2">
                                <span className="text-green-600 font-semibold text-sm">
                                  {payment.gateway.toUpperCase()}
                                </span>
                                {payment.paymentStatus === 'completed' && (
                                  <button 
                                    className="text-blue-600 hover:text-blue-700 font-semibold text-xs"
                                    onClick={() => showToast('Download receipt feature coming soon', 'info')}
                                  >
                                    Download Receipt
                                  </button>
                                )}
                              </div>
                            </div>
                          </div>
                        ))
                      ) : (
                        <div className="text-center py-8">
                          <i className="fas fa-receipt text-gray-300 text-4xl mb-3"></i>
                          <p className="text-gray-500">No payments yet</p>
                          <Link 
                            to="/home" 
                            className="text-pink-600 hover:text-pink-700 font-semibold text-sm mt-2 inline-block"
                          >
                            Make a Booking <i className="fas fa-arrow-right ml-1"></i>
                          </Link>
                        </div>
                      )}
                    </div>
                  )}
                </div>
                    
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
      </section>
    </>
  );
};

export default Profile;
