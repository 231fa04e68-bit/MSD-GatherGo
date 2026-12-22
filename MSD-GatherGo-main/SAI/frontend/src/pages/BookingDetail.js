import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { showToast, showConfirm } from '../utils/environment';

const BookingDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchBooking = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          navigate('/login');
          return;
        }

        const response = await fetch(`http://localhost:5002/api/bookings/${id}`, {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });

        const data = await response.json();
        if (data.success) {
          setBooking(data.booking);
        } else {
          setError(data.error || 'Booking not found');
        }
      } catch (error) {
        console.error('Error fetching booking:', error);
        setError('Failed to load booking details');
      } finally {
        setLoading(false);
      }
    };

    fetchBooking();
  }, [id, navigate]);

  const handleCancelBooking = async () => {
    const confirmed = await showConfirm('Are you sure you want to cancel this booking? This action cannot be undone.');
    if (!confirmed) {
      return;
    }

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:5002/api/bookings/${id}/cancel`, {
        method: 'PATCH',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ status: 'cancelled' })
      });

      const data = await response.json();
      if (data.success) {
        setBooking(data.booking);
        showToast('Booking cancelled successfully', 'success');
      } else {
        showToast(data.error || 'Failed to cancel booking', 'error');
      }
    } catch (error) {
      console.error('Error cancelling booking:', error);
      showToast('Failed to cancel booking', 'error');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-white to-pink-50">
        <div className="text-center">
          <i className="fas fa-spinner fa-spin text-pink-600 text-4xl mb-4"></i>
          <p className="text-gray-600">Loading booking details...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-white to-pink-50">
        <div className="text-center">
          <i className="fas fa-exclamation-triangle text-red-500 text-4xl mb-4"></i>
          <p className="text-gray-600 mb-4">{error}</p>
          <Link 
            to="/profile" 
            className="bg-pink-600 text-white px-6 py-2 rounded-lg hover:bg-pink-700 transition-colors"
          >
            Back to Profile
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <section className="relative bg-cover bg-center h-[30vh] flex items-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=1920&q=80')" }}>
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/40"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-2 font-['Playfair_Display',_serif] hero-text-shadow">
            Booking Details
          </h1>
          <p className="text-white text-lg">View and manage your booking information</p>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-gradient-to-b from-white to-gray-50 min-h-screen">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            {/* Back Button */}
            <Link 
              to="/profile" 
              className="inline-flex items-center text-pink-600 hover:text-pink-700 font-semibold mb-6"
            >
              <i className="fas fa-arrow-left mr-2"></i> Back to Profile
            </Link>

            {/* Booking Card */}
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
              {/* Header */}
              <div className="bg-gradient-to-r from-pink-600 to-purple-600 p-6 text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-bold mb-2">
                      {booking.eventType.charAt(0).toUpperCase() + booking.eventType.slice(1)} Event
                    </h2>
                    <p className="text-pink-100">{booking.venueName}</p>
                  </div>
                  <div className="text-right">
                    <span className={`inline-block px-4 py-2 rounded-full text-sm font-bold ${
                      booking.status === 'confirmed' ? 'bg-green-500' : 
                      booking.status === 'pending' ? 'bg-yellow-500' : 
                      booking.status === 'cancelled' ? 'bg-red-500' : 'bg-gray-500'
                    }`}>
                      {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Booking Details */}
              <div className="p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {/* Event Information */}
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                      <i className="fas fa-calendar-alt text-pink-600 mr-3"></i>
                      Event Information
                    </h3>
                    <div className="space-y-3">
                      <div className="flex items-center">
                        <i className="fas fa-calendar text-gray-400 w-6"></i>
                        <span className="text-gray-600 ml-3">Date:</span>
                        <span className="text-gray-800 font-semibold ml-2">
                          {new Date(booking.eventDate).toLocaleDateString('en-US', { 
                            weekday: 'long',
                            year: 'numeric', 
                            month: 'long', 
                            day: 'numeric' 
                          })}
                        </span>
                      </div>
                      <div className="flex items-center">
                        <i className="fas fa-clock text-gray-400 w-6"></i>
                        <span className="text-gray-600 ml-3">Time:</span>
                        <span className="text-gray-800 font-semibold ml-2">
                          {booking.eventTime || '18:00'}
                        </span>
                      </div>
                      <div className="flex items-center">
                        <i className="fas fa-users text-gray-400 w-6"></i>
                        <span className="text-gray-600 ml-3">Guests:</span>
                        <span className="text-gray-800 font-semibold ml-2">
                          {booking.numberOfGuests} people
                        </span>
                      </div>
                      {booking.venue && booking.venue.location && (
                        <div className="flex items-center">
                          <i className="fas fa-map-marker-alt text-gray-400 w-6"></i>
                          <span className="text-gray-600 ml-3">Location:</span>
                          <span className="text-gray-800 font-semibold ml-2">
                            {booking.venue.location}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Contact Information */}
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                      <i className="fas fa-user text-pink-600 mr-3"></i>
                      Contact Information
                    </h3>
                    <div className="space-y-3">
                      <div className="flex items-center">
                        <i className="fas fa-user text-gray-400 w-6"></i>
                        <span className="text-gray-600 ml-3">Name:</span>
                        <span className="text-gray-800 font-semibold ml-2">
                          {booking.contactInfo?.name || 'N/A'}
                        </span>
                      </div>
                      <div className="flex items-center">
                        <i className="fas fa-envelope text-gray-400 w-6"></i>
                        <span className="text-gray-600 ml-3">Email:</span>
                        <span className="text-gray-800 font-semibold ml-2">
                          {booking.contactInfo?.email || 'N/A'}
                        </span>
                      </div>
                      <div className="flex items-center">
                        <i className="fas fa-phone text-gray-400 w-6"></i>
                        <span className="text-gray-600 ml-3">Phone:</span>
                        <span className="text-gray-800 font-semibold ml-2">
                          {booking.contactInfo?.phone || 'N/A'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Catering Items */}
                {booking.cateringItems && booking.cateringItems.length > 0 && (
                  <div className="mt-8 pt-8 border-t border-gray-200">
                    <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                      <i className="fas fa-utensils text-pink-600 mr-3"></i>
                      Catering Items
                    </h3>
                    <div className="bg-gray-50 rounded-lg p-4">
                      <div className="space-y-2">
                        {booking.cateringItems.map((item, index) => (
                          <div key={index} className="flex justify-between items-center">
                            <div>
                              <span className="text-gray-800 font-medium">{item.itemName}</span>
                              <span className="text-gray-500 ml-2">x{item.quantity}</span>
                            </div>
                            <span className="text-gray-800 font-semibold">
                              ₹{(item.price * item.quantity).toLocaleString()}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Additional Details */}
                {booking.additionalDetails && (
                  <div className="mt-8 pt-8 border-t border-gray-200">
                    <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                      <i className="fas fa-sticky-note text-pink-600 mr-3"></i>
                      Additional Details
                    </h3>
                    <div className="bg-gray-50 rounded-lg p-4">
                      <p className="text-gray-700">{booking.additionalDetails}</p>
                    </div>
                  </div>
                )}

                {/* Pricing */}
                <div className="mt-8 pt-8 border-t border-gray-200">
                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="text-xl font-bold text-gray-800 mb-2">Total Amount</h3>
                      <p className="text-gray-600 text-sm">Including all services and catering</p>
                    </div>
                    <div className="text-right">
                      <p className="text-3xl font-bold text-pink-600">
                        ₹{booking.totalAmount.toLocaleString()}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-8 pt-8 border-t border-gray-200">
                  <div className="flex flex-col sm:flex-row gap-4">
                    {booking.status === 'pending' && (
                      <>
                        <button
                          onClick={handleCancelBooking}
                          className="flex-1 bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 transition-colors font-semibold"
                        >
                          <i className="fas fa-times mr-2"></i>
                          Cancel Booking
                        </button>
                        <button
                          className="flex-1 bg-gray-200 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-300 transition-colors font-semibold"
                        >
                          <i className="fas fa-phone mr-2"></i>
                          Contact Support
                        </button>
                      </>
                    )}
                    {booking.status === 'confirmed' && (
                      <>
                        <button
                          className="flex-1 bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors font-semibold"
                        >
                          <i className="fas fa-check mr-2"></i>
                          Confirmed
                        </button>
                        <button
                          className="flex-1 bg-gray-200 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-300 transition-colors font-semibold"
                        >
                          <i className="fas fa-phone mr-2"></i>
                          Contact Support
                        </button>
                      </>
                    )}
                    {booking.status === 'cancelled' && (
                      <button
                        className="flex-1 bg-gray-200 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-300 transition-colors font-semibold"
                      >
                        <i className="fas fa-info-circle mr-2"></i>
                        Booking Cancelled
                      </button>
                    )}
                  </div>
                </div>

                {/* Booking ID and Date */}
                <div className="mt-8 pt-8 border-t border-gray-200">
                  <div className="flex justify-between text-sm text-gray-500">
                    <div>
                      <span className="font-semibold">Booking ID:</span> {booking._id}
                    </div>
                    <div>
                      <span className="font-semibold">Booked on:</span> {new Date(booking.createdAt).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </div>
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

export default BookingDetail;
