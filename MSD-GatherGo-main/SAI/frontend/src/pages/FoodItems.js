import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { cateringData } from '../data/cateringData';
import { useApp } from '../context/AppContext';
import OrderForm from '../components/OrderForm';

const FoodItems = () => {
  const { style, type, category } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useApp();
  const [selectedItem, setSelectedItem] = useState(null);
  const [showOrderForm, setShowOrderForm] = useState(false);
  
  const typeLabel = type === 'veg' ? 'Veg' : 'Non-Veg';
  const styleLabel = style === 'buffet' ? 'Buffet' : 'Table Dining';
  const categoryTitle = category.charAt(0).toUpperCase() + category.slice(1);
  
  const items = cateringData[type]?.[category] || [];

  const handlePlaceOrder = (item) => {
    setSelectedItem(item);
    setShowOrderForm(true);
  };

  const handleCloseOrderForm = () => {
    setShowOrderForm(false);
    setSelectedItem(null);
  };

  return (
    <section className="py-12 md:py-20 bg-gradient-to-b from-gray-50 to-white min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <button 
          onClick={() => navigate(`/catering/${style}/${type}`)} 
          className="text-sm text-pink-600 hover:text-pink-800 font-medium mb-6 inline-flex items-center transition-colors"
        >
          <i className="fas fa-arrow-left mr-2"></i> Back to Categories
        </button>
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 section-heading mb-3">
            {typeLabel} {categoryTitle} ({styleLabel})
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Browse delicious dishes available for this category. Click 'Add to Cart' to include them in your event quote.
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.length > 0 ? (
            items.map((item, index) => (
              <div 
                key={index} 
                className="bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col hover-card border border-gray-100 hover:border-pink-300 transition-all duration-300 transform hover:scale-105"
              >
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover transform transition-transform duration-500 hover:scale-110" 
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80';
                    }}
                    loading="lazy"
                  />
                  <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full">
                    <span className="text-pink-600 font-bold">₹{item.price}</span>
                  </div>
                </div>
                <div className="p-5 flex-grow flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">{item.name}</h3>
                    <p className="text-xl font-bold text-pink-600 mb-4">₹{item.price.toLocaleString()}</p>
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => addToCart(item.name, item.price, item.image)}
                      className="flex-1 bg-gradient-to-r from-pink-600 to-purple-600 text-white px-3 py-3 rounded-lg hover:from-pink-700 hover:to-purple-700 transition-all duration-300 text-sm font-semibold shadow-md flex items-center justify-center transform hover:scale-105"
                    >
                      <i className="fas fa-cart-plus mr-2"></i> Add to Cart
                    </button>
                    <button
                      onClick={() => handlePlaceOrder(item)}
                      className="flex-1 bg-gradient-to-r from-green-600 to-green-700 text-white px-3 py-3 rounded-lg hover:from-green-700 hover:to-green-800 transition-all duration-300 text-sm font-semibold shadow-md flex items-center justify-center transform hover:scale-105"
                    >
                      <i className="fas fa-shopping-bag mr-2"></i> Place Order
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-16">
              <i className="fas fa-utensils text-6xl text-gray-300 mb-4"></i>
              <p className="text-gray-500 text-xl">No items found for this category.</p>
            </div>
          )}
        </div>
      </div>
      
      {/* Order Form Modal */}
      {showOrderForm && selectedItem && (
        <OrderForm
          item={selectedItem}
          onClose={handleCloseOrderForm}
          style={style}
          type={type}
          category={category}
        />
      )}
    </section>
  );
};

export default FoodItems;
