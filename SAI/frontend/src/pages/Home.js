import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <>
      <section className="relative bg-cover bg-center h-[70vh] md:h-screen flex items-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')" }}>
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/40"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex items-center justify-center h-full">
          <div className="text-center max-w-4xl">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 font-['Playfair_Display',_serif] hero-text-shadow animate-fade-in">
              Welcome to GatherGO
            </h1>
            <p className="text-xl md:text-2xl text-white max-w-2xl mx-auto mb-10 hero-text-shadow leading-relaxed">
              Transforming your special moments into unforgettable experiences with seamless planning and flawless execution.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link to="/services" className="bg-gradient-to-r from-pink-600 to-purple-600 text-white font-semibold py-4 px-10 rounded-lg hover:from-pink-700 hover:to-purple-700 transition-all duration-300 text-lg shadow-xl transform hover:scale-105">
                <i className="fas fa-calendar-check mr-2"></i>Explore Services
              </Link>
              <Link to="/gallery" className="bg-white/90 text-pink-600 font-semibold py-4 px-10 rounded-lg hover:bg-white transition-all duration-300 text-lg shadow-xl transform hover:scale-105">
                <i className="fas fa-images mr-2"></i>View Gallery
              </Link>
            </div>
          </div>
        </div>
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <i className="fas fa-chevron-down text-white text-2xl"></i>
        </div>
      </section>
      
      <section className="py-20 md:py-28 bg-gradient-to-b from-white to-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4 section-heading">How It Works</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">Simple steps to create your perfect event</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            <div className="flex flex-col items-center text-center group">
              <div className="w-24 h-24 bg-gradient-to-br from-pink-500 to-pink-600 text-white rounded-full flex items-center justify-center mb-6 text-4xl font-bold shadow-lg transform group-hover:scale-110 transition-all duration-300">
                1
              </div>
              <h3 className="text-2xl font-semibold text-gray-800 mb-3">Browse & Select</h3>
              <p className="text-gray-600 leading-relaxed">Explore our wide range of services, venues, and catering options. Choose what fits your event perfectly.</p>
            </div>
            <div className="flex flex-col items-center text-center group">
              <div className="w-24 h-24 bg-gradient-to-br from-purple-500 to-purple-600 text-white rounded-full flex items-center justify-center mb-6 text-4xl font-bold shadow-lg transform group-hover:scale-110 transition-all duration-300">
                2
              </div>
              <h3 className="text-2xl font-semibold text-gray-800 mb-3">Customize & Plan</h3>
              <p className="text-gray-600 leading-relaxed">Work with our experts to customize details, select themes, and finalize the plan for your special day.</p>
            </div>
            <div className="flex flex-col items-center text-center group">
              <div className="w-24 h-24 bg-gradient-to-br from-green-500 to-green-600 text-white rounded-full flex items-center justify-center mb-6 text-4xl font-bold shadow-lg transform group-hover:scale-110 transition-all duration-300">
                3
              </div>
              <h3 className="text-2xl font-semibold text-gray-800 mb-3">Enjoy Your Event</h3>
              <p className="text-gray-600 leading-relaxed">Relax and enjoy your perfectly executed event while we handle all the logistics and coordination.</p>
            </div>
          </div>
        </div>
      </section>
      
      <section className="py-20 md:py-28 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4 section-heading">Featured Services</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">Discover our premium event management services</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Link to="/wedding-planning" className="bg-white p-8 rounded-2xl shadow-lg text-center hover-card cursor-pointer transform transition-all duration-300 border border-gray-100 hover:border-pink-300">
              <div className="w-20 h-20 bg-gradient-to-r from-pink-500 to-red-500 rounded-full mx-auto flex items-center justify-center mb-6 shadow-xl transform hover:scale-110 transition-all">
                <i className="fas fa-ring text-white text-3xl"></i>
              </div>
              <h3 className="text-2xl font-semibold text-gray-800 mb-3">Wedding Planning</h3>
              <p className="text-gray-600 leading-relaxed">Comprehensive planning for your dream wedding, from venue to vendors.</p>
            </Link>
            
            <Link to="/venues/corporate" className="bg-white p-8 rounded-2xl shadow-lg text-center hover-card cursor-pointer transform transition-all duration-300 border border-gray-100 hover:border-blue-300">
              <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full mx-auto flex items-center justify-center mb-6 shadow-xl transform hover:scale-110 transition-all">
                <i className="fas fa-briefcase text-white text-3xl"></i>
              </div>
              <h3 className="text-2xl font-semibold text-gray-800 mb-3">Corporate Events</h3>
              <p className="text-gray-600 leading-relaxed">Professional management for conferences, meetings, and corporate parties.</p>
            </Link>
            
            <Link to="/catering" className="bg-white p-8 rounded-2xl shadow-lg text-center hover-card cursor-pointer transform transition-all duration-300 border border-gray-100 hover:border-yellow-300">
              <div className="w-20 h-20 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full mx-auto flex items-center justify-center mb-6 shadow-xl transform hover:scale-110 transition-all">
                <i className="fas fa-utensils text-white text-3xl"></i>
              </div>
              <h3 className="text-2xl font-semibold text-gray-800 mb-3">Catering Services</h3>
              <p className="text-gray-600 leading-relaxed">Delicious and diverse menu options tailored to your event's theme and taste.</p>
            </Link>
          </div>
          
          <div className="text-center mt-12">
            <Link to="/services" className="inline-flex items-center text-pink-600 font-semibold hover:text-pink-800 transition duration-300 text-lg group">
              View All Services 
              <i className="fas fa-arrow-right ml-2 transform group-hover:translate-x-1 transition-transform"></i>
            </Link>
          </div>
        </div>
      </section>
      
      <section className="py-20 md:py-28 bg-gradient-to-br from-pink-50 to-purple-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4 section-heading">What Our Clients Say</h2>
          <p className="text-lg text-gray-600 mb-12 max-w-2xl mx-auto">Don't just take our word for it - hear from our satisfied clients</p>
          <div className="max-w-4xl mx-auto">
            <div className="relative bg-white p-10 md:p-12 rounded-2xl shadow-xl">
              <i className="fas fa-quote-left text-pink-400 text-5xl absolute top-6 left-6 opacity-20"></i>
              <p className="text-xl md:text-2xl text-gray-700 italic mb-8 leading-relaxed relative z-10">
                "GatherGO made our wedding absolutely magical! Their attention to detail and creative ideas were incredible. Everything was seamless from planning to execution. Highly recommend!"
              </p>
              <div className="flex items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 flex items-center justify-center text-white text-xl font-bold mr-4">
                  NR
                </div>
                <div className="text-left">
                  <p className="text-xl font-bold text-gray-800">Neha & Rohan</p>
                  <p className="text-pink-600">Mumbai</p>
                  <div className="flex text-yellow-400 mt-2">
                    {[...Array(5)].map((_, i) => (
                      <i key={i} className="fas fa-star"></i>
                    ))}
                  </div>
                </div>
              </div>
              <i className="fas fa-quote-right text-pink-400 text-5xl absolute bottom-6 right-6 opacity-20"></i>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
