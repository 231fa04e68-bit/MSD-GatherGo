import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { hotelsData, getTitleForType, getHotelDetails } from '../data/hotelData';
import { useApp } from '../context/AppContext';

const HotelsList = ({ type }) => {
  const { selectedLocation } = useApp();
  const navigate = useNavigate();
  const title = getTitleForType(type);
  const hotels = hotelsData[type] || [];
  const filteredHotels = selectedLocation 
    ? hotels.filter(hotel => hotel.location.includes(selectedLocation))
    : hotels;

  return (
    <section className="py-12 md:py-20 bg-gradient-to-b from-gray-50 to-white min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <button onClick={() => navigate('/services')} className="text-sm text-pink-600 hover:text-pink-800 font-medium mb-4 inline-flex items-center transition-colors">
            <i className="fas fa-arrow-left mr-2"></i> Back to Services
          </button>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 section-heading mb-2">{title}</h2>
          {selectedLocation ? (
            <div className="flex items-center text-gray-600">
              <i className="fas fa-map-marker-alt mr-2 text-pink-600"></i>
              Showing venues in: <span className="font-semibold bg-pink-100 text-pink-700 px-3 py-1 rounded-full ml-2">{selectedLocation}</span>
            </div>
          ) : (
            <p className="text-gray-600">Explore our premium venues across all locations</p>
          )}
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredHotels.length === 0 ? (
            <div className="col-span-1 md:col-span-2 lg:col-span-3 text-center py-20">
              <i className="fas fa-map-marked-alt text-6xl text-gray-300 mb-6"></i>
              <p className="text-gray-500 text-xl mb-4 font-medium">No venues found {selectedLocation ? `in ${selectedLocation}` : ''}.</p>
              <p className="text-gray-500">Try selecting a different location on the <Link to="/services" className="text-pink-600 hover:underline font-semibold">Services page</Link>.</p>
            </div>
          ) : (
            filteredHotels.map((hotel, index) => {
              const details = getHotelDetails(hotel.name);
              return (
                <Link
                  key={index}
                  to={`/venue/${encodeURIComponent(hotel.name)}`}
                  className="bg-white rounded-2xl shadow-lg overflow-hidden hover-card cursor-pointer flex flex-col transform transition-all duration-300 border border-gray-100 hover:border-pink-300"
                >
                  <div className="relative h-64 overflow-hidden">
                    <img 
                      src={details.images[0]} 
                      alt={hotel.name} 
                      className="w-full h-full object-cover transform transition-transform duration-500 hover:scale-110" 
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80';
                      }}
                      loading="lazy"
                    />
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
                      <span className="text-pink-600 font-semibold text-sm">{hotel.price}</span>
                    </div>
                  </div>
                  <div className="p-6 flex-grow flex flex-col">
                    <h3 className="text-2xl font-bold text-pink-600 mb-3">{hotel.name}</h3>
                    <div className="space-y-2 mb-4">
                      <p className="text-gray-600 flex items-center">
                        <i className="fas fa-map-marker-alt fa-fw mr-3 text-pink-500 w-5"></i>
                        <span>{hotel.location}</span>
                      </p>
                      <p className="text-gray-600 flex items-center">
                        <i className="fas fa-users fa-fw mr-3 text-pink-500 w-5"></i>
                        <span>{hotel.capacity}</span>
                      </p>
                    </div>
                    <button className="mt-auto w-full bg-gradient-to-r from-pink-600 to-purple-600 text-white px-4 py-3 rounded-lg hover:from-pink-700 hover:to-purple-700 transition-all duration-300 text-sm font-semibold shadow-md transform hover:scale-105">
                      <i className="fas fa-eye mr-2"></i>View Details
                    </button>
                  </div>
                </Link>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
};

export default HotelsList;
