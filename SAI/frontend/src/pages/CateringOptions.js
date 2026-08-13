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
            className="p-6 bg-white rounded-lg shadow-md hover-card cursor-pointer text-center"
          >
            <img
              src="https://images.unsplash.com/photo-1627907228175-2bf846a303b4?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1074&q=80"
              alt="Vegetarian Food"
              className="w-full h-48 object-cover mt-4 rounded mb-4"
            />
            <h3 className="text-xl font-bold text-green-600">Vegetarian Menu</h3>
            <p className="mt-2 text-gray-600 text-sm">Explore our delicious and diverse plant-based options.</p>
          </Link>
          
          <Link
            to={`/catering/${style}/nonVeg`}
            className="p-6 bg-white rounded-lg shadow-md hover-card cursor-pointer text-center"
          >
            <img
              src="https://images.unsplash.com/photo-1606843049263-ab39a4d96e5f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1769&q=80"
              alt="Non-Vegetarian Food"
              className="w-full h-48 object-cover mt-4 rounded mb-4"
            />
            <h3 className="text-xl font-bold text-red-600">Non-Vegetarian Menu</h3>
            <p className="mt-2 text-gray-600 text-sm">Discover our flavorful meat, poultry, and seafood selections.</p>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CateringOptions;

