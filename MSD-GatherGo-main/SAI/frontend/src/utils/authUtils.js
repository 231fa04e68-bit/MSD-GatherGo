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
  localStorage.setItem('token', token);
  localStorage.setItem('user', JSON.stringify(user));
  localStorage.setItem('userEmail', user.email);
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
    // Show user-friendly message
    const toast = document.createElement('div');
    toast.className = 'fixed top-4 right-4 bg-red-500 text-white px-6 py-3 rounded-lg shadow-lg z-50';
    toast.innerHTML = '<i class="fas fa-exclamation-circle mr-2"></i>Session expired. Please login again.';
    document.body.appendChild(toast);
    setTimeout(() => {
      document.body.removeChild(toast);
      window.location.href = '/login';
    }, 3000);
  }
};
