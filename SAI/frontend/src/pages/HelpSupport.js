import React from 'react';
import { Link } from 'react-router-dom';

const HelpSupport = () => {
  return (
    <section className="py-16 lg:py-20 bg-gray-50 min-h-[calc(100vh-14rem)]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-12 section-heading">Help & Support</h2>
        <div className="max-w-lg mx-auto bg-white p-8 rounded-lg shadow-lg space-y-6">
          <Link to="/settings" className="text-sm text-pink-600 hover:underline mb-4 inline-block">
            <i className="fas fa-arrow-left mr-1"></i> Back to Settings
          </Link>
          
          <div>
            <h4 className="font-semibold text-gray-800 mb-3">Quick Help</h4>
            <ul className="list-disc list-inside space-y-1 text-sm text-blue-600">
              <li><a href="#" className="hover:underline">How to book a venue?</a></li>
              <li><a href="#" className="hover:underline">Understanding catering options</a></li>
              <li><a href="#" className="hover:underline">Resetting your password</a></li>
              <li><a href="#" className="hover:underline">Contacting customer support</a></li>
            </ul>
          </div>
          
          <div className="border-t pt-6">
            <h4 className="font-semibold text-gray-800 mb-3">Contact Support Team</h4>
            <p className="text-sm text-gray-600 mb-4">If you need further assistance, reach out via:</p>
            <p className="flex items-center text-sm mb-2">
              <i className="fas fa-envelope fa-fw mr-2 text-pink-600"></i> support@gathergo.com
            </p>
            <p className="flex items-center text-sm">
              <i className="fas fa-phone fa-fw mr-2 text-pink-600"></i> +91 999 673 984 (Mon-Sat, 9am-6pm)
            </p>
          </div>
          
          <Link
            to="/contact"
            className="w-full bg-gray-200 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-300 transition duration-300 font-semibold mt-4 flex justify-center"
          >
            Go to Contact Page
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HelpSupport;

