import { showToast } from './environment';

// Token validation and refresh utilities

export const isTokenExpired = (token) => {
  if (!token) return true;
  
  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    const currentTime = Date.now() / 1000;
    return payload.exp < currentTime;
  } catch (error) {
    console.error('Error checking token expiration:', error);
    return true; // Assume expired if there's an error
  }
};

export const getTokenFromStorage = () => {
  return localStorage.getItem('token');
};

export const removeTokenFromStorage = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  localStorage.removeItem('userEmail');
};

export const setTokenInStorage = (token, user) => {
  if (token) {
    localStorage.setItem('token', token);
  }
  if (user) {
    localStorage.setItem('user', JSON.stringify(user));
    if (user.email) {
      localStorage.setItem('userEmail', user.email);
    }
  }
};

export const createAuthenticatedRequest = async (url, options = {}) => {
  const token = getTokenFromStorage();
  
  if (!token) {
    throw new Error('No authentication token found');
  }
  
  if (isTokenExpired(token)) {
    removeTokenFromStorage();
    window.location.href = '/login';
    throw new Error('Token expired. Please login again.');
  }
  
  const defaultOptions = {
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
      ...options.headers
    }
  };
  
  const response = await fetch(url, { ...defaultOptions, ...options });
  
  if (response.status === 401) {
    removeTokenFromStorage();
    window.location.href = '/login';
    throw new Error('Authentication failed. Please login again.');
  }
  
  return response;
};

export const handleAuthError = (error) => {
  if (error.message.includes('token') || error.message.includes('Authentication')) {
    removeTokenFromStorage();
    showToast('Session expired. Please login again.', 'error');
    setTimeout(() => {
      window.location.href = '/login';
    }, 2000);
  }
};
