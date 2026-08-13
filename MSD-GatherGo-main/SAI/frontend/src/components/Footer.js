import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white py-12 mt-16">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold mb-4 font-['Playfair_Display',_serif]">GatherGO</h3>
            <p className="text-gray-400 text-sm">
              Creating unforgettable events tailored to your vision. From intimate gatherings to grand celebrations, we handle every detail.
            </p>
            <div className="flex space-x-4 mt-4">
              <button 
                type="button"
                onClick={() => window.open('https://facebook.com/gathergo', '_blank')}
                aria-label="Facebook" 
                className="text-gray-400 hover:text-pink-500 transition duration-200 bg-transparent border-none cursor-pointer"
              >
                <i className="fab fa-facebook-f text-xl"></i>
              </button>
              <button 
                type="button"
                onClick={() => window.open('https://twitter.com/gathergo', '_blank')}
                aria-label="Twitter" 
                className="text-gray-400 hover:text-pink-500 transition duration-200 bg-transparent border-none cursor-pointer"
              >
                <i className="fab fa-twitter text-xl"></i>
              </button>
              <button 
                type="button"
                onClick={() => window.open('https://instagram.com/gathergo', '_blank')}
                aria-label="Instagram" 
                className="text-gray-400 hover:text-pink-500 transition duration-200 bg-transparent border-none cursor-pointer"
              >
                <i className="fab fa-instagram text-xl"></i>
              </button>
              <button 
                type="button"
                onClick={() => window.open('https://linkedin.com/company/gathergo', '_blank')}
                aria-label="LinkedIn" 
                className="text-gray-400 hover:text-pink-500 transition duration-200 bg-transparent border-none cursor-pointer"
              >
                <i className="fab fa-linkedin-in text-xl"></i>
              </button>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/about" className="text-gray-400 hover:text-pink-500 transition duration-200">About Us</Link></li>
              <li><Link to="/services" className="text-gray-400 hover:text-pink-500 transition duration-200">Services</Link></li>
              <li><Link to="/gallery" className="text-gray-400 hover:text-pink-500 transition duration-200">Gallery</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-pink-500 transition duration-200">Contact Us</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-pink-500 transition duration-200">FAQs</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Our Services</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/venues/marriage" className="text-gray-400 hover:text-pink-500 transition duration-200">Wedding Venues</Link></li>
              <li><Link to="/venues/corporate" className="text-gray-400 hover:text-pink-500 transition duration-200">Corporate Events</Link></li>
              <li><Link to="/catering" className="text-gray-400 hover:text-pink-500 transition duration-200">Catering</Link></li>
              <li><Link to="/event-decor" className="text-gray-400 hover:text-pink-500 transition duration-200">Event Decor</Link></li>
              <li><Link to="/photography" className="text-gray-400 hover:text-pink-500 transition duration-200">Photography</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start">
                <i className="fas fa-map-marker-alt mt-1 mr-3 text-pink-500"></i>
                <span className="text-gray-400">123 Event Plaza, Mumbai, India</span>
              </li>
              <li className="flex items-center">
                <i className="fas fa-phone mr-3 text-pink-500"></i>
                <a href="tel:+91999673984" className="text-gray-400 hover:text-pink-500 transition duration-200">+91 999 673 984</a>
              </li>
              <li className="flex items-center">
                <i className="fas fa-envelope mr-3 text-pink-500"></i>
                <a href="mailto:support@gathergo.com" className="text-gray-400 hover:text-pink-500 transition duration-200">support@gathergo.com</a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-6 text-center text-gray-500 text-sm">
          &copy; {currentYear} GatherGO. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;

