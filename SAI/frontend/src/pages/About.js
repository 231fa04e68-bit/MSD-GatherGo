import React from 'react';

const About = () => {
  return (
    <>
      <section className="relative bg-cover bg-center h-[50vh] flex items-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=1920&q=80')" }}>
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 font-['Playfair_Display',_serif] hero-text-shadow">About GatherGO</h1>
          <p className="text-lg md:text-xl text-white max-w-3xl mx-auto hero-text-shadow">Crafting memorable moments and seamless events across India since 2015</p>
        </div>
      </section>
      
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
            <div className="order-2 md:order-1">
              <h2 className="text-4xl font-bold text-gray-800 mb-6 section-heading">Our Story</h2>
              <p className="text-gray-600 mb-4 leading-relaxed text-lg">
                Founded in 2015 by a group of passionate event enthusiasts in Mumbai, GatherGO started with a simple mission: to make event planning stress-free and enjoyable. We believed that every celebration, big or small, deserves meticulous attention and a personal touch.
              </p>
              <p className="text-gray-600 leading-relaxed text-lg">
                Over the years, we've grown into one of India's most trusted event management companies, successfully orchestrating over 500 events – from lavish weddings and high-profile corporate functions to intimate birthday parties and vibrant social gatherings across the country.
              </p>
            </div>
            <div className="order-1 md:order-2">
              <img 
                src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Team Planning" 
                className="rounded-2xl shadow-xl w-full h-auto object-cover transform hover:scale-105 transition-transform duration-300" 
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80';
                }}
                loading="lazy"
              />
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="mt-8 md:mt-0">
              <img 
                src="https://images.unsplash.com/photo-1505373877841-8d25f7d46678?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Event Vision - Conference" 
                className="rounded-2xl shadow-xl w-full h-auto object-cover transform hover:scale-105 transition-transform duration-300" 
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80';
                }}
                loading="lazy"
              />
            </div>
            <div>
              <h2 className="text-4xl font-bold text-gray-800 mb-6 section-heading">Mission & Vision</h2>
              <div className="mb-6">
                <h3 className="text-xl font-bold text-pink-600 mb-3">Our Mission</h3>
                <p className="text-gray-600 leading-relaxed text-lg">
                  To deliver exceptional event experiences through creativity, dedication, and flawless execution, exceeding client expectations every time.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-bold text-purple-600 mb-3">Our Vision</h3>
                <p className="text-gray-600 leading-relaxed text-lg">
                  To be the leading event management company in India, renowned for our innovative approach, personalized service, and commitment to creating truly unforgettable moments. We aspire to build lasting relationships with our clients, becoming their go-to partner for all their celebration needs.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <section className="py-16 md:py-24 bg-gradient-to-br from-pink-50 to-purple-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 text-center mb-4 section-heading">Meet Our Core Team</h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto text-lg">The passionate professionals behind GatherGO's success</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-lg text-center hover-card">
              <img 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80" 
                alt="Rahul Sharma" 
                className="w-32 h-32 rounded-full mx-auto mb-4 border-4 border-pink-200 object-cover shadow-lg" 
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://ui-avatars.com/api/?name=Rahul+Sharma&size=128&background=pink&color=white';
                }}
                loading="lazy"
              />
              <h3 className="text-2xl font-semibold text-gray-900">Rahul Sharma</h3>
              <p className="text-pink-600 font-semibold mb-2 text-lg">Founder & CEO</p>
              <p className="text-gray-600 leading-relaxed">With over 10 years in event management, Rahul's vision drives GatherGO's success and innovation.</p>
            </div>
            
            <div className="bg-white p-8 rounded-2xl shadow-lg text-center hover-card">
              <img 
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80" 
                alt="Priya Patel" 
                className="w-32 h-32 rounded-full mx-auto mb-4 border-4 border-purple-200 object-cover shadow-lg" 
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://ui-avatars.com/api/?name=Priya+Patel&size=128&background=purple&color=white';
                }}
                loading="lazy"
              />
              <h3 className="text-2xl font-semibold text-gray-900">Priya Patel</h3>
              <p className="text-purple-600 font-semibold mb-2 text-lg">Creative Director</p>
              <p className="text-gray-600 leading-relaxed">Priya brings events to life with her innovative designs, specializing in stunning wedding aesthetics.</p>
            </div>
            
            <div className="bg-white p-8 rounded-2xl shadow-lg text-center hover-card">
              <img 
                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80" 
                alt="Vikram Joshi" 
                className="w-32 h-32 rounded-full mx-auto mb-4 border-4 border-blue-200 object-cover shadow-lg" 
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://ui-avatars.com/api/?name=Vikram+Joshi&size=128&background=blue&color=white';
                }}
                loading="lazy"
              />
              <h3 className="text-2xl font-semibold text-gray-900">Vikram Joshi</h3>
              <p className="text-blue-600 font-semibold mb-2 text-lg">Head of Operations</p>
              <p className="text-gray-600 leading-relaxed">Vikram ensures every event runs smoothly, mastering logistics and vendor coordination.</p>
            </div>
          </div>
        </div>
      </section>
      
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 text-center mb-4 section-heading">Why Choose GatherGO?</h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto text-lg">What sets us apart in the event management industry</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-8 border-2 border-gray-200 rounded-2xl hover-card bg-gradient-to-br from-white to-pink-50 hover:border-pink-300 transition-all">
              <div className="text-pink-600 text-5xl mb-4"><i className="fas fa-magic"></i></div>
              <h4 className="font-bold text-xl mb-3 text-gray-900">Personalized Touch</h4>
              <p className="text-gray-600 leading-relaxed">We tailor every event to reflect your unique style and personality.</p>
            </div>
            
            <div className="text-center p-8 border-2 border-gray-200 rounded-2xl hover-card bg-gradient-to-br from-white to-purple-50 hover:border-purple-300 transition-all">
              <div className="text-purple-600 text-5xl mb-4"><i className="fas fa-clipboard-check"></i></div>
              <h4 className="font-bold text-xl mb-3 text-gray-900">Meticulous Planning</h4>
              <p className="text-gray-600 leading-relaxed">Our team handles every detail, ensuring a seamless and stress-free experience.</p>
            </div>
            
            <div className="text-center p-8 border-2 border-gray-200 rounded-2xl hover-card bg-gradient-to-br from-white to-blue-50 hover:border-blue-300 transition-all">
              <div className="text-blue-600 text-5xl mb-4"><i className="fas fa-network-wired"></i></div>
              <h4 className="font-bold text-xl mb-3 text-gray-900">Extensive Network</h4>
              <p className="text-gray-600 leading-relaxed">Access to top vendors and venues across India at competitive prices.</p>
            </div>
            
            <div className="text-center p-8 border-2 border-gray-200 rounded-2xl hover-card bg-gradient-to-br from-white to-green-50 hover:border-green-300 transition-all">
              <div className="text-green-600 text-5xl mb-4"><i className="fas fa-hand-holding-heart"></i></div>
              <h4 className="font-bold text-xl mb-3 text-gray-900">Dedicated Support</h4>
              <p className="text-gray-600 leading-relaxed">Our passionate team is committed to making your event unforgettable.</p>
            </div>
          </div>
        </div>
      </section>
      
      <section className="py-16 md:py-24 bg-gradient-to-br from-gray-100 to-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 text-center mb-4 section-heading">Hear From Our Happy Clients</h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto text-lg">Real experiences from real customers</p>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-lg hover-card">
              <div className="flex items-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <i key={i} className="fas fa-star text-yellow-400 text-lg mr-1"></i>
                ))}
              </div>
              <p className="text-gray-600 italic mb-4 leading-relaxed text-lg">"GatherGO made our wedding absolutely magical! Their attention to detail was incredible."</p>
              <div className="flex items-center">
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 flex items-center justify-center text-white font-bold mr-3">
                  NR
                </div>
                <div>
                  <p className="text-gray-800 font-bold">Neha & Rohan</p>
                  <p className="text-pink-600 text-sm">Mumbai</p>
                </div>
              </div>
            </div>
            
            <div className="bg-white p-8 rounded-2xl shadow-lg hover-card">
              <div className="flex items-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <i key={i} className="fas fa-star text-yellow-400 text-lg mr-1"></i>
                ))}
              </div>
              <p className="text-gray-600 italic mb-4 leading-relaxed text-lg">"Professional, creative, and so easy to work with. Our corporate event was flawless thanks to them!"</p>
              <div className="flex items-center">
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 flex items-center justify-center text-white font-bold mr-3">
                  AM
                </div>
                <div>
                  <p className="text-gray-800 font-bold">Aditya Mehta</p>
                  <p className="text-blue-600 text-sm">Delhi</p>
                </div>
              </div>
            </div>
            
            <div className="bg-white p-8 rounded-2xl shadow-lg hover-card">
              <div className="flex items-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <i key={i} className="fas fa-star text-yellow-400 text-lg mr-1"></i>
                ))}
              </div>
              <p className="text-gray-600 italic mb-4 leading-relaxed text-lg">"From the first meeting to the final execution, everything was perfect. Highly recommend GatherGO!"</p>
              <div className="flex items-center">
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-green-500 to-teal-500 flex items-center justify-center text-white font-bold mr-3">
                  KF
                </div>
                <div>
                  <p className="text-gray-800 font-bold">The Kapoor Family</p>
                  <p className="text-green-600 text-sm">Bangalore</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
