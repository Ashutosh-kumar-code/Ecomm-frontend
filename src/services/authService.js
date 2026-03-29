import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api/v1';

// Login user
export const login = async (email, password) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/auth/login`, {
      email,
      password
    });
    
    if (response.data.success && response.data.token) {
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
    }
    
    return response.data;
  } catch (error) {
    console.error('Login error:', error);
    throw error;
  }
};

// Refresh token (extend session)
export const refreshToken = async () => {
  try {
    const token = localStorage.getItem('token');
    if (!token) {
      throw new Error('No token to refresh');
    }
    
    const response = await axios.post(`${API_BASE_URL}/auth/refresh`, {
      token
    });
    
    if (response.data.success && response.data.token) {
      localStorage.setItem('token', response.data.token);
      return response.data.token;
    }
    
    throw new Error('Token refresh failed');
  } catch (error) {
    console.error('Token refresh error:', error);
    throw error;
  }
};

// Check if token is valid and not expiring soon
export const checkToken = async () => {
  try {
    const token = localStorage.getItem('token');
    if (!token) {
      console.log('No token found in localStorage');
      return false;
    }
    
    console.log('Checking token validity...');
    
    // Try to decode the token first to check if it's expired
    const tokenParts = token.split('.');
    if (tokenParts.length !== 3) {
      console.log('Invalid token format');
      return false;
    }
    
    const payload = JSON.parse(atob(tokenParts[1]));
    const currentTime = Date.now() / 1000;
    
    if (payload.exp < currentTime) {
      console.log('Token has expired');
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      return false;
    }
    
    // Check if token will expire in next 10 minutes
    const timeUntilExpiry = payload.exp - currentTime;
    if (timeUntilExpiry < 600) { // 10 minutes = 600 seconds
      console.log('Token will expire soon, attempting refresh...');
      try {
        await refreshToken();
        console.log('Token refreshed successfully');
        return true;
      } catch (refreshError) {
        console.log('Token refresh failed:', refreshError);
        return false;
      }
    }
    
    console.log('Token is valid and not expiring soon');
    return true;
  } catch (error) {
    console.error('Token validation error:', error);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    return false;
  }
};

// Logout user
export const logout = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  window.location.href = '/login';
};
