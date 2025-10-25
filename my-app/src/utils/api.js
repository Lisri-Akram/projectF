const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Generic API call function
export const apiCall = async (endpoint, options = {}) => {
  const token = localStorage.getItem('token');
  
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    },
    ...options,
  };

  if (config.body) {
    config.body = JSON.stringify(config.body);
  }

  try {
    const response = await fetch(`${API_URL}${endpoint}`, config);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Something went wrong');
    }

    return data;
  } catch (error) {
    throw error;
  }
};

// Auth API
export const authAPI = {
  register: (userData) => apiCall('/auth/register', { method: 'POST', body: userData }),
  login: (credentials) => apiCall('/auth/login', { method: 'POST', body: credentials }),
  getProfile: () => apiCall('/auth/me'),
};

// Products API
export const productsAPI = {
  getProducts: (params = '') => apiCall(`/products${params}`),
  getProduct: (id) => apiCall(`/products/${id}`),
  createProduct: (productData) => apiCall('/products', { method: 'POST', body: productData }),
};

// Orders API
export const ordersAPI = {
  createOrder: (orderData) => apiCall('/orders', { method: 'POST', body: orderData }),
  getMyOrders: () => apiCall('/orders/myorders'),
  getOrder: (id) => apiCall(`/orders/${id}`),
};