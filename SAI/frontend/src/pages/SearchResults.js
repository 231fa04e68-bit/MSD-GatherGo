import React from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { hotelsData } from '../data/hotelData';

const SearchResults = () => {
  const [searchParams] = useSearchParams();
  const searchTerm = searchParams.get('q') || '';
  const searchTermLower = searchTerm.toLowerCase();
  
  const results = [];
  
  // Search services
  const services = [
    { page: '/wedding-planning', title: 'Wedding Planning Services', desc: 'Comprehensive planning for your special day...', tag: 'Service' },
    { page: '/venues/corporate', title: 'Corporate Event Venues', desc: 'Professional venues for meetings & conferences...', tag: 'Venue Category' },
    { page: '/venues/party', title: 'Party Venues', desc: 'Discover locations for birthdays and celebrations...', tag: 'Venue Category' },
    { page: '/catering', title: 'Catering Services', desc: 'Buffet and table dining, veg and non-veg menus...', tag: 'Catering' },
    { page: '/event-decor', title: 'Event Decor Services', desc: 'Transform your venue with custom themes...', tag: 'Decor' },
    { page: '/photography', title: 'Photography & Videography', desc: 'Capture every precious moment professionally...', tag: 'Photo/Video' },
    { page: '/venues/birthday', title: 'Birthday Celebration Venues', desc: 'Plan fun-filled birthday parties for all ages...', tag: 'Venue Category' }
  ];
  
  services.forEach(s => {
    if (s.title.toLowerCase().includes(searchTermLower) || s.desc.toLowerCase().includes(searchTermLower)) {
      results.push({ type: 'service', ...s });
    }
  });
  
  // Search venues
  const allHotelTypes = ['marriage', 'party', 'corporate', 'birthday'];
  allHotelTypes.forEach(type => {
    const hotels = hotelsData[type] || [];
    hotels.forEach(hotel => {
      if (hotel.name.toLowerCase().includes(searchTermLower) || hotel.location.toLowerCase().includes(searchTermLower)) {
        if (!results.some(r => r.type === 'venue' && r.title === hotel.name)) {
          results.push({
            type: 'venue',
            page: `/venue/${encodeURIComponent(hotel.name)}`,
            title: hotel.name,
            desc: `${hotel.location} - ${hotel.capacity}`,
            tag: 'Venue'
          });
        }
      }
    });
  });

  return (
    <section className="py-16 md:py-20 bg-gray-50 min-h-[calc(100vh-14rem)]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center text-gray-800 section-heading mb-4">Search Results</h2>
        <p className="text-center text-gray-600 mb-12">
          Showing results for: "<span className="font-semibold">{searchTerm}</span>"
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {results.length > 0 ? (
            results.map((result, index) => (
              <Link
                key={index}
                to={result.page}
                className="p-6 bg-white rounded-lg shadow-md hover-card cursor-pointer"
              >
                <h3 className="text-xl font-bold text-pink-600 mb-2">{result.title}</h3>
                <p className="text-sm text-gray-600 mb-2">{result.desc}</p>
                <span className="text-xs bg-pink-100 text-pink-700 px-2 py-0.5 rounded">{result.tag}</span>
              </Link>
            ))
          ) : (
            <p className="col-span-full text-center text-gray-500 py-10">
              No results found matching your search term "{searchTerm}".
            </p>
          )}
        </div>
      </div>
    </section>
  );
};

export default SearchResults;

