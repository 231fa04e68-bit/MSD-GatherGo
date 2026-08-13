import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const WeddingPlanning = () => {
  const navigate = useNavigate();
  
  const services = [
    {
      title: 'Full Service Planning',
      desc: 'Comprehensive wedding planning from start to finish.',
      features: ['Venue selection & booking', 'Theme & decor design', 'Vendor coordination', 'Timeline management', 'On-day coordination'],
      price: 'Starting at ₹2,50,000'
    },
    {
      title: 'Partial Planning',
      desc: 'Guidance for specific aspects of your wedding.',
      features: ['Vendor recommendations', 'Event design consultation', 'Timeline creation', 'Month-of coordination'],
      price: 'Starting at ₹1,50,000'
    },
    {
      title: 'Day-of Coordination',
      desc: 'Professional execution on your wedding day.',
      features: ['Final vendor confirmations', 'Rehearsal coordination', 'On-site management', 'Emergency handling'],
      price: 'Starting at ₹75,000'
    },
    {
      title: 'Destination Wedding',
      desc: 'Specialized planning for weddings away from home.',
      features: ['Location scouting', 'Travel & accommodation', 'Local vendor coordination', 'Guest experience management'],
      price: 'Starting at ₹3,50,000'
    }
  ];
  
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <button onClick={() => navigate('/services')} className="text-sm text-pink-600 hover:underline mb-6">
          <i className="fas fa-arrow-left mr-1"></i> Back to Services
        </button>
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 section-heading mb-12">Wedding Planning Services</h2>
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
          <Link to="/contact" className="bg-pink-600 text-white px-6 py-3 rounded-lg hover:bg-pink-700 transition duration-300 font-semibold">
            Contact Us for Consultation
          </Link>
        </div>
      </div>
    </section>
  );
};

export default WeddingPlanning;

