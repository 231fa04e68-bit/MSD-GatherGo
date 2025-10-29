import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';

const Services = () => {
  const { selectedLocation, setSelectedLocation } = useApp();

  const serviceCards = [
    { 
      link: '/venues/marriage', 
      title: 'Wedding Venues', 
      desc: 'Find the perfect backdrop for your special day', 
      icon: 'fa-ring', 
      color: 'pink',
      image: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    },
    { 
      link: '/venues/party', 
      title: 'Party Venues', 
      desc: 'Discover ideal locations for celebrations', 
      icon: 'fa-glass-cheers', 
      color: 'purple',
      image: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    },
    { 
      link: '/venues/corporate', 
      title: 'Corporate Venues', 
      desc: 'Select professional venues for business events', 
      icon: 'fa-briefcase', 
      color: 'blue',
      image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    },
    { 
      link: '/venues/birthday', 
      title: 'Birthday Venues', 
      desc: 'Plan fun-filled birthday parties for all ages', 
      icon: 'fa-birthday-cake', 
      color: 'teal',
      image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    },
    { 
      link: '/catering', 
      title: 'Catering', 
      desc: 'Explore diverse culinary options', 
      icon: 'fa-utensils', 
      color: 'yellow',
      image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    },
    { 
      link: '/wedding-planning', 
      title: 'Full Wedding Planning', 
      desc: 'Let us handle every detail', 
      icon: 'fa-calendar-check', 
      color: 'red',
      image: 'https://images.unsplash.com/photo-1519741497674-611481863552?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    },
    { 
      link: '/event-decor', 
      title: 'Event Decor', 
      desc: 'Transform your venue with stunning decor', 
      icon: 'fa-paint-roller', 
      color: 'green',
      image: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    },
    { 
      link: '/photography', 
      title: 'Photo & Video', 
      desc: 'Capture every precious moment', 
      icon: 'fa-camera-retro', 
      color: 'indigo',
      image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    }
  ];

  const colorClasses = {
    pink: 'from-pink-500 to-red-500',
    purple: 'from-purple-500 to-indigo-500',
    blue: 'from-blue-500 to-cyan-500',
    teal: 'from-teal-500 to-cyan-500',
    yellow: 'from-yellow-400 to-orange-500',
    red: 'from-red-500 to-pink-500',
    green: 'from-green-500 to-emerald-500',
    indigo: 'from-indigo-500 to-violet-500'
  };

  return (
    <>
      <section className="relative bg-cover bg-center h-[40vh] flex items-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1492684223066-81342ee5ff30?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')" }}>
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/40"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 font-['Playfair_Display',_serif] hero-text-shadow">
            Our Services
          </h1>
          <p className="text-xl text-white max-w-2xl mx-auto hero-text-shadow">
            Comprehensive event planning services to make your occasion extraordinary
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-gradient-to-b from-white to-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Location Filter */}
          <div className="max-w-2xl mx-auto mb-16">
            <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
              <label htmlFor="locationSelect" className="block text-lg font-semibold text-gray-800 mb-4 text-center">
                <i className="fas fa-map-marker-alt text-pink-600 mr-2"></i> Filter Venue Services by Location
              </label>
              <div className="flex items-center space-x-3">
                <select
                  id="locationSelect"
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                  className="flex-1 bg-gray-50 border-2 border-gray-300 text-gray-700 text-base py-3 px-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all"
                >
                  <option value="">All Locations</option>
                  <option value="Mumbai">Mumbai</option>
                  <option value="Delhi">Delhi</option>
                  <option value="Bangalore">Bangalore</option>
                  <option value="Jaipur">Jaipur</option>
                  <option value="Goa">Goa</option>
                  <option value="Hyderabad">Hyderabad</option>
                  <option value="Chennai">Chennai</option>
                </select>
                {selectedLocation && (
                  <button
                    onClick={() => setSelectedLocation('')}
                    className="bg-red-100 text-red-600 hover:bg-red-200 px-4 py-3 rounded-lg font-semibold transition-all transform hover:scale-105"
                    title="Clear Location Filter"
                  >
                    <i className="fas fa-times mr-2"></i>Clear
                  </button>
                )}
              </div>
              <p className={`text-sm text-center mt-4 ${selectedLocation ? 'text-pink-600 font-medium' : 'text-gray-500'}`}>
                {selectedLocation 
                  ? `✓ Filtering venues for ${selectedLocation}. Click a venue category below.` 
                  : 'Showing all locations. Select a city to filter venues.'
                }
              </p>
            </div>
          </div>
          
          {/* Service Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {serviceCards.map((service, index) => (
              <Link
                key={index}
                to={service.link}
                className="relative group bg-white rounded-2xl shadow-lg overflow-hidden hover-card cursor-pointer border-2 border-transparent hover:border-pink-300 transition-all duration-300"
              >
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={service.image} 
                    alt={service.title}
                    className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-110"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                  <div className={`absolute top-4 right-4 w-14 h-14 bg-gradient-to-br ${colorClasses[service.color]} rounded-full flex items-center justify-center shadow-xl transform transition-transform duration-300 group-hover:scale-110`}>
                    <i className={`fas ${service.icon} text-white text-xl`}></i>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className={`text-xl font-bold text-${service.color}-600 mb-2`}>{service.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{service.desc}</p>
                  <div className="mt-4 flex items-center text-pink-600 font-semibold text-sm group-hover:translate-x-2 transition-transform">
                    Explore <i className="fas fa-arrow-right ml-2"></i>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Services;
