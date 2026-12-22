import React, { useState, useEffect } from 'react';
import { createAuthenticatedRequest, getTokenFromStorage } from '../utils/authUtils';
import { showToast } from '../utils/environment';
import { API_BASE } from '../config/api';

const Contact = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    emailAddress: '',
    phoneNumber: '',
    message: ''
  });

  const [budgetData, setBudgetData] = useState({
    venue: '',
    catering: '',
    decor: '',
    photo: ''
  });

  const [showTotal, setShowTotal] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  const [reviews, setReviews] = useState([]);
  const [averageRating, setAverageRating] = useState(0);
  const [totalReviews, setTotalReviews] = useState(0);
  const [reviewForm, setReviewForm] = useState({ rating: 5, comment: '' });
  const [submittingReview, setSubmittingReview] = useState(false);
  const [hoverRating, setHoverRating] = useState(0);

  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    try {
      const response = await fetch(`${API_BASE}/api/reviews`);
      const data = await response.json();
      if (data.success) {
        setReviews(data.reviews || []);
        setAverageRating(data.averageRating || 0);
        setTotalReviews(data.totalReviews || 0);
      }
    } catch (error) {
      console.error('Error fetching reviews:', error);
    }
  };

  const renderStars = (rating, size = 'text-lg') => {
    return (
      <div className={`flex gap-1 ${size}`}>
        {[1, 2, 3, 4, 5].map((star) => (
          <i
            key={star}
            className={`fas fa-star ${star <= Math.round(rating) ? 'text-yellow-400' : 'text-gray-300'}`}
          ></i>
        ))}
      </div>
    );
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    const token = getTokenFromStorage();
    if (!token) {
      showToast('Please log in to submit a review', 'warning');
      return;
    }

    if (reviewForm.comment.trim().length < 10) {
      showToast('Review must be at least 10 characters', 'error');
      return;
    }

    setSubmittingReview(true);
    try {
      const response = await createAuthenticatedRequest(`${API_BASE}/api/reviews`, {
        method: 'POST',
        body: JSON.stringify({
          rating: reviewForm.rating,
          comment: reviewForm.comment.trim()
        })
      });

      const data = await response.json();
      if (data.success) {
        showToast(data.message || 'Thank you for your review!', 'success');
        setReviewForm({ rating: 5, comment: '' });
        fetchReviews();
      } else {
        showToast(data.error || 'Failed to submit review', 'error');
      }
    } catch (error) {
      console.error('Review submit error:', error);
      showToast('Failed to submit review. Please try again.', 'error');
    } finally {
      setSubmittingReview(false);
    }
  };

  const faqItems = [
    { 
      id: 1, 
      question: 'What types of events do you manage?', 
      answer: 'We manage a wide range of events including weddings (destination, traditional, contemporary), corporate events (conferences, meetings, product launches), social gatherings (birthdays, anniversaries, parties), and more. We offer fully customizable packages tailored to your needs.' 
    },
    { 
      id: 2, 
      question: 'How far in advance should I book?', 
      answer: 'For large events like weddings or major corporate functions, we recommend booking 6-12 months in advance. For smaller parties or events, 2-4 months is usually sufficient. However, we can sometimes accommodate last-minute requests depending on availability.' 
    },
    { 
      id: 3, 
      question: 'What areas do you service?', 
      answer: 'GatherGO is headquartered in Mumbai, but we operate and manage events across all major cities in India, including Delhi, Bangalore, Jaipur, Goa, Hyderabad, Chennai, and more. Contact us to discuss your specific location needs.' 
    },
    { 
      id: 4, 
      question: 'Can you accommodate dietary restrictions?', 
      answer: 'Absolutely! We work closely with our catering partners to accommodate various dietary needs, including vegetarian, vegan, gluten-free, Jain, allergies, and other specific requirements. Please let us know your needs during the planning phase.' 
    }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    showToast(
      `Thank you, ${formData.fullName}! Your message has been received. We'll get back to you at ${formData.emailAddress} soon.`,
      'success'
    );
    setFormData({ fullName: '', emailAddress: '', phoneNumber: '', message: '' });
  };

  const calculateBudget = () => {
    const total = (parseInt(budgetData.venue) || 0) + 
                  (parseInt(budgetData.catering) || 0) + 
                  (parseInt(budgetData.decor) || 0) + 
                  (parseInt(budgetData.photo) || 0);
    if (total > 0) {
      setShowTotal(true);
    }
  };

  const getTotalCost = () => {
    return (parseInt(budgetData.venue) || 0) + 
           (parseInt(budgetData.catering) || 0) + 
           (parseInt(budgetData.decor) || 0) + 
           (parseInt(budgetData.photo) || 0);
  };

  const toggleFaq = (id) => {
    setOpenFaq(openFaq === id ? null : id);
  };

  return (
    <>
      <section className="relative bg-cover bg-center h-[40vh] flex items-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1423666639041-f56000c27a9a?w=1920&q=80')" }}>
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/40"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 font-['Playfair_Display',_serif] hero-text-shadow">
            Get In Touch
          </h1>
          <p className="text-xl text-white max-w-2xl mx-auto hero-text-shadow">
            Have questions or ready to start planning? We're here to help!
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-gradient-to-b from-white to-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
            {/* Contact Form */}
            <div className="lg:col-span-3">
              <div className="bg-white p-8 md:p-10 rounded-2xl shadow-xl border border-gray-100">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-pink-600 to-purple-600 rounded-lg flex items-center justify-center mr-4">
                    <i className="fas fa-envelope text-white text-xl"></i>
                  </div>
                  <h3 className="text-3xl font-bold text-gray-800">Send Us a Message</h3>
                </div>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="contactFullName" className="block text-sm font-semibold text-gray-700 mb-2">
                      Full Name <span className="text-pink-600">*</span>
                    </label>
                    <input
                      type="text"
                      id="contactFullName"
                      name="fullName"
                      required
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all"
                      placeholder="Your full name"
                    />
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="contactEmail" className="block text-sm font-semibold text-gray-700 mb-2">
                        Email Address <span className="text-pink-600">*</span>
                      </label>
                      <input
                        type="email"
                        id="contactEmail"
                        name="emailAddress"
                        required
                        value={formData.emailAddress}
                        onChange={(e) => setFormData({ ...formData, emailAddress: e.target.value })}
                        className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all"
                        placeholder="your.email@example.com"
                      />
                    </div>
                    <div>
                      <label htmlFor="contactPhone" className="block text-sm font-semibold text-gray-700 mb-2">
                        Phone Number <span className="text-pink-600">*</span>
                      </label>
                      <input
                        type="tel"
                        id="contactPhone"
                        name="phoneNumber"
                        required
                        value={formData.phoneNumber}
                        onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                        className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all"
                        placeholder="+91 98765 43210"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label htmlFor="contactMessage" className="block text-sm font-semibold text-gray-700 mb-2">
                      Message <span className="text-pink-600">*</span>
                    </label>
                    <textarea
                      id="contactMessage"
                      name="message"
                      rows="5"
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all resize-none"
                      placeholder="Tell us about your event requirements..."
                    ></textarea>
                  </div>
                  
                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-pink-600 to-purple-600 text-white py-4 px-6 rounded-lg hover:from-pink-700 hover:to-purple-700 transition-all duration-300 font-semibold text-lg shadow-lg transform hover:scale-105"
                  >
                    <i className="fas fa-paper-plane mr-2"></i>Send Message
                  </button>
                </form>
              </div>
            </div>
            
            {/* Sidebar */}
            <div className="lg:col-span-2 space-y-6">
              {/* Contact Info */}
              <div className="bg-gradient-to-br from-pink-50 to-purple-50 p-8 rounded-2xl shadow-lg border border-pink-100">
                <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                  <i className="fas fa-info-circle text-pink-600 mr-3"></i>Contact Information
                </h3>
                <ul className="space-y-4">
                  <li className="flex items-start">
                    <i className="fas fa-map-marker-alt text-pink-600 text-xl mt-1 mr-4 w-6"></i>
                    <div>
                      <p className="font-semibold text-gray-800">Address</p>
                      <p className="text-gray-600">123, Event Plaza, Mumbai, Maharashtra, India</p>
                    </div>
                  </li>
                  <li className="flex items-center">
                    <i className="fas fa-phone text-pink-600 text-xl mr-4 w-6"></i>
                    <div>
                      <p className="font-semibold text-gray-800">Phone</p>
                      <a href="tel:+91999673984" className="text-gray-600 hover:text-pink-600">+91 999 673 984</a>
                    </div>
                  </li>
                  <li className="flex items-center">
                    <i className="fas fa-envelope text-pink-600 text-xl mr-4 w-6"></i>
                    <div>
                      <p className="font-semibold text-gray-800">Email</p>
                      <a href="mailto:support@gathergo.com" className="text-gray-600 hover:text-pink-600">support@gathergo.com</a>
                    </div>
                  </li>
                  <li className="flex items-center">
                    <i className="fas fa-clock text-pink-600 text-xl mr-4 w-6"></i>
                    <div>
                      <p className="font-semibold text-gray-800">Business Hours</p>
                      <p className="text-gray-600">Mon - Sat: 9:00 AM - 6:00 PM</p>
                    </div>
                  </li>
                </ul>
              </div>
              
              {/* Budget Estimator */}
              <div className="bg-gradient-to-br from-purple-50 to-indigo-50 p-8 rounded-2xl shadow-lg border border-purple-100">
                <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                  <i className="fas fa-calculator text-purple-600 mr-3"></i>Budget Estimator
                </h3>
                <div className="space-y-4 mb-6">
                  <div>
                    <label htmlFor="venueCost" className="flex items-center text-sm font-semibold text-gray-700 mb-2">
                      <i className="fas fa-landmark text-purple-500 mr-2"></i> Venue Cost (₹)
                    </label>
                    <input
                      type="number"
                      id="venueCost"
                      name="venueCost"
                      placeholder="e.g., 50000"
                      value={budgetData.venue}
                      onChange={(e) => setBudgetData({ ...budgetData, venue: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                      min="0"
                    />
                  </div>
                  <div>
                    <label htmlFor="cateringCost" className="flex items-center text-sm font-semibold text-gray-700 mb-2">
                      <i className="fas fa-utensils text-yellow-600 mr-2"></i> Catering Cost (₹)
                    </label>
                    <input
                      type="number"
                      id="cateringCost"
                      name="cateringCost"
                      placeholder="e.g., 30000"
                      value={budgetData.catering}
                      onChange={(e) => setBudgetData({ ...budgetData, catering: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all"
                      min="0"
                    />
                  </div>
                  <div>
                    <label htmlFor="decorCost" className="flex items-center text-sm font-semibold text-gray-700 mb-2">
                      <i className="fas fa-paint-roller text-green-500 mr-2"></i> Decor Cost (₹)
                    </label>
                    <input
                      type="number"
                      id="decorCost"
                      name="decorCost"
                      placeholder="e.g., 20000"
                      value={budgetData.decor}
                      onChange={(e) => setBudgetData({ ...budgetData, decor: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                      min="0"
                    />
                  </div>
                  <div>
                    <label htmlFor="photoCost" className="flex items-center text-sm font-semibold text-gray-700 mb-2">
                      <i className="fas fa-camera-retro text-indigo-500 mr-2"></i> Photo/Video Cost (₹)
                    </label>
                    <input
                      type="number"
                      id="photoCost"
                      placeholder="e.g., 15000"
                      value={budgetData.photo}
                      onChange={(e) => setBudgetData({ ...budgetData, photo: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                      min="0"
                    />
                  </div>
                </div>
                <button
                  onClick={calculateBudget}
                  className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-4 py-3 rounded-lg hover:from-purple-700 hover:to-indigo-700 transition-all duration-300 font-semibold shadow-lg transform hover:scale-105"
                >
                  <i className="fas fa-calculator mr-2"></i>Calculate Estimate
                </button>
                {showTotal && (
                  <div className={`mt-6 p-6 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-lg text-center transition-all duration-300 animate-slide-up`}>
                    <p className="text-sm font-medium mb-2">Estimated Total</p>
                    <p className="text-4xl font-bold">₹{getTotalCost().toLocaleString()}</p>
                    <p className="text-sm mt-2 opacity-90">This is a rough estimate. Contact us for a detailed quote.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
          
          {/* FAQ Section */}
          <div className="mt-16">
            <h3 className="text-3xl font-bold text-center text-gray-800 mb-10 section-heading">Frequently Asked Questions</h3>
            <div className="max-w-4xl mx-auto space-y-4">
              {faqItems.map((faq) => (
                <div key={faq.id} className="bg-white border-2 border-gray-200 rounded-xl shadow-md overflow-hidden hover-card">
                  <button
                    onClick={() => toggleFaq(faq.id)}
                    className="faq-question w-full flex justify-between items-center text-left p-6 bg-gradient-to-r from-white to-gray-50 hover:from-pink-50 hover:to-purple-50 focus:outline-none transition-all duration-200"
                  >
                    <span className="font-bold text-gray-800 text-lg pr-4">{faq.question}</span>
                    <i className={`fas fa-chevron-down faq-icon text-pink-600 transition-transform duration-300 ${openFaq === faq.id ? 'rotate-180' : ''}`}></i>
                  </button>
                  <div className={`faq-answer px-6 text-gray-700 leading-relaxed transition-all ${openFaq === faq.id ? 'open' : ''}`}>
                    {faq.answer}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Reviews & Ratings Section */}
          <div className="mt-16">
            <div className="text-center mb-10">
              <h3 className="text-3xl font-bold text-gray-800 mb-4 section-heading">Customer Reviews & Ratings</h3>
              <div className="flex flex-col items-center">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-5xl font-bold text-pink-600">{averageRating.toFixed(1)}</span>
                  <div>
                    {renderStars(averageRating, 'text-2xl')}
                    <p className="text-gray-500 text-sm mt-1">{totalReviews} review{totalReviews !== 1 ? 's' : ''}</p>
                  </div>
                </div>
                <p className="text-gray-600 max-w-xl">See what our customers say about GatherGO. Average rating is calculated from all submitted reviews.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
              {/* Submit Review Form */}
              <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
                <h4 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
                  <i className="fas fa-star text-yellow-400 mr-3"></i>Share Your Experience
                </h4>
                <form onSubmit={handleReviewSubmit} className="space-y-5">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Your Rating</label>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setReviewForm({ ...reviewForm, rating: star })}
                          onMouseEnter={() => setHoverRating(star)}
                          onMouseLeave={() => setHoverRating(0)}
                          className="text-3xl transition-transform hover:scale-110 focus:outline-none"
                        >
                          <i className={`fas fa-star ${star <= (hoverRating || reviewForm.rating) ? 'text-yellow-400' : 'text-gray-300'}`}></i>
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Your Review</label>
                    <textarea
                      rows="4"
                      required
                      minLength={10}
                      value={reviewForm.comment}
                      onChange={(e) => setReviewForm({ ...reviewForm, comment: e.target.value })}
                      placeholder="Tell us about your experience with GatherGO..."
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent resize-none"
                    ></textarea>
                  </div>
                  <button
                    type="submit"
                    disabled={submittingReview}
                    className="w-full bg-gradient-to-r from-pink-600 to-purple-600 text-white py-3 px-6 rounded-lg hover:from-pink-700 hover:to-purple-700 transition-all font-semibold disabled:opacity-50"
                  >
                    {submittingReview ? (
                      <>
                        <i className="fas fa-spinner fa-spin mr-2"></i>Submitting...
                      </>
                    ) : (
                      <>
                        <i className="fas fa-paper-plane mr-2"></i>Submit Review
                      </>
                    )}
                  </button>
                </form>
              </div>

              {/* Top Reviews Display */}
              <div className="space-y-4">
                <h4 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                  <i className="fas fa-trophy text-yellow-500 mr-3"></i>Top Reviews
                </h4>
                {reviews.length === 0 ? (
                  <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 text-center">
                    <i className="fas fa-comments text-gray-300 text-4xl mb-4"></i>
                    <p className="text-gray-500">No reviews yet. Be the first to share your experience!</p>
                  </div>
                ) : (
                  reviews.slice(0, 5).map((review, index) => (
                    <div key={review._id || index} className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 hover-card">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <p className="font-bold text-gray-800">{review.userName}</p>
                          <p className="text-xs text-gray-400">
                            {new Date(review.createdAt).toLocaleDateString('en-IN', {
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric'
                            })}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          {index === 0 && review.rating >= 4 && (
                            <span className="text-xs bg-yellow-100 text-yellow-700 px-2 py-1 rounded-full font-semibold">Top</span>
                          )}
                          {renderStars(review.rating)}
                        </div>
                      </div>
                      <p className="text-gray-600 leading-relaxed">{review.comment}</p>
                    </div>
                  ))
                )}
                {reviews.length > 5 && (
                  <p className="text-center text-sm text-gray-500">Showing top 5 of {totalReviews} reviews</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
