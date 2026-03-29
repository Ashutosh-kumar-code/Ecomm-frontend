import axios from 'axios';

const API_URL = 'http://localhost:5000/api/v1/auth';

// Get user profile
export const getProfile = async () => {
  const token = localStorage.getItem('token');
  if (!token) {
    throw new Error('Please login to view profile');
  }
  
  const config = {
    headers: { Authorization: `Bearer ${token}` },
  };
  
  try {
    const response = await axios.get(`${API_URL}/me`, config);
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

// Update user profile
export const updateProfile = async (profileData) => {
  const token = localStorage.getItem('token');
  if (!token) {
    throw new Error('Please login to update profile');
  }
  
  const config = {
    headers: { Authorization: `Bearer ${token}` },
  };
  
  try {
    const response = await axios.put(`${API_URL}/me`, profileData, config);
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
