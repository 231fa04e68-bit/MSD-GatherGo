import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { createAuthenticatedRequest, handleAuthError, isTokenExpired, getTokenFromStorage } from '../utils/authUtils';
import { showToast } from '../utils/environment';
import { API_BASE } from '../config/api';

const BookingForm = () => {
  const { hotelName } = useParams();
  const navigate = useNavigate();
  const { cartItems, clearCart, user } = useApp();
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    eventType: '',
    eventDate: '',
    guestCount: '',
    notes: ''
  });
  
  const [guestFile, setGuestFile] = useState(null);
  const [errors, setErrors] = useState({});
  
  const today = new Date().toISOString().split('T')[0];

  useEffect(() => {
    if (!user) return;
    setFormData((prev) => ({
      ...prev,
      name: prev.name || user.name || '',
      email: prev.email || user.email || '',
      phone: prev.phone || user.phone || ''
    }));
  }, [user]);
  
  const validateForm = () => {
    const newErrors = {};
    
    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }
    
    // Email validation
    const emailRegex = /^\S+@\S+\.\S+$/;
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    // Phone validation
    const phoneRegex = /^[6-9]\d{9}$/;
    const cleanPhone = formData.phone.replace(/\D/g, '');
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!phoneRegex.test(cleanPhone)) {
      newErrors.phone = 'Phone number must be 10 digits starting with 6-9';
    }
    
    // Event type validation
    if (!formData.eventType) {
      newErrors.eventType = 'Event type is required';
    }
    
    // Date validation
    if (!formData.eventDate) {
      newErrors.eventDate = 'Event date is required';
    } else if (new Date(formData.eventDate) < new Date(today)) {
      newErrors.eventDate = 'Event date cannot be in the past';
    }
    
    // Guest count validation
    if (!formData.guestCount) {
      newErrors.guestCount = 'Number of guests is required';
    } else if (parseInt(formData.guestCount) < 1) {
      newErrors.guestCount = 'At least 1 guest is required';
    } else if (parseInt(formData.guestCount) > 1000) {
      newErrors.guestCount = 'Maximum 1000 guests allowed';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate form before submission
    const isValid = validateForm();
    
    if (!isValid) {
      // Show error toast
      showToast('Please fix the errors in the form', 'error');
      return;
    }
    
    try {
      const token = getTokenFromStorage();
      if (!token) {
        showToast('Please login to make a booking', 'error');
        navigate('/login');
        return;
      }

      // Check if token is expired
      if (isTokenExpired(token)) {
        handleAuthError(new Error('Token expired'));
        return;
      }

      // Calculate total amount
      let totalAmount = 150000; // Base venue price
      const cateringItems = cartItems.map(item => ({
        itemName: item.name,
        quantity: item.quantity,
        price: item.price
      }));
      
      const cateringTotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
      totalAmount += cateringTotal;

      const bookingData = {
        venueName: decodeURIComponent(hotelName),
        eventType: formData.eventType,
        eventDate: formData.eventDate,
        eventTime: '18:00', // Default time
        numberOfGuests: parseInt(formData.guestCount),
        cateringItems: cateringItems,
        totalAmount: totalAmount,
        contactInfo: {
          name: formData.name,
          email: formData.email,
          phone: formData.phone
        },
        additionalDetails: formData.notes
      };

      const response = await createAuthenticatedRequest(`${API_BASE}/api/bookings`, {
        method: 'POST',
        body: JSON.stringify(bookingData)
      });

      const data = await response.json();

      if (data.success) {
        // Show success message
        showToast(`Booking created successfully! Your booking ID is ${data.booking._id}. Redirecting to payment...`, 'success');
        
        // Clear form data
        clearCart();
        setFormData({ name: '', email: '', phone: '', eventType: '', eventDate: '', guestCount: '', notes: '' });
        setGuestFile(null);
        
        // Redirect to payment page with booking details
        setTimeout(() => {
          navigate('/payment', {
            state: {
              bookingId: data.booking._id,
              venueName: decodeURIComponent(hotelName),
              eventType: formData.eventType,
              eventDate: formData.eventDate,
              numberOfGuests: parseInt(formData.guestCount),
              totalAmount: totalAmount,
              cateringItems: cateringItems,
              contactInfo: {
                name: formData.name,
                email: formData.email,
                phone: formData.phone
              }
            }
          });
        }, 500);
      } else {
        showToast(data.error || 'Booking failed. Please try again.', 'error');
      }
    } catch (error) {
      console.error('Booking error:', error);
      handleAuthError(error);
      if (!error.message.includes('token') && !error.message.includes('Authentication')) {
        showToast('Booking failed. Please try again.', 'error');
      }
    }
  };
  
  return (
    <section className="py-16 md:py-20 bg-gradient-to-b from-white to-pink-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-xl">
          <Link to={`/venue/${hotelName}`} className="text-sm text-pink-600 hover:underline mb-4 inline-block">
            <i className="fas fa-arrow-left mr-1"></i> Back to {decodeURIComponent(hotelName)} Details
          </Link>
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-2 section-heading">Book {decodeURIComponent(hotelName)}</h2>
          <p className="text-center text-gray-500 mb-8">Fill out the form below to request a booking or get a quote.</p>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="bookingName">Full Name *</label>
                <input
                  className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500 ${
                    errors.name ? 'border-red-500' : 'border-gray-300'
                  }`}
                  id="bookingName"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
                {errors.name && (
                  <p className="mt-1 text-sm text-red-600">{errors.name}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="bookingEmail">Email Address *</label>
                <input
                  className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500 ${
                    errors.email ? 'border-red-500' : 'border-gray-300'
                  }`}
                  id="bookingEmail"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
                {errors.email && (
                  <p className="mt-1 text-sm text-red-600">{errors.email}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="bookingPhone">Phone Number *</label>
                <input
                  className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500 ${
                    errors.phone ? 'border-red-500' : 'border-gray-300'
                  }`}
                  id="bookingPhone"
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                />
                {errors.phone && (
                  <p className="mt-1 text-sm text-red-600">{errors.phone}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="eventType">Event Type *</label>
                <select
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500 bg-white"
                  id="eventType"
                  required
                  value={formData.eventType}
                  onChange={(e) => setFormData({ ...formData, eventType: e.target.value })}
                >
                  <option value="" disabled>Select event type...</option>
                  <option value="wedding">Wedding</option>
                  <option value="corporate">Corporate Event</option>
                  <option value="birthday">Birthday Party</option>
                  <option value="party">Social Gathering/Party</option>
                  <option value="other">Other</option>
                </select>
                {errors.eventType && (
                  <p className="mt-1 text-sm text-red-600">{errors.eventType}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="eventDate">Preferred Event Date *</label>
                <input
                  className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500 ${
                    errors.eventDate ? 'border-red-500' : 'border-gray-300'
                  }`}
                  id="eventDate"
                  type="date"
                  required
                  min={today}
                  value={formData.eventDate}
                  onChange={(e) => setFormData({ ...formData, eventDate: e.target.value })}
                />
                {errors.eventDate && (
                  <p className="mt-1 text-sm text-red-600">{errors.eventDate}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="guestCount">Estimated Guests *</label>
                <input
                  className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500 ${
                    errors.guestCount ? 'border-red-500' : 'border-gray-300'
                  }`}
                  id="guestCount"
                  type="number"
                  min="1"
                  placeholder="e.g., 150"
                  required
                  value={formData.guestCount}
                  onChange={(e) => setFormData({ ...formData, guestCount: e.target.value })}
                />
                {errors.guestCount && (
                  <p className="mt-1 text-sm text-red-600">{errors.guestCount}</p>
                )}
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Guest List Upload (Optional)</label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-pink-400 transition duration-200">
                <input
                  type="file"
                  id="guestList"
                  className="hidden"
                  accept=".csv,.xlsx,.pdf,.txt,.doc,.docx,.jpg,.png"
                  onChange={(e) => setGuestFile(e.target.files[0])}
                />
                <label htmlFor="guestList" className="cursor-pointer text-gray-600">
                  <i className="fas fa-cloud-upload-alt text-3xl text-pink-500 mb-2 block"></i>
                  <p className="text-sm">Click to upload guest list or seating plan</p>
                  <p className="text-xs text-gray-500 mt-1">(CSV, Excel, PDF, Word, Image)</p>
                </label>
                {guestFile && (
                  <div className="mt-3 text-left bg-gray-100 p-2 rounded border border-gray-300">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center overflow-hidden mr-2">
                        <i className="fas fa-file-alt text-pink-600 mr-2 flex-shrink-0"></i>
                        <span className="text-sm truncate" title={guestFile.name}>{guestFile.name}</span>
                        <span className="text-xs text-gray-500 ml-2 flex-shrink-0">({(guestFile.size / 1024).toFixed(1)} KB)</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setGuestFile(null)}
                        className="text-red-500 hover:text-red-700 flex-shrink-0"
                      >
                        <i className="fas fa-times-circle"></i>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="additionalNotes">Additional Notes / Requirements</label>
              <textarea
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500"
                id="additionalNotes"
                rows="3"
                placeholder="Any special requests, themes, budget considerations, or questions?"
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              ></textarea>
            </div>
            
            {cartItems.length > 0 && (
              <div>
                <h4 className="text-lg font-semibold mt-6 mb-2 text-gray-700 border-t pt-4">Selected Catering Items:</h4>
                <ul className="list-disc list-inside space-y-1 text-sm text-gray-600">
                  {cartItems.map((item, index) => (
                    <li key={index}>
                      {item.name} (x{item.quantity}) - ₹{(item.price * item.quantity).toLocaleString()}
                    </li>
                  ))}
                  <li className="font-medium mt-2">
                    Catering Subtotal: ₹{cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0).toLocaleString()}
                  </li>
                </ul>
              </div>
            )}
            
            <div className="mt-8 text-center">
              <button
                type="submit"
                className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-8 py-4 rounded-lg hover:from-pink-600 hover:to-purple-700 transition duration-300 font-semibold text-lg shadow-lg mb-3 transform hover:scale-105"
              >
                <i className="fas fa-lock mr-2"></i>Submit Booking Request
              </button>
              <p className="text-xs text-gray-500 mt-3 flex items-center justify-center">
                <i className="fas fa-shield-alt mr-2 text-green-500"></i>
                Secure booking | We'll contact you within 24 hours to confirm details.
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default BookingForm;

