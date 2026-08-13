import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const Landing = () => {
  const [scrollY, setScrollY] = useState(0);
  const [isVisible, setIsVisible] = useState({});

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    const elements = document.querySelectorAll('[data-animate]');
    elements.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
    };
  }, []);

  const features = [
    {
      icon: 'fa-ring',
      title: 'Wedding Venues',
      description: 'Discover stunning venues that make your special day unforgettable',
      gradient: 'from-pink-500 to-red-500',
      delay: '0.1s'
    },
    {
      icon: 'fa-utensils',
      title: 'Premium Catering',
      description: 'Exquisite menus crafted by master chefs for every occasion',
      gradient: 'from-purple-500 to-indigo-500',
      delay: '0.2s'
    },
    {
      icon: 'fa-camera-retro',
      title: 'Photography & Video',
      description: 'Capture every precious moment with professional photographers',
      gradient: 'from-blue-500 to-cyan-500',
      delay: '0.3s'
    },
    {
      icon: 'fa-paint-roller',
      title: 'Event Decoration',
      description: 'Transform any space into a magical setting with our creative designs',
      gradient: 'from-green-500 to-emerald-500',
      delay: '0.4s'
    },
    {
      icon: 'fa-briefcase',
      title: 'Corporate Events',
      description: 'Professional event management for business gatherings and conferences',
      gradient: 'from-yellow-400 to-orange-500',
      delay: '0.5s'
    },
    {
      icon: 'fa-birthday-cake',
      title: 'Birthday Celebrations',
      description: 'Make birthdays extra special with themed parties and fun activities',
      gradient: 'from-red-500 to-pink-500',
      delay: '0.6s'
    }
  ];

  const stats = [
    { number: '500+', label: 'Events Organized' },
    { number: '10K+', label: 'Happy Customers' },
    { number: '50+', label: 'Premium Venues' },
    { number: '4.9/5', label: 'Average Rating' }
  ];

  const testimonials = [
    {
      name: 'Neha & Rohan',
      location: 'Mumbai',
      text: 'GatherGO made our wedding absolutely magical! Their attention to detail and creative ideas were incredible. Everything was seamless from planning to execution.',
      rating: 5
    },
    {
      name: 'Priya Sharma',
      location: 'Delhi',
      text: 'The best event management service we\'ve used. Professional, punctual, and absolutely stunning results. Highly recommend for any corporate event!',
      rating: 5
    },
    {
      name: 'Vikram Patel',
      location: 'Bangalore',
      text: 'From venue selection to catering, everything was perfect. The team was responsive and went above and beyond to make our celebration memorable.',
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-white overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-pink-50 via-purple-50 to-indigo-50">
        {/* Animated Background */}
        <div className="absolute inset-0 overflow-hidden">
          <div 
            className="absolute top-0 right-0 w-96 h-96 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-pulse"
            style={{ transform: `translate(${scrollY * 0.1}px, ${scrollY * 0.1}px)` }}
          ></div>
          <div 
            className="absolute bottom-0 left-0 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-pulse"
            style={{ animationDelay: '1s', transform: `translate(${scrollY * -0.1}px, ${scrollY * -0.1}px)` }}
          ></div>
          <div 
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"
            style={{ animationDelay: '2s', transform: `translate(-50%, -50%) scale(${1 + scrollY * 0.0005})` }}
          ></div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-6xl mx-auto">
            {/* Logo & Branding */}
            <div className="mb-8 animate-fade-in">
              <div className="inline-flex items-center justify-center w-28 h-28 bg-gradient-to-r from-pink-600 via-purple-600 to-indigo-600 rounded-full mb-8 shadow-2xl transform hover:scale-110 transition-all duration-500 hover:rotate-6">
                <i className="fas fa-calendar-check text-white text-5xl"></i>
              </div>
              <h1 className="text-7xl md:text-9xl font-bold bg-gradient-to-r from-pink-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent font-['Playfair_Display',_serif] mb-6 animate-slide-up leading-tight">
                GatherGO
              </h1>
              <p className="text-2xl md:text-3xl text-gray-700 font-bold mb-4 animate-slide-up" style={{ animationDelay: '0.1s' }}>
                YOUR EVENT. YOUR WAY!
              </p>
              <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto animate-slide-up leading-relaxed" style={{ animationDelay: '0.2s' }}>
                Creating unforgettable moments with seamless event planning and execution
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-5 justify-center items-center mt-12 animate-fade-in" style={{ animationDelay: '0.3s' }}>
              <Link
                to="/login"
                className="group px-10 py-5 bg-gradient-to-r from-pink-600 via-purple-600 to-indigo-600 text-white text-lg font-bold rounded-xl shadow-2xl hover:shadow-pink-500/50 focus:outline-none focus:ring-4 focus:ring-pink-500/50 transition-all duration-300 transform hover:scale-110 hover:-translate-y-1 min-w-[240px] relative overflow-hidden"
              >
                <span className="relative z-10 flex items-center justify-center">
                  <i className="fas fa-rocket mr-3"></i>Get Started Now
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-pink-700 via-purple-700 to-indigo-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </Link>
              <Link
                to="/signup"
                className="px-10 py-5 bg-white text-pink-600 text-lg font-bold rounded-xl shadow-xl border-3 border-pink-600 hover:bg-gradient-to-r hover:from-pink-50 hover:to-purple-50 focus:outline-none focus:ring-4 focus:ring-pink-500/50 transition-all duration-300 transform hover:scale-110 hover:-translate-y-1 min-w-[240px]"
              >
                <i className="fas fa-user-plus mr-3"></i>Create Account
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20 max-w-4xl mx-auto">
              {stats.map((stat, index) => (
                <div 
                  key={index}
                  className="bg-white/60 backdrop-blur-md rounded-2xl p-6 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                  data-animate
                  style={{ animationDelay: `${0.4 + index * 0.1}s` }}
                >
                  <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
                    {stat.number}
                  </div>
                  <div className="text-sm md:text-base text-gray-600 mt-2 font-medium">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <i className="fas fa-chevron-down text-gray-400 text-2xl"></i>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white relative">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16" data-animate>
            <h2 className="text-5xl md:text-6xl font-bold text-gray-800 mb-6 font-['Playfair_Display',_serif]">
              Everything You Need for
              <span className="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent"> Perfect Events</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Comprehensive event planning services tailored to make your occasion extraordinary
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group bg-gradient-to-br from-white to-gray-50 rounded-3xl p-8 shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-500 border border-gray-100 hover:border-pink-200 relative overflow-hidden"
                data-animate
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-pink-100 to-purple-100 rounded-full -mr-16 -mt-16 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className={`relative inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r ${feature.gradient} rounded-2xl mb-6 shadow-xl transform group-hover:rotate-6 group-hover:scale-110 transition-all duration-300`}>
                  <i className={`fas ${feature.icon} text-white text-3xl`}></i>
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-3 group-hover:text-pink-600 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
                <div className="mt-6 flex items-center text-pink-600 font-semibold opacity-0 group-hover:opacity-100 transform translate-x-[-10px] group-hover:translate-x-0 transition-all duration-300">
                  Learn more <i className="fas fa-arrow-right ml-2"></i>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-24 bg-gradient-to-br from-pink-50 to-purple-50 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <div className="absolute top-20 left-20 w-64 h-64 bg-pink-300 rounded-full filter blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-64 h-64 bg-purple-300 rounded-full filter blur-3xl"></div>
        </div>
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16" data-animate>
            <h2 className="text-5xl md:text-6xl font-bold text-gray-800 mb-6 font-['Playfair_Display',_serif]">
              How It <span className="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">Works</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Simple steps to your perfect event
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-5xl mx-auto">
            {[
              { step: '1', title: 'Explore & Choose', desc: 'Browse our curated selection of venues and services', icon: 'fa-search' },
              { step: '2', title: 'Customize', desc: 'Work with our experts to personalize every detail', icon: 'fa-sliders-h' },
              { step: '3', title: 'Enjoy', desc: 'Relax and celebrate while we handle everything', icon: 'fa-glass-cheers' }
            ].map((item, index) => (
              <div
                key={index}
                className="text-center relative"
                data-animate
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="relative inline-block mb-6">
                  <div className="absolute inset-0 bg-gradient-to-r from-pink-400 to-purple-400 rounded-full blur-xl opacity-50"></div>
                  <div className="relative w-24 h-24 bg-gradient-to-r from-pink-600 to-purple-600 rounded-full flex items-center justify-center shadow-xl transform hover:scale-110 transition-transform">
                    <i className={`fas ${item.icon} text-white text-3xl`}></i>
                  </div>
                  <div className="absolute -top-2 -right-2 w-10 h-10 bg-yellow-400 rounded-full flex items-center justify-center font-bold text-gray-800 shadow-lg">
                    {item.step}
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-3">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16" data-animate>
            <h2 className="text-5xl md:text-6xl font-bold text-gray-800 mb-6 font-['Playfair_Display',_serif]">
              What Our <span className="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">Clients Say</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Don't just take our word for it
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-white to-gray-50 rounded-3xl p-8 shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 border border-gray-100 relative"
                data-animate
              >
                <div className="absolute top-6 left-6 text-pink-200 text-4xl opacity-30">
                  <i className="fas fa-quote-left"></i>
                </div>
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <i key={i} className="fas fa-star text-yellow-400 text-sm"></i>
                  ))}
                </div>
                <p className="text-gray-700 leading-relaxed mb-6 relative z-10 italic">
                  "{testimonial.text}"
                </p>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold mr-3">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-bold text-gray-800">{testimonial.name}</div>
                    <div className="text-sm text-gray-500">{testimonial.location}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-24 bg-gradient-to-r from-pink-600 via-purple-600 to-indigo-600 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-full h-full opacity-20">
            <div className="absolute top-20 left-20 w-96 h-96 bg-white rounded-full filter blur-3xl"></div>
            <div className="absolute bottom-20 right-20 w-96 h-96 bg-white rounded-full filter blur-3xl"></div>
          </div>
        </div>
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-4xl mx-auto" data-animate>
            <h2 className="text-5xl md:text-6xl font-bold text-white mb-6 font-['Playfair_Display',_serif]">
              Ready to Create Magic?
            </h2>
            <p className="text-xl text-white/90 mb-10 leading-relaxed">
              Join thousands of satisfied customers who trust GatherGO for their most important events. 
              Start planning your perfect celebration today.
            </p>
            <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
              <Link
                to="/login"
                className="px-10 py-5 bg-white text-pink-600 text-lg font-bold rounded-xl shadow-2xl hover:shadow-white/50 focus:outline-none focus:ring-4 focus:ring-white/50 transition-all duration-300 transform hover:scale-110 hover:-translate-y-1 min-w-[240px]"
              >
                <i className="fas fa-rocket mr-3"></i>Get Started Free
              </Link>
              <Link
                to="/signup"
                className="px-10 py-5 bg-transparent border-3 border-white text-white text-lg font-bold rounded-xl hover:bg-white/10 focus:outline-none focus:ring-4 focus:ring-white/50 transition-all duration-300 transform hover:scale-110 hover:-translate-y-1 min-w-[240px]"
              >
                <i className="fas fa-user-plus mr-3"></i>Sign Up Now
              </Link>
            </div>
            
            {/* Trust Indicators */}
            <div className="mt-16 flex flex-wrap justify-center items-center gap-8 text-white/80">
              <div className="flex items-center gap-2">
                <i className="fas fa-shield-alt text-2xl"></i>
                <span className="font-semibold">Secure & Trusted</span>
              </div>
              <div className="flex items-center gap-2">
                <i className="fas fa-award text-2xl"></i>
                <span className="font-semibold">Award Winning</span>
              </div>
              <div className="flex items-center gap-2">
                <i className="fas fa-heart text-2xl"></i>
                <span className="font-semibold">500+ Happy Events</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Landing;
