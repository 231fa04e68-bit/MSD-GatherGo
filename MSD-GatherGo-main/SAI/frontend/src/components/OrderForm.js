import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createAuthenticatedRequest, handleAuthError, getTokenFromStorage, isTokenExpired } from '../utils/authUtils';
import { showProductionToast } from '../utils/environment';

const OrderForm = ({ item, onClose, style, type, category }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    bookingDetails: {
      eventName: '',
      eventDate: '',
      eventTime: '',
      venue: '',
      address: '',
      contactPerson: '',
      phoneNumber: '',
      email: '',
      specialInstructions: ''
    },
    paymentMethod: 'cash',
    numberOfPlates: 1
  });

  const [showConfirmation, setShowConfirmation] = useState(false);
  const [errors, setErrors] = useState({});
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [paymentDetails, setPaymentDetails] = useState({
    cardNumber: '',
    cardName: '',
    expiryDate: '',
    cvv: '',
    upiId: '',
    bankName: '',
    accountNumber: '',
    ifscCode: '',
    chequeNumber: ''
  });
  const [paymentProcessing, setPaymentProcessing] = useState(false);

  const calculateTotalAmount = () => {
    return formData.numberOfPlates * item.price;
  };

  const validatePhoneNumber = (phone) => {
    const phoneRegex = /^[6-9]\d{9}$/;
    return phoneRegex.test(phone);
  };

  const validatePaymentDetails = () => {
    const newErrors = {};
    
    if (formData.paymentMethod === 'card') {
      if (!paymentDetails.cardNumber.trim()) {
        newErrors.cardNumber = 'Card number is required';
      } else if (!/^\d{16}$/.test(paymentDetails.cardNumber.replace(/\s/g, ''))) {
        newErrors.cardNumber = 'Card number must be 16 digits';
      }
      
      if (!paymentDetails.cardName.trim()) {
        newErrors.cardName = 'Cardholder name is required';
      }
      
      if (!paymentDetails.expiryDate.trim()) {
        newErrors.expiryDate = 'Expiry date is required';
      } else if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(paymentDetails.expiryDate)) {
        newErrors.expiryDate = 'Invalid expiry date (MM/YY)';
      }
      
      if (!paymentDetails.cvv.trim()) {
        newErrors.cvv = 'CVV is required';
      } else if (!/^\d{3,4}$/.test(paymentDetails.cvv)) {
        newErrors.cvv = 'CVV must be 3 or 4 digits';
      }
    }
    
    if (formData.paymentMethod === 'upi') {
      if (!paymentDetails.upiId.trim()) {
        newErrors.upiId = 'UPI ID is required';
      } else if (!/^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+$/.test(paymentDetails.upiId)) {
        newErrors.upiId = 'Invalid UPI ID format';
      }
    }
    
    if (formData.paymentMethod === 'netbanking') {
      if (!paymentDetails.bankName.trim()) {
        newErrors.bankName = 'Bank name is required';
      }
      if (!paymentDetails.accountNumber.trim()) {
        newErrors.accountNumber = 'Account number is required';
      } else if (!/^\d{9,18}$/.test(paymentDetails.accountNumber)) {
        newErrors.accountNumber = 'Invalid account number';
      }
      if (!paymentDetails.ifscCode.trim()) {
        newErrors.ifscCode = 'IFSC code is required';
      } else if (!/^[A-Z]{4}0[A-Z0-9]{6}$/.test(paymentDetails.ifscCode)) {
        newErrors.ifscCode = 'Invalid IFSC code';
      }
    }
    
    if (formData.paymentMethod === 'cheque') {
      if (!paymentDetails.chequeNumber.trim()) {
        newErrors.chequeNumber = 'Cheque number is required';
      }
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const processPayment = async () => {
    setPaymentProcessing(true);
    
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setPaymentProcessing(false);
    setShowPaymentModal(false);
    
    // Show success message
    showProductionToast('Payment successful! Order confirmed.', 'success');
    
    // Proceed with order placement
    handleConfirmOrder();
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.bookingDetails.eventName) {
      newErrors.eventName = 'Event name is required';
    }
    
    if (!formData.bookingDetails.eventDate) {
      newErrors.eventDate = 'Event date is required';
    }
    
    if (!formData.bookingDetails.eventTime) {
      newErrors.eventTime = 'Event time is required';
    }
    
    if (!formData.bookingDetails.venue) {
      newErrors.venue = 'Venue is required';
    }
    
    if (!formData.bookingDetails.address) {
      newErrors.address = 'Address is required';
    }
    
    if (!formData.bookingDetails.contactPerson) {
      newErrors.contactPerson = 'Contact person is required';
    }
    
    if (!formData.bookingDetails.phoneNumber) {
      newErrors.phoneNumber = 'Phone number is required';
    } else if (!validatePhoneNumber(formData.bookingDetails.phoneNumber)) {
      newErrors.phoneNumber = 'Phone number must be exactly 10 digits starting with 6-9';
    }
    
    if (formData.numberOfPlates < 50) {
      newErrors.numberOfPlates = 'Number of plates must be at least 50';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (section, field, value) => {
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }

    if (section === 'bookingDetails' && field === 'phoneNumber') {
      // Only allow numbers and limit to 10 digits
      const numericValue = value.replace(/\D/g, '').slice(0, 10);
      setFormData(prev => ({
        ...prev,
        [section]: {
          ...prev[section],
          [field]: numericValue
        }
      }));
    } else if (section === 'bookingDetails') {
      setFormData(prev => ({
        ...prev,
        [section]: {
          ...prev[section],
          [field]: value
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [field]: value
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      if (formData.paymentMethod === 'cash') {
        setShowConfirmation(true);
      } else {
        // Show payment modal for non-cash methods
        setShowPaymentModal(true);
      }
    }
  };

  const sendOrderConfirmationSMS = async () => {
    const message = `Dear ${formData.bookingDetails.contactPerson}, your order for ${formData.numberOfPlates} plates of ${item.name} has been successfully placed! Event: ${formData.bookingDetails.eventName} on ${formData.bookingDetails.eventDate} at ${formData.bookingDetails.eventTime}. Total amount: ₹${calculateTotalAmount()}. We will contact you soon for confirmation. Thank you!`;
    
    try {
      // Real SMS API call to backend
      const response = await fetch('http://localhost:5002/api/sms/send-sms', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          phoneNumber: formData.bookingDetails.phoneNumber,
          message: message
        })
      });
      
      const result = await response.json();
      
      if (result.success) {
        console.log('SMS sent successfully:', result.messageId);
        return true;
      } else {
        console.error('SMS failed:', result.message);
        // Continue with order even if SMS fails
        return false;
      }
    } catch (error) {
      console.error('Failed to send SMS:', error);
      // Continue with order even if SMS fails
      return false;
    }
  };

  const handleConfirmOrder = async () => {
    // Check authentication first
    const token = getTokenFromStorage();
    if (!token) {
      showProductionToast('Please login to place an order', 'error');
      navigate('/login');
      return;
    }

    // Check if token is expired
    if (isTokenExpired(token)) {
      handleAuthError(new Error('Token expired'));
      return;
    }

    // Prepare order data to match backend Order model
    const orderData = {
      item: item.name,
      itemCategory: type === 'nonVeg' ? 'non-veg' : type,
      itemStyle: style === 'buffet' ? 'buffet' : 'plated',
      numberOfPlates: formData.numberOfPlates,
      pricePerPlate: item.price,
      totalAmount: calculateTotalAmount(),
      eventDetails: formData.bookingDetails,
      paymentMethod: formData.paymentMethod,
      paymentStatus: formData.paymentMethod === 'cash' ? 'pending' : 'completed',
      style,
      type,
      category
    };
    
    try {
      // Save order to backend with authenticated request
      const response = await createAuthenticatedRequest('http://localhost:5002/api/orders/create', {
        method: 'POST',
        body: JSON.stringify(orderData)
      });
      
      const result = await response.json();
      
      if (result.success) {
        console.log('Order saved successfully:', result.order);
        
        // Send SMS confirmation
        await sendOrderConfirmationSMS();
        
        // Handle based on payment method
        if (formData.paymentMethod === 'cash') {
          // For cash on delivery, show success message and redirect
          setSuccessMessage(`Order placed successfully! Order ID: ${result.order._id}. Order confirmation has been sent to ${formData.bookingDetails.phoneNumber}. We will contact you soon.`);
          setShowSuccessModal(true);
          
          setTimeout(() => {
            setShowSuccessModal(false);
            onClose();
            navigate('/catering');
          }, 3000);
        } else {
          // For other payment methods, redirect to payment page
          showProductionToast('Order created successfully! Redirecting to payment...', 'success');
          
          setTimeout(() => {
            onClose();
            navigate('/payment', {
              state: {
                orderId: result.order._id,
                orderType: 'catering',
                itemName: item.name,
                numberOfPlates: formData.numberOfPlates,
                totalAmount: calculateTotalAmount(),
                paymentMethod: formData.paymentMethod,
                contactInfo: formData.bookingDetails
              }
            });
          }, 2000);
        }
      } else {
        console.error('Failed to save order:', result.message);
        setSuccessMessage('Failed to place order. Please try again.');
        setShowSuccessModal(true);
      }
    } catch (error) {
      console.error('Error placing order:', error);
      handleAuthError(error);
      if (!error.message.includes('token') && !error.message.includes('Authentication')) {
        setSuccessMessage('Failed to place order. Please try again.');
        setShowSuccessModal(true);
      }
    }
  };

  const totalAmount = calculateTotalAmount();

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-pink-600 to-purple-600 text-white p-6 rounded-t-2xl">
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-2xl font-bold mb-2">Place Order</h2>
              <p className="text-pink-100">{item.name} - ₹{item.price} per plate</p>
            </div>
            <button
              onClick={onClose}
              className="text-white/80 hover:text-white transition-colors"
            >
              <i className="fas fa-times text-2xl"></i>
            </button>
          </div>
        </div>

        {!showConfirmation ? (
          <form onSubmit={handleSubmit} className="p-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Booking Details */}
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                  <i className="fas fa-calendar-alt mr-2 text-pink-600"></i>
                  Booking Details
                </h3>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Event Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.bookingDetails.eventName}
                    onChange={(e) => handleInputChange('bookingDetails', 'eventName', e.target.value)}
                    className={`w-full px-3 py-2 border ${errors.eventName ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent`}
                    placeholder="Wedding Reception"
                  />
                  {errors.eventName && <p className="text-red-500 text-xs mt-1">{errors.eventName}</p>}
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Event Date *
                    </label>
                    <input
                      type="date"
                      required
                      value={formData.bookingDetails.eventDate}
                      onChange={(e) => handleInputChange('bookingDetails', 'eventDate', e.target.value)}
                      className={`w-full px-3 py-2 border ${errors.eventDate ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent`}
                    />
                    {errors.eventDate && <p className="text-red-500 text-xs mt-1">{errors.eventDate}</p>}
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Event Time *
                    </label>
                    <input
                      type="time"
                      required
                      value={formData.bookingDetails.eventTime}
                      onChange={(e) => handleInputChange('bookingDetails', 'eventTime', e.target.value)}
                      className={`w-full px-3 py-2 border ${errors.eventTime ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent`}
                    />
                    {errors.eventTime && <p className="text-red-500 text-xs mt-1">{errors.eventTime}</p>}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Venue *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.bookingDetails.venue}
                    onChange={(e) => handleInputChange('bookingDetails', 'venue', e.target.value)}
                    className={`w-full px-3 py-2 border ${errors.venue ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent`}
                    placeholder="Royal Palace Hotel"
                  />
                  {errors.venue && <p className="text-red-500 text-xs mt-1">{errors.venue}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Address *
                  </label>
                  <textarea
                    required
                    value={formData.bookingDetails.address}
                    onChange={(e) => handleInputChange('bookingDetails', 'address', e.target.value)}
                    className={`w-full px-3 py-2 border ${errors.address ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent`}
                    rows="2"
                    placeholder="123 Main Street, City, State - 123456"
                  />
                  {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Contact Person *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.bookingDetails.contactPerson}
                    onChange={(e) => handleInputChange('bookingDetails', 'contactPerson', e.target.value)}
                    className={`w-full px-3 py-2 border ${errors.contactPerson ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent`}
                    placeholder="John Doe"
                  />
                  {errors.contactPerson && <p className="text-red-500 text-xs mt-1">{errors.contactPerson}</p>}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      maxLength="10"
                      value={formData.bookingDetails.phoneNumber}
                      onChange={(e) => handleInputChange('bookingDetails', 'phoneNumber', e.target.value)}
                      className={`w-full px-3 py-2 border ${errors.phoneNumber ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent`}
                      placeholder="9876543210"
                    />
                    {errors.phoneNumber && <p className="text-red-500 text-xs mt-1">{errors.phoneNumber}</p>}
                    <p className="text-gray-500 text-xs mt-1">Enter 10-digit mobile number starting with 6-9</p>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Email (Optional)
                    </label>
                    <input
                      type="email"
                      value={formData.bookingDetails.email}
                      onChange={(e) => handleInputChange('bookingDetails', 'email', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Special Instructions
                  </label>
                  <textarea
                    value={formData.bookingDetails.specialInstructions}
                    onChange={(e) => handleInputChange('bookingDetails', 'specialInstructions', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                    rows="3"
                    placeholder="Any dietary restrictions or special requirements..."
                  />
                </div>
              </div>

              {/* Order Details */}
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                  <i className="fas fa-receipt mr-2 text-purple-600"></i>
                  Order Details
                </h3>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Number of Plates Required *
                  </label>
                  <input
                    type="number"
                    min="50"
                    max="1000"
                    required
                    value={formData.numberOfPlates}
                    onChange={(e) => handleInputChange('', 'numberOfPlates', parseInt(e.target.value) || 50)}
                    className={`w-full px-3 py-2 border ${errors.numberOfPlates ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent`}
                    placeholder="Enter number of plates (minimum 50)"
                  />
                  {errors.numberOfPlates && <p className="text-red-500 text-xs mt-1">{errors.numberOfPlates}</p>}
                  <p className="text-gray-500 text-xs mt-1">Minimum 50 plates, Maximum 1000 plates</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Payment Method *
                  </label>
                  <select
                    value={formData.paymentMethod}
                    onChange={(e) => handleInputChange('', 'paymentMethod', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                  >
                    <option value="cash">Cash</option>
                    <option value="card">Credit/Debit Card</option>
                    <option value="upi">UPI</option>
                    <option value="netbanking">Net Banking</option>
                    <option value="cheque">Cheque</option>
                  </select>
                </div>

                {/* Bill Summary */}
                <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg border border-purple-200">
                  <h4 className="font-semibold text-gray-800 mb-3">Bill Summary</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Item:</span>
                      <span className="font-medium">{item.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Price per plate:</span>
                      <span className="font-medium">₹{item.price.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Number of plates:</span>
                      <span className="font-medium">{formData.numberOfPlates}</span>
                    </div>
                    <div className="border-t border-purple-200 pt-2 mt-2">
                      <div className="flex justify-between text-lg font-bold">
                        <span>Total Amount:</span>
                        <span className="text-purple-600">₹{totalAmount.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Item Preview */}
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex items-center space-x-4">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 object-cover rounded-lg"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80';
                      }}
                    />
                    <div>
                      <h4 className="font-semibold text-gray-800">{item.name}</h4>
                      <p className="text-sm text-gray-600">{type === 'veg' ? 'Vegetarian' : 'Non-Vegetarian'} • {category}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end space-x-4 mt-6 pt-6 border-t">
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-3 bg-gradient-to-r from-pink-600 to-purple-600 text-white rounded-lg hover:from-pink-700 hover:to-purple-700 transition-all"
              >
                Review Order
              </button>
            </div>
          </form>
        ) : (
          /* Order Confirmation */
          <div className="p-6">
            <div className="text-center mb-6">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-check text-green-600 text-3xl"></i>
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">Confirm Your Order</h3>
              <p className="text-gray-600">Please review your order details before confirming</p>
            </div>

            <div className="bg-gray-50 rounded-lg p-6 mb-6">
              <h4 className="font-semibold text-gray-800 mb-4">Order Summary</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600">Event</p>
                  <p className="font-medium">{formData.bookingDetails.eventName}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Date & Time</p>
                  <p className="font-medium">{formData.bookingDetails.eventDate} at {formData.bookingDetails.eventTime}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Venue</p>
                  <p className="font-medium">{formData.bookingDetails.venue}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Address</p>
                  <p className="font-medium text-sm">{formData.bookingDetails.address}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Contact</p>
                  <p className="font-medium">{formData.bookingDetails.contactPerson}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Phone</p>
                  <p className="font-medium">{formData.bookingDetails.phoneNumber}</p>
                </div>
                {formData.bookingDetails.email && (
                  <div>
                    <p className="text-sm text-gray-600">Email</p>
                    <p className="font-medium">{formData.bookingDetails.email}</p>
                  </div>
                )}
                <div>
                  <p className="text-sm text-gray-600">Item</p>
                  <p className="font-medium">{item.name}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Total Amount</p>
                  <p className="font-bold text-purple-600 text-lg">₹{totalAmount.toLocaleString()}</p>
                </div>
              </div>
            </div>

            <div className="flex justify-end space-x-4">
              <button
                onClick={() => setShowConfirmation(false)}
                className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Back to Edit
              </button>
              <button
                onClick={handleConfirmOrder}
                className="px-6 py-3 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-lg hover:from-green-700 hover:to-green-800 transition-all"
              >
                Confirm Order
              </button>
            </div>
          </div>
        )}

        {/* Payment Details Modal */}
        {showPaymentModal && (
          <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-[60] p-4">
            <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6 rounded-t-2xl">
                <h3 className="text-2xl font-bold">Payment Details</h3>
                <p className="text-blue-100 mt-1">Complete your payment securely</p>
              </div>
              
              <div className="p-6">
                <div className="mb-6">
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                      <p className="text-sm text-gray-600">Payment Method</p>
                      <p className="font-semibold capitalize">{formData.paymentMethod}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-600">Amount</p>
                      <p className="font-bold text-xl text-purple-600">₹{totalAmount.toLocaleString()}</p>
                    </div>
                  </div>
                </div>

                {/* Card Payment */}
                {formData.paymentMethod === 'card' && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Card Number *</label>
                      <input
                        type="text"
                        value={paymentDetails.cardNumber}
                        onChange={(e) => setPaymentDetails(prev => ({...prev, cardNumber: e.target.value}))}
                        className={`w-full px-3 py-2 border ${errors.cardNumber ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                        placeholder="1234 5678 9012 3456"
                        maxLength={19}
                      />
                      {errors.cardNumber && <p className="text-red-500 text-xs mt-1">{errors.cardNumber}</p>}
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Cardholder Name *</label>
                      <input
                        type="text"
                        value={paymentDetails.cardName}
                        onChange={(e) => setPaymentDetails(prev => ({...prev, cardName: e.target.value}))}
                        className={`w-full px-3 py-2 border ${errors.cardName ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                        placeholder="John Doe"
                      />
                      {errors.cardName && <p className="text-red-500 text-xs mt-1">{errors.cardName}</p>}
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Expiry Date *</label>
                        <input
                          type="text"
                          value={paymentDetails.expiryDate}
                          onChange={(e) => setPaymentDetails(prev => ({...prev, expiryDate: e.target.value}))}
                          className={`w-full px-3 py-2 border ${errors.expiryDate ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                          placeholder="MM/YY"
                          maxLength={5}
                        />
                        {errors.expiryDate && <p className="text-red-500 text-xs mt-1">{errors.expiryDate}</p>}
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">CVV *</label>
                        <input
                          type="text"
                          value={paymentDetails.cvv}
                          onChange={(e) => setPaymentDetails(prev => ({...prev, cvv: e.target.value}))}
                          className={`w-full px-3 py-2 border ${errors.cvv ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                          placeholder="123"
                          maxLength={4}
                        />
                        {errors.cvv && <p className="text-red-500 text-xs mt-1">{errors.cvv}</p>}
                      </div>
                    </div>
                  </div>
                )}

                {/* UPI Payment */}
                {formData.paymentMethod === 'upi' && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">UPI ID *</label>
                      <input
                        type="text"
                        value={paymentDetails.upiId}
                        onChange={(e) => setPaymentDetails(prev => ({...prev, upiId: e.target.value}))}
                        className={`w-full px-3 py-2 border ${errors.upiId ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                        placeholder="yourname@upi"
                      />
                      {errors.upiId && <p className="text-red-500 text-xs mt-1">{errors.upiId}</p>}
                      <p className="text-gray-500 text-xs mt-1">Example: john@paytm, 9876543210@ybl</p>
                    </div>
                  </div>
                )}

                {/* Net Banking */}
                {formData.paymentMethod === 'netbanking' && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Bank Name *</label>
                      <select
                        value={paymentDetails.bankName}
                        onChange={(e) => setPaymentDetails(prev => ({...prev, bankName: e.target.value}))}
                        className={`w-full px-3 py-2 border ${errors.bankName ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                      >
                        <option value="">Select Bank</option>
                        <option value="SBI">State Bank of India</option>
                        <option value="HDFC">HDFC Bank</option>
                        <option value="ICICI">ICICI Bank</option>
                        <option value="Axis">Axis Bank</option>
                        <option value="PNB">Punjab National Bank</option>
                        <option value="BOI">Bank of India</option>
                      </select>
                      {errors.bankName && <p className="text-red-500 text-xs mt-1">{errors.bankName}</p>}
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Account Number *</label>
                      <input
                        type="text"
                        value={paymentDetails.accountNumber}
                        onChange={(e) => setPaymentDetails(prev => ({...prev, accountNumber: e.target.value}))}
                        className={`w-full px-3 py-2 border ${errors.accountNumber ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                        placeholder="Enter your account number"
                      />
                      {errors.accountNumber && <p className="text-red-500 text-xs mt-1">{errors.accountNumber}</p>}
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">IFSC Code *</label>
                      <input
                        type="text"
                        value={paymentDetails.ifscCode}
                        onChange={(e) => setPaymentDetails(prev => ({...prev, ifscCode: e.target.value.toUpperCase()}))}
                        className={`w-full px-3 py-2 border ${errors.ifscCode ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                        placeholder="SBIN0001234"
                        maxLength={11}
                      />
                      {errors.ifscCode && <p className="text-red-500 text-xs mt-1">{errors.ifscCode}</p>}
                    </div>
                  </div>
                )}

                {/* Cheque Payment */}
                {formData.paymentMethod === 'cheque' && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Cheque Number *</label>
                      <input
                        type="text"
                        value={paymentDetails.chequeNumber}
                        onChange={(e) => setPaymentDetails(prev => ({...prev, chequeNumber: e.target.value}))}
                        className={`w-full px-3 py-2 border ${errors.chequeNumber ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                        placeholder="Enter cheque number"
                      />
                      {errors.chequeNumber && <p className="text-red-500 text-xs mt-1">{errors.chequeNumber}</p>}
                      <p className="text-gray-500 text-xs mt-1">Please make the cheque payable to "GatherGO Events"</p>
                    </div>
                  </div>
                )}

                <div className="flex justify-between items-center pt-4 border-t">
                  <button
                    type="button"
                    onClick={() => setShowPaymentModal(false)}
                    className="px-6 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (validatePaymentDetails()) {
                        processPayment();
                      }
                    }}
                    disabled={paymentProcessing}
                    className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {paymentProcessing ? (
                      <>
                        <i className="fas fa-spinner fa-spin mr-2"></i>
                        Processing Payment...
                      </>
                    ) : (
                      <>
                        <i className="fas fa-lock mr-2"></i>
                        Pay ₹{totalAmount.toLocaleString()}
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Success Modal */}
        {showSuccessModal && (
          <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-[60] p-4">
            <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 transform transition-all">
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-green-400 to-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="fas fa-check text-white text-2xl"></i>
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">
                  {successMessage.includes('successfully') ? 'Order Placed!' : 'Order Failed'}
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {successMessage}
                </p>
                <div className="flex justify-center space-x-3">
                  <button
                    onClick={() => setShowSuccessModal(false)}
                    className="px-6 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium"
                  >
                    Close
                  </button>
                  {successMessage.includes('successfully') && (
                    <button
                      onClick={() => {
                        setShowSuccessModal(false);
                        onClose();
                        navigate('/profile');
                      }}
                      className="px-6 py-2 bg-gradient-to-r from-pink-600 to-purple-600 text-white rounded-lg hover:from-pink-700 hover:to-purple-700 transition-all font-medium"
                    >
                      View Orders
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderForm;
