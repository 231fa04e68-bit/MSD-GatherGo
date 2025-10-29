import React from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';

const FoodCategories = () => {
  const { style, type } = useParams();
  const navigate = useNavigate();
  
  const typeLabel = type === 'veg' ? 'Veg' : 'Non-Veg';
  const styleLabel = style === 'buffet' ? 'Buffet' : 'Table Dining';
  
  const categories = [
    { name: 'Tiffins / Breakfast', value: 'tiffins', image: 'https://images.unsplash.com/photo-1585387867660-ec17b89a6f8d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1770&q=80' },
    { name: 'Lunch', value: 'lunch', image: 'https://images.unsplash.com/photo-1604467795348-f7c2b119951b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1770&q=80' },
    { name: 'Snacks / Starters', value: 'snacks', image: 'https://images.unsplash.com/photo-1598103442031-3cc7a7cf1816?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1770&q=80' },
    { name: 'Dinner', value: 'dinner', image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1770&q=80' }
  ];

  return (
    <section className="py-16 md:py-20 bg-gray-50 min-h-[calc(100vh-14rem)]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <button onClick={() => navigate(`/catering/${style}`)} className="text-sm text-pink-600 hover:underline mb-4">
          <i className="fas fa-arrow-left mr-1"></i> Back to Menu Types
        </button>
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 section-heading mb-12">
          {typeLabel} Menu Categories ({styleLabel})
        </h2>
        <p className="text-center text-gray-600 max-w-2xl mx-auto mb-16">
          Select a meal category to view the available dishes.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((category, index) => (
            <Link
              key={index}
              to={`/catering/${style}/${type}/${category.value}`}
              className="p-4 bg-white rounded-lg shadow-md hover-card cursor-pointer text-center"
            >
              <img src={category.image} alt={category.name} className="w-full h-40 object-cover rounded mb-4" />
              <h3 className="text-lg font-semibold text-gray-800">{category.name}</h3>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FoodCategories;

