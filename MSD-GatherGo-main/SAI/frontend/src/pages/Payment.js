import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { createAuthenticatedRequest, handleAuthError } from '../utils/authUtils';
import { showToast } from '../utils/environment';
import { API_BASE } from '../config/api';

const Payment = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const bookingData = location.state || {};
  
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [cardData, setCardData] = useState({
    cardNumber: '',
    cardName: '',
    expiryDate: '',
    cvv: '',
    cardType: ''
  });
  const [upiId, setUpiId] = useState('');
  const [processing, setProcessing] = useState(false);
  const [success, setSuccess] = useState(false);

  const venuePrice = 150000; // Base venue price
  const cateringTotal = bookingData.cateringItems ? 
    bookingData.cateringItems.reduce((sum, item) => sum + (item.price * item.quantity), 0) : 0;
  const totalAmount = bookingData.totalAmount || (venuePrice + cateringTotal);
  const taxesAndFees = Math.round(totalAmount * 0.18);
  const finalAmount = totalAmount + taxesAndFees;

  const detectCardType = (number) => {
    const num = number.replace(/\s/g, '');
    if (/^4/.test(num)) return 'Visa';
    if (/^5[1-5]/.test(num)) return 'Mastercard';
    if (/^3[47]/.test(num)) return 'Amex';
    return '';
  };

  const handleCardNumberChange = (e) => {
    let value = e.target.value.replace(/\s/g, '').replace(/\D/g, '');
    const cardType = detectCardType(value);
    
    // Add spacing for readability
    if (value.length > 0) {
      value = value.match(/.{1,4}/g).join(' ');
      if (value.length > 19) value = value.substr(0, 19);
    }
    
    setCardData({
      ...cardData,
      cardNumber: value,
      cardType: cardType
    });
  };

  const handleExpiryChange = (e) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length >= 2) {
      value = value.substring(0, 2) + '/' + value.substring(2, 4);
    }
    setCardData({ ...cardData, expiryDate: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setProcessing(true);

    const transactionId = paymentMethod === 'cash' ? null : 'TXN' + Date.now();
    const taxesAndFeesAmount = Math.round((bookingData.totalAmount || venuePrice + cateringTotal) * 0.18);
    const baseAmount = bookingData.totalAmount || (venuePrice + cateringTotal);
    const paidAmount = baseAmount + taxesAndFeesAmount;

    try {
      if (paymentMethod !== 'cash') {
        await new Promise((resolve) => setTimeout(resolve, 2500));
      }

      const paymentPayload = {
        amount: paidAmount,
        paymentMethod,
        gateway: paymentMethod === 'cash' ? 'manual' : 'razorpay',
        gatewayTransactionId: transactionId,
        paymentStatus: paymentMethod === 'cash' ? 'pending' : 'completed'
      };

      if (bookingData.bookingId) {
        paymentPayload.bookingId = bookingData.bookingId;
      }
      if (bookingData.orderId) {
        paymentPayload.orderId = bookingData.orderId;
      }

      const response = await createAuthenticatedRequest(`${API_BASE}/api/payments`, {
        method: 'POST',
        body: JSON.stringify(paymentPayload)
      });

      const data = await response.json();

      if (!data.success) {
        throw new Error(data.error || 'Payment recording failed');
      }

      setProcessing(false);
      setSuccess(true);

      setTimeout(() => {
        navigate('/profile', {
          state: {
            paymentSuccess: true,
            activeTab: 'payments',
            bookingDetails: {
              ...bookingData,
              paymentMethod,
              transactionId
            }
          }
        });
      }, 1200);
    } catch (error) {
      console.error('Payment error:', error);
      setProcessing(false);
      handleAuthError(error);
      showToast(error.message || 'Payment failed. Please try again.', 'error');
    }
  };

  if (success) {
    return (
      <section className="py-20 bg-gradient-to-b from-green-50 to-white min-h-screen flex items-center justify-center">
        <div className="max-w-md w-full mx-auto px-4">
          <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <i className="fas fa-check-circle text-5xl text-green-600"></i>
            </div>
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              {paymentMethod === 'cash' ? 'Cash on Delivery Selected!' : 'Payment Successful!'}
            </h2>
            <p className="text-gray-600 mb-2">
              {paymentMethod === 'cash'
                ? 'Your COD payment has been recorded.'
                : bookingData.orderId
                  ? 'Your order has been confirmed.'
                  : 'Your booking has been confirmed.'}
            </p>
            <p className="text-sm text-gray-500 mb-6">You will receive a confirmation email shortly.</p>
            <div className="animate-spin inline-block w-6 h-6 border-4 border-pink-600 border-t-transparent rounded-full"></div>
            <p className="text-sm text-gray-500 mt-4">Redirecting...</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-12 md:py-20 bg-gradient-to-b from-gray-50 to-white min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="mb-8 text-center">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2 section-heading">Secure Payment</h1>
            <p className="text-gray-600">Complete your booking with a secure payment</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Order Summary */}
            <div className="md:col-span-1">
              <div className="bg-white rounded-xl shadow-lg p-6 sticky top-24">
                <h3 className="text-xl font-bold text-gray-800 mb-6 border-b pb-3">Order Summary</h3>
                
                {bookingData.venueName && (
                  <div className="mb-4">
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-gray-700 font-medium">Venue</span>
                      <span className="text-gray-800 font-semibold">{venuePrice}</span>
                    </div>
                    <p className="text-sm text-gray-500">{bookingData.venueName}</p>
                  </div>
                )}

                {cateringTotal > 0 && (
                  <div className="mb-4 pb-4 border-b">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-700">Catering</span>
                      <span className="text-gray-800 font-semibold">₹{cateringTotal.toLocaleString()}</span>
                    </div>
                  </div>
                )}

                <div className="mb-4 pb-4 border-b">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-500 text-sm">Taxes & Fees</span>
                    <span className="text-gray-600 text-sm">+{taxesAndFees.toLocaleString()}</span>
                  </div>
                </div>

                <div className="flex justify-between items-center pt-4">
                  <span className="text-xl font-bold text-gray-800">Total</span>
                  <span className="text-2xl font-bold text-pink-600">
                    {finalAmount.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            {/* Payment Form */}
            <div className="md:col-span-2">
              <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
                <h3 className="text-xl font-bold text-gray-800 mb-6">Payment Method</h3>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('cash')}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      paymentMethod === 'cash'
                        ? 'border-pink-600 bg-pink-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <i className="fas fa-money-bill-wave text-2xl mb-2 text-green-600"></i>
                    <p className="text-sm font-medium">Cash on Delivery</p>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      paymentMethod === 'card'
                        ? 'border-pink-600 bg-pink-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <i className="fas fa-credit-card text-2xl mb-2 text-pink-600"></i>
                    <p className="text-sm font-medium">Card</p>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('upi')}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      paymentMethod === 'upi'
                        ? 'border-pink-600 bg-pink-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <i className="fab fa-google-pay text-2xl mb-2 text-blue-600"></i>
                    <p className="text-sm font-medium">UPI</p>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('netbanking')}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      paymentMethod === 'netbanking'
                        ? 'border-pink-600 bg-pink-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <i className="fas fa-university text-2xl mb-2 text-green-600"></i>
                    <p className="text-sm font-medium">Net Banking</p>
                  </button>
                </div>

                <form onSubmit={handleSubmit}>
                  {paymentMethod === 'card' && (
                    <div className="space-y-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Card Number
                        </label>
                        <div className="relative">
                          <input
                            type="text"
                            id="cardNumber"
                            name="cardNumber"
                            maxLength="19"
                            placeholder="1234 5678 9012 3456"
                            value={cardData.cardNumber}
                            onChange={handleCardNumberChange}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                            required
                          />
                          {cardData.cardType && (
                            <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                              <span className="text-xs bg-pink-100 text-pink-700 px-2 py-1 rounded">
                                {cardData.cardType}
                              </span>
                            </div>
                          )}
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Cardholder Name
                        </label>
                        <input
                          type="text"
                          id="cardName"
                          name="cardName"
                          placeholder="John Doe"
                          value={cardData.cardName}
                          onChange={(e) => setCardData({ ...cardData, cardName: e.target.value })}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                          required
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Expiry Date
                          </label>
                          <input
                            type="text"
                            id="expiryDate"
                            name="expiryDate"
                            placeholder="MM/YY"
                            maxLength="5"
                            value={cardData.expiryDate}
                            onChange={handleExpiryChange}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                            required
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            CVV
                          </label>
                          <input
                            type="text"
                            id="cvv"
                            name="cvv"
                            placeholder="123"
                            maxLength="4"
                            value={cardData.cvv}
                            onChange={(e) => setCardData({ ...cardData, cvv: e.target.value.replace(/\D/g, '') })}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                            required
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {paymentMethod === 'upi' && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        UPI ID
                      </label>
                      <input
                        type="text"
                        id="upiId"
                        name="upiId"
                        placeholder="yourname@upi"
                        value={upiId}
                        onChange={(e) => setUpiId(e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                        required
                      />
                      <p className="text-xs text-gray-500 mt-2">Example: name@paytm, name@phonepe</p>
                    </div>
                  )}

                  {paymentMethod === 'netbanking' && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Select Bank
                      </label>
                      <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent">
                        <option>State Bank of India</option>
                        <option>HDFC Bank</option>
                        <option>ICICI Bank</option>
                        <option>Axis Bank</option>
                        <option>Kotak Mahindra Bank</option>
                      </select>
                    </div>
                  )}

                  <div className="mt-8 pt-6 border-t">
                    <button
                      type="submit"
                      disabled={processing}
                      className="w-full bg-gradient-to-r from-pink-600 to-purple-600 text-white py-4 rounded-lg font-semibold text-lg hover:from-pink-700 hover:to-purple-700 transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                    >
                      {processing ? (
                        <>
                          <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent mr-2"></div>
                          Processing...
                        </>
                      ) : (
                        <>
                          <i className="fas fa-lock mr-2"></i>
                          {paymentMethod === 'cash' ? `Confirm COD - ₹${finalAmount.toLocaleString()}` : `Pay ₹${finalAmount.toLocaleString()}`}
                        </>
                      )}
                    </button>
                    <p className="text-xs text-center text-gray-500 mt-3">
                      <i className="fas fa-shield-alt mr-1"></i>
                      Your payment information is secure and encrypted
                    </p>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Payment;

