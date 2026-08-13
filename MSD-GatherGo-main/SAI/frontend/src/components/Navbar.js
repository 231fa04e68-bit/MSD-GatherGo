import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';

const Navbar = () => {
  const [searchVisible, setSearchVisible] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { cartItems, getTotalQuantity, calculateCartTotal, clearCart, updateQuantity, removeFromCart, checkout, user, isAuthenticated, logout } = useApp();

  const isActive = (path) => location.pathname === path;

  const handleSearch = (e) => {
    if (e.key === 'Enter' && searchTerm.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchTerm)}`);
      setSearchVisible(false);
      setSearchTerm('');
    }
  };

  const handleCheckout = () => {
    const success = checkout();
    if (success) {
      navigate('/home');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
    setProfileDropdownOpen(false);
  };

  // Close dropdowns when clicking outside
  React.useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest('.profile-container') && !event.target.closest('.cart-container')) {
        setProfileDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <nav className="flex items-center justify-between p-4 bg-gradient-to-r from-pink-700 to-purple-700 shadow-lg sticky top-0 z-50">
      <div className="flex items-center space-x-4">
        <Link to="/home" className="flex items-center space-x-2">
          <div className="w-10 h-10 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full flex items-center justify-center">
            <i className="fas fa-calendar-check text-white text-lg"></i>
          </div>
          <span className="text-white font-bold text-2xl font-['Playfair_Display',_serif]">GatherGO</span>
        </Link>
      </div>
      
      <div className="flex items-center space-x-6">
        <div className="hidden md:flex space-x-6 items-center">
          <Link to="/home" className={`nav-link text-white ${isActive('/home') ? 'active' : ''}`}>HOME</Link>
          <Link to="/about" className={`nav-link text-white ${isActive('/about') ? 'active' : ''}`}>ABOUT</Link>
          <Link to="/services" className={`nav-link text-white ${isActive('/services') ? 'active' : ''}`}>SERVICES</Link>
          <Link to="/gallery" className={`nav-link text-white ${isActive('/gallery') ? 'active' : ''}`}>GALLERY</Link>
          <Link to="/contact" className={`nav-link text-white ${isActive('/contact') ? 'active' : ''}`}>CONTACT</Link>
        </div>
        
        {isAuthenticated ? (
          <div className="flex items-center space-x-4">
            <div className="flex items-center">
              <button 
                onClick={() => setSearchVisible(!searchVisible)}
                className="text-white hover:text-pink-200 transition duration-200"
                title="Search"
                aria-label="Search"
              >
                <i className="fas fa-search text-lg"></i>
              </button>
              {searchVisible && (
                <div className="absolute right-20 mt-12 md:mt-0 md:relative md:right-0 z-20 ml-2">
                  <input
                    type="text"
                    id="search-input"
                    name="search"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    onKeyUp={handleSearch}
                    placeholder="Search..."
                    className="border rounded-lg px-2 py-1 shadow-sm focus:outline-none focus:ring-2 focus:ring-pink-500"
                    autoFocus
                  />
                </div>
              )}
            </div>
            
            <div className="cart-container relative">
              <button 
                className="text-white hover:text-pink-200 transition duration-200 relative"
                title="Shopping cart"
                aria-label="Shopping cart"
              >
                <i className="fas fa-shopping-cart text-lg"></i>
                <span className="absolute -top-2 -right-2 bg-yellow-400 text-gray-900 text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
                  {getTotalQuantity()}
                </span>
              </button>
              <div className="cart-dropdown">
                <h4 className="font-bold text-gray-800 mb-2 border-b pb-2">Your Catering Order</h4>
                <div className="max-h-60 overflow-y-auto">
                  {cartItems.length === 0 ? (
                    <p className="text-gray-500 text-center py-4">Your cart is empty</p>
                  ) : (
                    cartItems.map((item, index) => (
                      <div key={index} className="cart-item">
                        <img src={item.image} alt={item.name} className="w-12 h-12 object-cover rounded mr-3 flex-shrink-0" />
                        <div className="flex-grow">
                          <p className="text-sm font-medium text-gray-800">{item.name}</p>
                          <p className="text-xs text-gray-500">₹{item.price.toLocaleString()} x {item.quantity}</p>
                        </div>
                        <div className="flex items-center ml-2">
                          <button
                            onClick={() => updateQuantity(index, item.quantity - 1)}
                            className={`text-gray-500 hover:text-pink-600 px-1 ${item.quantity <= 1 ? 'opacity-50 cursor-not-allowed' : ''}`}
                            disabled={item.quantity <= 1}
                          >
                            <i className="fas fa-minus-circle text-sm"></i>
                          </button>
                          <span className="text-sm font-medium mx-1">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(index, item.quantity + 1)}
                            className="text-gray-500 hover:text-pink-600 px-1"
                          >
                            <i className="fas fa-plus-circle text-sm"></i>
                          </button>
                          <button
                            onClick={() => removeFromCart(index)}
                            className="text-red-500 hover:text-red-700 ml-3 pl-1 border-l border-gray-200"
                          >
                            <i className="fas fa-trash-alt text-sm"></i>
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
                <div className="mt-4 flex justify-between items-center border-t pt-2">
                  <span className="font-bold text-gray-800">Total: ₹{calculateCartTotal().toLocaleString()}</span>
                  <button onClick={clearCart} className="text-sm text-pink-600 hover:text-pink-800 font-medium">
                    Clear Cart
                  </button>
                </div>
                {cartItems.length > 0 && (
                  <button
                    onClick={handleCheckout}
                    className="mt-4 w-full bg-pink-600 text-white font-semibold py-2 rounded-lg hover:bg-pink-700 transition duration-300"
                  >
                    Proceed to Checkout
                  </button>
                )}
              </div>
            </div>
            
            <div className="profile-container relative">
              <button 
                onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                className="text-white hover:text-pink-200 transition duration-200 focus:outline-none"
                title="User profile"
                aria-label="User profile"
              >
                <i className="fas fa-user-circle text-2xl"></i>
              </button>
              {profileDropdownOpen && (
                <div className="profile-dropdown" style={{ display: 'block' }}>
                  {user && (
                    <div className="px-4 py-2 border-b border-gray-200">
                      <p className="text-sm font-semibold text-gray-800">{user.name || user.email}</p>
                      <p className="text-xs text-gray-500">{user.email}</p>
                    </div>
                  )}
                  <Link to="/profile" onClick={() => setProfileDropdownOpen(false)}>
                    <i className="fas fa-user fa-fw"></i> Profile
                  </Link>
                  <Link to="/settings" onClick={() => setProfileDropdownOpen(false)}>
                    <i className="fas fa-cog fa-fw"></i> Settings
                  </Link>
                  <button 
                    type="button"
                    onClick={(e) => { e.preventDefault(); handleLogout(); }} 
                    className="text-red-600 bg-transparent border-none cursor-pointer w-full text-left px-4 py-2 hover:bg-gray-100"
                  >
                    <i className="fas fa-sign-out-alt fa-fw"></i> Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        ) : (
          <Link 
            to="/login" 
            className="bg-white text-pink-600 px-4 py-2 rounded-lg font-semibold hover:bg-pink-50 transition duration-300"
          >
            Login
          </Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
