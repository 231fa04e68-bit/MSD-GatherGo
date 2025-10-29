import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const CateringServices = () => {
  const navigate = useNavigate();
  
  const defaultImage = 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80';
  
  return (
    <>
      <section className="relative bg-cover bg-center h-[40vh] flex items-center" style={{ backgroundImage: `url('${defaultImage}')` }}>
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/40"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 font-['Playfair_Display',_serif] hero-text-shadow">
            Catering Services
          </h1>
          <p className="text-xl text-white max-w-2xl mx-auto hero-text-shadow">
            Exquisite menus for every taste and occasion
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-gradient-to-b from-white to-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <button 
              onClick={() => navigate('/services')} 
              className="text-sm text-pink-600 hover:text-pink-800 font-medium mb-6 inline-flex items-center transition-colors"
            >
              <i className="fas fa-arrow-left mr-2"></i> Back to Services
            </button>
          </div>
          
          <p className="text-center text-gray-600 max-w-3xl mx-auto mb-16 text-lg leading-relaxed">
            Choose your preferred dining style. We offer exquisite menus for both buffet and table service, with options to suit every palate and occasion.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <Link 
              to="/catering/buffet" 
              className="group bg-white rounded-2xl shadow-xl overflow-hidden hover-card cursor-pointer border-2 border-transparent hover:border-pink-300 transition-all duration-300"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
                  alt="Buffet System"
                  className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-110"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = defaultImage;
                  }}
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                <div className="absolute top-6 right-6 w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center shadow-xl">
                  <i className="fas fa-utensils text-white text-2xl"></i>
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-3xl font-bold text-pink-600 mb-3">Buffet Style</h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  A wide variety of dishes displayed for guests to serve themselves. Ideal for larger gatherings and casual celebrations.
                </p>
                <div className="flex items-center text-pink-600 font-semibold group-hover:translate-x-2 transition-transform">
                  Explore Menu <i className="fas fa-arrow-right ml-2"></i>
                </div>
              </div>
            </Link>
            
            <Link 
              to="/catering/tableDining" 
              className="group bg-white rounded-2xl shadow-xl overflow-hidden hover-card cursor-pointer border-2 border-transparent hover:border-purple-300 transition-all duration-300"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1556911220-bff31c812dba?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
                  alt="Table Dining"
                  className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-110"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = defaultImage;
                  }}
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                <div className="absolute top-6 right-6 w-16 h-16 bg-gradient-to-br from-purple-500 to-indigo-500 rounded-full flex items-center justify-center shadow-xl">
                  <i className="fas fa-concierge-bell text-white text-2xl"></i>
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-3xl font-bold text-purple-600 mb-3">Table Dining</h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  Elegant plated service delivered directly to your guests' tables. Perfect for formal events and intimate gatherings.
                </p>
                <div className="flex items-center text-purple-600 font-semibold group-hover:translate-x-2 transition-transform">
                  Explore Menu <i className="fas fa-arrow-right ml-2"></i>
                </div>
              </div>
            </Link>
          </div>

          {/* Features Section */}
          <div className="mt-20 max-w-4xl mx-auto">
            <h3 className="text-3xl font-bold text-center text-gray-800 mb-12 section-heading">Why Choose Our Catering?</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center p-6 bg-white rounded-xl shadow-lg">
                <div className="w-16 h-16 bg-gradient-to-r from-pink-500 to-red-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <i className="fas fa-star text-white text-2xl"></i>
                </div>
                <h4 className="font-bold text-lg text-gray-800 mb-2">Premium Quality</h4>
                <p className="text-gray-600 text-sm">Fresh ingredients and authentic flavors</p>
              </div>
              <div className="text-center p-6 bg-white rounded-xl shadow-lg">
                <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <i className="fas fa-users text-white text-2xl"></i>
                </div>
                <h4 className="font-bold text-lg text-gray-800 mb-2">Experienced Chefs</h4>
                <p className="text-gray-600 text-sm">Professional culinary team at your service</p>
              </div>
              <div className="text-center p-6 bg-white rounded-xl shadow-lg">
                <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-teal-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <i className="fas fa-leaf text-white text-2xl"></i>
                </div>
                <h4 className="font-bold text-lg text-gray-800 mb-2">Dietary Options</h4>
                <p className="text-gray-600 text-sm">Accommodate all dietary requirements</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default CateringServices;
