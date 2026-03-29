import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api/v1/orders';

// Get auth token
const getToken = () => {
  return localStorage.getItem('token');
};

// Set auth token
const setAuthHeader = () => {
  const token = getToken();
  if (token) {
    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  }
};

// Get user orders
export const getOrders = async () => {
  try {
    setAuthHeader();
    const response = await axios.get(`${API_BASE_URL}`);
    return response.data;
  } catch (error) {
    console.error('Get orders error:', error);
    throw error;
  }
};

// Create new order
export const createOrder = async (orderData) => {
  try {
    const token = getToken();
    if (!token) {
      throw new Error('No authentication token found');
    }
    
    console.log('Creating order with token:', token);
    console.log('Token length:', token.length);
    
    // Check token format
    const tokenParts = token.split('.');
    console.log('Token parts:', tokenParts.length);
    if (tokenParts.length === 3) {
      try {
        const payload = JSON.parse(atob(tokenParts[1]));
        console.log('Token payload:', payload);
        console.log('Token expires at:', new Date(payload.exp * 1000));
        console.log('Current time:', new Date());
        
        // Check if token is expired or will expire soon
        const currentTime = Math.floor(Date.now() / 1000);
        const timeUntilExpiry = payload.exp - currentTime;
        console.log('Time until expiry:', timeUntilExpiry, 'seconds');
        
        if (timeUntilExpiry < 300) { // Will expire in less than 5 minutes
          console.warn('Token will expire soon!');
        }
      } catch (e) {
        console.log('Cannot decode token payload:', e);
      }
    }
    
    const response = await axios.post(`${API_BASE_URL}`, orderData, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });
    
    return response.data;
  } catch (error) {
    console.error('Create order error:', error);
    console.error('Error status:', error.response?.status);
    console.error('Error data:', error.response?.data);
    
    // Handle specific error codes
    if (error.response?.status === 401) {
      const errorCode = error.response.data?.code;
      
      if (errorCode === 'TOKEN_EXPIRED') {
        throw new Error('Your session has expired. Please login again to continue.');
      } else if (errorCode === 'TOKEN_EXPIRING_SOON') {
        throw new Error('Your session is expiring soon. Please login again for a fresh session.');
      } else if (errorCode === 'NO_TOKEN') {
        throw new Error('No authentication token found. Please login.');
      } else {
        throw new Error('Authentication failed. Please login again.');
      }
    }
    
    throw error;
  }
};

// Get order by ID
export const getOrderById = async (orderId) => {
  try {
    setAuthHeader();
    const response = await axios.get(`${API_BASE_URL}/${orderId}`);
    return response.data;
  } catch (error) {
    console.error('Get order error:', error);
    throw error;
  }
};
