import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';

const BookingForm = () => {
  const { hotelName } = useParams();
  const navigate = useNavigate();
  const { cartItems, clearCart } = useApp();
  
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
  
  const today = new Date().toISOString().split('T')[0];
  
  const handleSubmit = (e) => {
    e.preventDefault();
    
    let confirmationMessage = `Booking Request Confirmation:\n\nThank you, ${formData.name}! Your request for ${decodeURIComponent(hotelName)} has been submitted.\n\nDetails:\n- Event Type: ${formData.eventType}\n- Date: ${formData.eventDate}\n- Guests: ${formData.guestCount}\n- Contact: ${formData.email} / ${formData.phone}\n`;
    
    if (guestFile) {
      confirmationMessage += `- Guest List File: ${guestFile.name}\n`;
    }
    
    if (formData.notes) {
      confirmationMessage += `- Notes: ${formData.notes}\n`;
    }
    
    if (cartItems.length > 0) {
      confirmationMessage += `\nCatering Order (${cartItems.length} item types):\n`;
      let total = 0;
      let totalQuantity = 0;
      cartItems.forEach(item => {
        confirmationMessage += `- ${item.name} (x${item.quantity}): ₹${(item.price * item.quantity).toLocaleString()}\n`;
        total += item.price * item.quantity;
        totalQuantity += item.quantity;
      });
      confirmationMessage += `Total Items: ${totalQuantity}\nCatering Total: ₹${total.toLocaleString()}\n`;
    }
    
    confirmationMessage += `\nOur team will contact you shortly to confirm availability and finalize details.`;
    
    alert(confirmationMessage);
    clearCart();
    setFormData({ name: '', email: '', phone: '', eventType: '', eventDate: '', guestCount: '', notes: '' });
    setGuestFile(null);
    navigate('/home');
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
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500"
                  id="bookingName"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="bookingEmail">Email Address *</label>
                <input
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500"
                  id="bookingEmail"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="bookingPhone">Phone Number *</label>
                <input
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500"
                  id="bookingPhone"
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                />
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
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="eventDate">Preferred Event Date *</label>
                <input
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500"
                  id="eventDate"
                  type="date"
                  required
                  min={today}
                  value={formData.eventDate}
                  onChange={(e) => setFormData({ ...formData, eventDate: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="guestCount">Estimated Guests *</label>
                <input
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500"
                  id="guestCount"
                  type="number"
                  min="1"
                  placeholder="e.g., 150"
                  required
                  value={formData.guestCount}
                  onChange={(e) => setFormData({ ...formData, guestCount: e.target.value })}
                />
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
                onClick={(e) => {
                  e.preventDefault();
                  const form = e.target.closest('form');
                  if (form.checkValidity()) {
                    handleSubmit(e);
                    // Navigate to payment after showing confirmation (if user wants to proceed with payment)
                    setTimeout(() => {
                      const totalCatering = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
                      const venuePriceNum = 150000; // Default or extract from venue
                      navigate('/payment', {
                        state: {
                          venueName: hotelName,
                          venuePrice: venuePriceNum,
                          cateringTotal: totalCatering,
                          totalAmount: venuePriceNum + totalCatering,
                          bookingDetails: formData
                        }
                      });
                    }, 2000);
                  }
                }}
              >
                <i className="fas fa-lock mr-2"></i>Proceed to Payment
              </button>
              <p className="text-xs text-gray-500 mt-3 flex items-center justify-center">
                <i className="fas fa-shield-alt mr-2 text-green-500"></i>
                Secure payment gateway | We'll contact you within 24 hours to confirm details.
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default BookingForm;

