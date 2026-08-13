import React, { useState } from 'react';

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  
  const images = [
    { 
      src: 'https://images.unsplash.com/photo-1519741497674-611481863552?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80', 
      alt: 'Elegant Wedding Setup', 
      category: 'Weddings',
      title: 'Luxurious Wedding Celebration'
    },
    { 
      src: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80', 
      alt: 'Corporate Conference', 
      category: 'Corporate',
      title: 'Professional Corporate Event'
    },
    { 
      src: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80', 
      alt: 'Vibrant Birthday Party', 
      category: 'Parties',
      title: 'Colorful Birthday Celebration'
    },
    { 
      src: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80', 
      alt: 'Delicious Catering Spread', 
      category: 'Catering',
      title: 'Gourmet Food Presentation'
    },
    { 
      src: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80', 
      alt: 'Themed Event Decor', 
      category: 'Decor',
      title: 'Stunning Event Decorations'
    },
    { 
      src: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80', 
      alt: 'Capturing Moments', 
      category: 'Photography',
      title: 'Professional Photography'
    },
    { 
      src: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80', 
      alt: 'Wedding Reception', 
      category: 'Weddings',
      title: 'Elegant Reception Party'
    },
    { 
      src: 'https://images.unsplash.com/photo-1469371670807-509f335b9187?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80', 
      alt: 'Outdoor Wedding', 
      category: 'Weddings',
      title: 'Beautiful Outdoor Wedding'
    },
    { 
      src: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80', 
      alt: 'Event Table Setting', 
      category: 'Events',
      title: 'Perfectly Set Event Table'
    },
    { 
      src: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80', 
      alt: 'Event Photography', 
      category: 'Photography',
      title: 'Capturing Beautiful Moments'
    },
    { 
      src: 'https://images.unsplash.com/photo-1563379091339-03246963d96c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80', 
      alt: 'Catering Display', 
      category: 'Catering',
      title: 'Exquisite Food Arrangement'
    },
    { 
      src: 'https://images.unsplash.com/photo-1478146892116-6187fdbc43b2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80', 
      alt: 'Corporate Meeting', 
      category: 'Corporate',
      title: 'Business Conference Setup'
    },
    { 
      src: 'https://images.unsplash.com/photo-1511578314322-379afb476865?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80', 
      alt: 'Party Celebration', 
      category: 'Parties',
      title: 'Fun Party Celebration'
    },
    { 
      src: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80', 
      alt: 'Wedding Decor', 
      category: 'Decor',
      title: 'Elegant Wedding Decorations'
    },
    { 
      src: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80', 
      alt: 'Corporate Event', 
      category: 'Corporate',
      title: 'Professional Business Gathering'
    },
    { 
      src: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80', 
      alt: 'Wedding Ceremony', 
      category: 'Weddings',
      title: 'Beautiful Wedding Ceremony'
    }
  ];

  const categories = ['All', 'Weddings', 'Corporate', 'Parties', 'Catering', 'Decor', 'Photography', 'Events'];
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredImages = activeCategory === 'All' 
    ? images 
    : images.filter(img => img.category === activeCategory);

  const defaultImage = 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80';

  return (
    <>
      <section className="relative bg-cover bg-center h-[40vh] flex items-center" style={{ backgroundImage: `url('${defaultImage}')` }}>
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/40"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 font-['Playfair_Display',_serif] hero-text-shadow">
            Event Gallery
          </h1>
          <p className="text-xl text-white max-w-2xl mx-auto hero-text-shadow">
            Get inspired by moments from our past events
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                  activeCategory === category
                    ? 'bg-gradient-to-r from-pink-600 to-purple-600 text-white shadow-lg transform scale-105'
                    : 'bg-white text-gray-700 hover:bg-gray-100 shadow-md'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
          
          {/* Image Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredImages.map((image, index) => (
              <div 
                key={index} 
                className="group relative overflow-hidden rounded-xl shadow-lg cursor-pointer hover-card aspect-w-1 aspect-h-1"
                onClick={() => setSelectedImage(image)}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-64 object-cover transform transition-transform duration-500 group-hover:scale-110"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = defaultImage;
                  }}
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="text-lg font-semibold text-white mb-1">{image.title}</h3>
                  <p className="text-sm text-pink-300 font-medium">{image.category}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div 
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-5xl max-h-[90vh]">
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute -top-12 right-0 text-white hover:text-pink-400 text-3xl transition-colors z-10"
            >
              <i className="fas fa-times-circle"></i>
            </button>
            <img
              src={selectedImage.src}
              alt={selectedImage.alt}
              className="max-w-full max-h-[90vh] rounded-lg shadow-2xl object-contain"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = defaultImage;
              }}
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 rounded-b-lg">
              <h3 className="text-2xl font-bold text-white mb-2">{selectedImage.title}</h3>
              <p className="text-pink-300 font-medium">{selectedImage.category}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Gallery;
