import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const EventDecor = () => {
  const navigate = useNavigate();
  
  const services = [
    {
      title: 'Traditional Decor',
      desc: 'Classic & elegant for cultural celebrations.',
      features: ['Traditional floral', 'Cultural elements', 'Mandap/Stage setup', 'Ceremonial props'],
      price: 'Starting at ₹80,000'
    },
    {
      title: 'Contemporary Decor',
      desc: 'Modern & minimalist designs for sleek events.',
      features: ['Geometric installations', 'Modern floral designs', 'Accent lighting & LEDs', 'Modern table settings'],
      price: 'Starting at ₹1,00,000'
    },
    {
      title: 'Themed Decor',
      desc: 'Custom themes to make your event unique.',
      features: ['Thematic prop design', 'Immersive setup', 'Custom backdrops', 'Themed decorations'],
      price: 'Starting at ₹1,20,000'
    },
    {
      title: 'Luxury Decor',
      desc: 'Premium decorations for high-end events.',
      features: ['Premium florals', 'Crystal installations', 'Designer furniture', 'Custom lighting effects'],
      price: 'Starting at ₹2,50,000'
    }
  ];
  
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <button onClick={() => navigate('/services')} className="text-sm text-pink-600 hover:underline mb-6">
          <i className="fas fa-arrow-left mr-1"></i> Back to Services
        </button>
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 section-heading mb-12">Event Decor Services</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
          {services.map((service, index) => (
            <div key={index} className="p-6 bg-white rounded-lg shadow-md hover-card">
              <h3 className="text-xl font-bold text-pink-600">{service.title}</h3>
              <p className="mt-2 text-gray-600 text-sm">{service.desc}</p>
              <ul className="list-disc list-inside ml-1 mt-3 text-gray-600 text-xs space-y-1">
                {service.features.map((feature, i) => (
                  <li key={i}>{feature}</li>
                ))}
              </ul>
              <p className="mt-4 text-gray-800 font-semibold text-sm">{service.price}</p>
            </div>
          ))}
        </div>
        <div className="text-center mt-12">
          <Link to="/gallery" className="bg-pink-600 text-white px-6 py-3 rounded-lg hover:bg-pink-700 transition duration-300 font-semibold">
            View Our Gallery
          </Link>
        </div>
      </div>
    </section>
  );
};

export default EventDecor;

