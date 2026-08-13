import React, { createContext, useContext, useState, useEffect } from 'react';
import { isTokenExpired, getTokenFromStorage, removeTokenFromStorage } from '../utils/authUtils';

const AppContext = createContext();

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [selectedLocation, setSelectedLocation] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const storedEmail = localStorage.getItem('userEmail');
    const storedUser = localStorage.getItem('user');
    const token = getTokenFromStorage();
    
    // Check if token is expired
    if (token && isTokenExpired(token)) {
      removeTokenFromStorage();
      setUserEmail('');
      setUser(null);
      setIsAuthenticated(false);
      return;
    }
    
    if (storedEmail && storedUser) {
      setUserEmail(storedEmail);
      try {
        const userData = JSON.parse(storedUser);
        setUser(userData);
        setIsAuthenticated(true);
      } catch (e) {
        // If parsing fails, just use email
        setUser({ email: storedEmail, name: storedEmail.split('@')[0] });
        setIsAuthenticated(true);
      }
    }
  }, []);

  const addToCart = (name, price, image) => {
    setCartItems(prev => {
      const existingItem = prev.find(item => item.name === name);
      if (existingItem) {
        return prev.map(item =>
          item.name === name
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { name, price, image, quantity: 1 }];
    });
    
    const shortName = name.length > 20 ? name.substring(0, 17) + '...' : name;
    showCartNotification(`${shortName} added!`);
  };

  const updateQuantity = (index, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(index);
    } else {
      setCartItems(prev =>
        prev.map((item, i) => (i === index ? { ...item, quantity: newQuantity } : item))
      );
    }
  };

  const removeFromCart = (index) => {
    setCartItems(prev => prev.filter((_, i) => i !== index));
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const calculateCartTotal = () => {
    return cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  };

  const getTotalQuantity = () => {
    return cartItems.reduce((sum, item) => sum + item.quantity, 0);
  };

  const showCartNotification = (message) => {
    const notification = document.createElement('div');
    notification.className = 'fixed bottom-5 right-5 bg-green-500 text-white px-4 py-2 rounded-lg shadow-md text-sm z-50 animate-pulse';
    notification.textContent = message;
    document.body.appendChild(notification);
    setTimeout(() => notification.remove(), 2500);
  };

  const checkout = () => {
    if (cartItems.length > 0) {
      alert(`Simulating checkout...\nProceeding with ${cartItems.length} item type(s) (Total Quantity: ${getTotalQuantity()}).\nTotal Cost: ₹${calculateCartTotal().toLocaleString()}`);
      clearCart();
      return true;
    } else {
      alert('Your cart is empty.');
      return false;
    }
  };

  const login = (email, userData) => {
    setUserEmail(email);
    setUser(userData || { email, name: email.split('@')[0] });
    setIsAuthenticated(true);
    localStorage.setItem('userEmail', email);
    localStorage.setItem('user', JSON.stringify(userData || { email, name: email.split('@')[0] }));
  };

  const logout = () => {
    setUserEmail('');
    setUser(null);
    setIsAuthenticated(false);
    removeTokenFromStorage();
    clearCart();
  };

  const value = {
    cartItems,
    selectedLocation,
    userEmail,
    user,
    isAuthenticated,
    setSelectedLocation,
    setUserEmail,
    setUser,
    login,
    logout,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    calculateCartTotal,
    getTotalQuantity,
    checkout
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

