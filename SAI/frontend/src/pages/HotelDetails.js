import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getHotelDetails } from '../data/hotelData';

const HotelDetails = () => {
  const { hotelName } = useParams();
  const navigate = useNavigate();
  const details = getHotelDetails(decodeURIComponent(hotelName));
  const [mainImage, setMainImage] = useState(details.images[0]);

  return (
    <section className="py-12 md:py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <button onClick={() => navigate(-1)} className="text-sm text-pink-600 hover:text-pink-800 font-medium mb-4 inline-flex items-center transition-colors">
            <i className="fas fa-arrow-left mr-2"></i> Back to Venues
          </button>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 section-heading mb-3">{decodeURIComponent(hotelName)}</h2>
          <p className="text-gray-600 flex items-center text-lg">
            <i className="fas fa-map-marker-alt fa-fw mr-3 text-pink-600"></i>
            {details.location}
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="mb-4 rounded-2xl overflow-hidden shadow-xl">
              <img 
                src={mainImage} 
                alt={`${hotelName} Main View`} 
                className="w-full h-80 md:h-[500px] object-cover" 
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80';
                }}
                loading="lazy"
              />
            </div>
            <div className="grid grid-cols-3 gap-3">
              {details.images.map((img, index) => (
                <img
                  key={index}
                  src={img}
                  alt={`Gallery image ${index + 1} for ${hotelName}`}
                  className={`w-full h-24 md:h-32 object-cover rounded-lg shadow-md cursor-pointer transition-all duration-300 ${
                    mainImage === img ? 'ring-4 ring-pink-500' : 'hover:opacity-80'
                  }`}
                  onClick={() => setMainImage(img)}
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80';
                  }}
                  loading="lazy"
                />
              ))}
            </div>
            
            <div className="mt-8 bg-gray-50 rounded-2xl p-6">
              <h3 className="text-2xl font-bold text-gray-800 mb-4">About This Venue</h3>
              <p className="text-gray-700 leading-relaxed text-lg">{details.description}</p>
            </div>
          </div>
          
          <div className="lg:col-span-1">
            <div className="bg-gradient-to-br from-white to-pink-50 p-8 rounded-2xl shadow-xl sticky top-24 border border-pink-100">
              <h3 className="text-3xl font-semibold text-gray-800 mb-6">Venue Details</h3>
              <div className="space-y-4 mb-8">
                <div className="flex items-start">
                  <i className="fas fa-users fa-fw w-6 mr-3 text-pink-600 text-xl mt-1"></i>
                  <div>
                    <p className="font-semibold text-gray-700">Capacity</p>
                    <p className="text-gray-600">{details.capacity}</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <i className="fas fa-dollar-sign fa-fw w-6 mr-3 text-pink-600 text-xl mt-1"></i>
                  <div>
                    <p className="font-semibold text-gray-700">Starting Price</p>
                    <p className="text-gray-600 text-xl">{details.price}</p>
                  </div>
                </div>
              </div>
              
              <div className="mb-8">
                <h4 className="text-xl font-semibold text-gray-700 mb-4 flex items-center">
                  <i className="fas fa-star text-yellow-400 mr-2"></i>Key Amenities
                </h4>
                <ul className="space-y-3">
                  {details.amenities.map((amenity, index) => (
                    <li key={index} className="flex items-center text-gray-700">
                      <i className="fas fa-check-circle text-pink-500 mr-3"></i>
                      <span>{amenity}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <Link
                to={`/booking/${encodeURIComponent(hotelName)}`}
                className="w-full bg-gradient-to-r from-pink-600 to-purple-600 text-white px-6 py-4 rounded-lg hover:from-pink-700 hover:to-purple-700 transition-all duration-300 font-semibold text-lg flex justify-center items-center shadow-lg transform hover:scale-105"
              >
                <i className="fas fa-calendar-check mr-2"></i>
                Request Booking / Quote
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HotelDetails;
