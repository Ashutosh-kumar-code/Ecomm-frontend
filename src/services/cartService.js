import axios from 'axios';

const API_URL = 'http://localhost:5000/api/v1/cart';

// Get cart items
export const getCart = async () => {
  const token = localStorage.getItem('token');
  if (!token) {
    throw new Error('Please login to view cart');
  }
  
  const config = {
    headers: { Authorization: `Bearer ${token}` },
  };
  
  try {
    const response = await axios.get(API_URL, config);
    return response.data;
  } catch (error) {
    const message = error.response?.data?.message || error.message;
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    throw message;
  }
};

// Add item to cart
export const addToCart = async (productId, quantity = 1) => {
  const token = localStorage.getItem('token');
  if (!token) {
    throw new Error('Please login to add items to cart');
  }
  
  const config = {
    headers: { Authorization: `Bearer ${token}` },
  };
  
  try {
    const response = await axios.post(`${API_URL}/add`, { productId, quantity }, config);
    return response.data;
  } catch (error) {
    const message = error.response?.data?.message || error.message;
    console.log('Cart API Error:', message);
    console.log('Token being sent:', token);
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    throw message;
  }
};

// Update cart item quantity
export const updateCartItem = async (productId, quantity) => {
  const token = localStorage.getItem('token');
  if (!token) {
    throw new Error('Please login to update cart');
  }
  
  const config = {
    headers: { Authorization: `Bearer ${token}` },
  };
  
  try {
    const response = await axios.put(`${API_URL}/update`, { productId, quantity }, config);
    return response.data;
  } catch (error) {
    const message = error.response?.data?.message || error.message;
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    throw message;
  }
};

// Remove item from cart
export const removeFromCart = async (productId) => {
  const token = localStorage.getItem('token');
  if (!token) {
    throw new Error('Please login to manage cart');
  }
  
  const config = {
    headers: { Authorization: `Bearer ${token}` },
  };
  
  try {
    const response = await axios.delete(`${API_URL}/remove/${productId}`, config);
    return response.data;
  } catch (error) {
    const message = error.response?.data?.message || error.message;
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    throw message;
  }
};

// Clear cart
export const clearCart = async () => {
  const token = localStorage.getItem('token');
  if (!token) {
    throw new Error('Please login to clear cart');
  }
  
  const config = {
    headers: { Authorization: `Bearer ${token}` },
  };
  
  try {
    const response = await axios.delete(`${API_URL}/clear`, config);
    return response.data;
  } catch (error) {
    const message = error.response?.data?.message || error.message;
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    throw message;
  }
};
