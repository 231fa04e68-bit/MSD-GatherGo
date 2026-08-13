import React from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';

const CateringOptions = () => {
  const { style } = useParams();
  const navigate = useNavigate();
  const diningStyle = style === 'buffet' ? 'Buffet Style' : 'Table Dining';

  return (
    <section className="py-16 md:py-20 bg-gray-50 min-h-[calc(100vh-14rem)]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <button onClick={() => navigate('/catering')} className="text-sm text-pink-600 hover:underline mb-4">
          <i className="fas fa-arrow-left mr-1"></i> Back to Dining Styles
        </button>
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 section-heading mb-12">
          Select Menu Type - {diningStyle}
        </h2>
        <p className="text-center text-gray-600 max-w-2xl mx-auto mb-16">
          Please choose between our vegetarian and non-vegetarian menu selections.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <Link
            to={`/catering/${style}/veg`}
            className="group bg-white rounded-2xl shadow-xl overflow-hidden hover-card cursor-pointer border-2 border-transparent hover:border-green-300 transition-all duration-300 transform hover:scale-105"
          >
            <div className="relative h-64 overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1540420775629-63e5e00abcfb?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1770&q=80"
                alt="Vegetarian Food"
                className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-110"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://images.unsplash.com/photo-1627907228175-2bf846a303b4?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1074&q=80';
                }}
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-green-600/80 via-transparent to-transparent"></div>
              <div className="absolute top-6 right-6 w-16 h-16 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center shadow-xl">
                <i className="fas fa-leaf text-white text-2xl"></i>
              </div>
              <div className="absolute bottom-6 left-6 text-white">
                <div className="text-3xl font-bold mb-1">Veg</div>
                <div className="text-sm opacity-90">Pure Vegetarian</div>
              </div>
            </div>
            <div className="p-8">
              <h3 className="text-2xl font-bold text-green-600 mb-3 flex items-center">
                <i className="fas fa-seedling mr-3"></i>
                Vegetarian Menu
              </h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                Explore our delicious and diverse plant-based options. From traditional Indian thalis to contemporary fusion dishes.
              </p>
              <div className="flex items-center text-green-600 font-semibold group-hover:translate-x-2 transition-transform">
                Explore Menu <i className="fas fa-arrow-right ml-2"></i>
              </div>
            </div>
          </Link>
          
          <Link
            to={`/catering/${style}/nonVeg`}
            className="group bg-white rounded-2xl shadow-xl overflow-hidden hover-card cursor-pointer border-2 border-transparent hover:border-red-300 transition-all duration-300 transform hover:scale-105"
          >
            <div className="relative h-64 overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1562967914-7b6d2e2b1e65?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1770&q=80"
                alt="Non-Vegetarian Food"
                className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-110"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://images.unsplash.com/photo-1606843049263-ab39a4d96e5f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1769&q=80';
                }}
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-red-600/80 via-transparent to-transparent"></div>
              <div className="absolute top-6 right-6 w-16 h-16 bg-gradient-to-br from-red-400 to-red-600 rounded-full flex items-center justify-center shadow-xl">
                <i className="fas fa-drumstick-bite text-white text-2xl"></i>
              </div>
              <div className="absolute bottom-6 left-6 text-white">
                <div className="text-3xl font-bold mb-1">Non-Veg</div>
                <div className="text-sm opacity-90">Meat & Seafood</div>
              </div>
            </div>
            <div className="p-8">
              <h3 className="text-2xl font-bold text-red-600 mb-3 flex items-center">
                <i className="fas fa-fire mr-3"></i>
                Non-Vegetarian Menu
              </h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                Discover our flavorful meat, poultry, and seafood selections. From tandoori delicacies to coastal curries.
              </p>
              <div className="flex items-center text-red-600 font-semibold group-hover:translate-x-2 transition-transform">
                Explore Menu <i className="fas fa-arrow-right ml-2"></i>
              </div>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CateringOptions;

