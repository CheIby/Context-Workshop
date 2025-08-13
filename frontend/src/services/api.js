import axios from 'axios';

// API Configuration
const API_CONFIG = {
  baseURL: process.env.REACT_APP_API_BASE_URL || 'http://localhost:3001/api',
  timeout: process.env.REACT_APP_API_TIMEOUT || 10000,
  headers: {
    'Content-Type': 'application/json',
  },
};

// Create axios instance
const api = axios.create(API_CONFIG);

// Request interceptor
api.interceptors.request.use(
  (config) => {
    // Add timestamp for debugging
    config.metadata = { startTime: new Date() };
    
    // Log request in development
    if (process.env.NODE_ENV === 'development') {
      console.log(`🚀 API Request: ${config.method?.toUpperCase()} ${config.url}`, config.data);
    }
    
    return config;
  },
  (error) => {
    console.error('❌ Request Error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => {
    // Calculate response time
    const endTime = new Date();
    const startTime = response.config.metadata?.startTime;
    const duration = startTime ? endTime - startTime : 0;
    
    // Log response in development
    if (process.env.NODE_ENV === 'development') {
      console.log(`✅ API Response: ${response.status} ${response.config.url} (${duration}ms)`, response.data);
    }
    
    return response;
  },
  (error) => {
    // Calculate response time for errors
    const endTime = new Date();
    const startTime = error.config?.metadata?.startTime;
    const duration = startTime ? endTime - startTime : 0;
    
    // Enhanced error logging
    if (error.response) {
      // Server responded with error status
      console.error(`❌ API Error ${error.response.status}: ${error.config?.url} (${duration}ms)`, {
        status: error.response.status,
        statusText: error.response.statusText,
        data: error.response.data,
        headers: error.response.headers,
      });
    } else if (error.request) {
      // Request was made but no response received
      console.error(`🌐 Network Error: ${error.config?.url} (${duration}ms)`, {
        message: 'No response received',
        request: error.request,
      });
    } else {
      // Something else happened
      console.error('❌ Request Setup Error:', error.message);
    }
    
    return Promise.reject(error);
  }
);

// API Methods
export const todoAPI = {
  // Get all todos
  getAll: async (params = {}) => {
    try {
      const response = await api.get('/todos', { params });
      return response.data;
    } catch (error) {
      throw new Error(`Failed to fetch todos: ${error.message}`);
    }
  },

  // Get single todo
  getById: async (id) => {
    try {
      const response = await api.get(`/todos/${id}`);
      return response.data;
    } catch (error) {
      throw new Error(`Failed to fetch todo ${id}: ${error.message}`);
    }
  },

  // Create new todo
  create: async (todoData) => {
    try {
      const response = await api.post('/todos', todoData);
      return response.data;
    } catch (error) {
      throw new Error(`Failed to create todo: ${error.message}`);
    }
  },

  // Update todo
  update: async (id, updates) => {
    try {
      const response = await api.put(`/todos/${id}`, updates);
      return response.data;
    } catch (error) {
      throw new Error(`Failed to update todo ${id}: ${error.message}`);
    }
  },

  // Delete todo
  delete: async (id) => {
    try {
      const response = await api.delete(`/todos/${id}`);
      return response.data;
    } catch (error) {
      throw new Error(`Failed to delete todo ${id}: ${error.message}`);
    }
  },

  // Toggle todo completion
  toggleComplete: async (id) => {
    try {
      const response = await api.patch(`/todos/${id}/toggle`);
      return response.data;
    } catch (error) {
      throw new Error(`Failed to toggle todo ${id}: ${error.message}`);
    }
  },
};

// Health check
export const healthCheck = async () => {
  try {
    const response = await api.get('/health');
    return response.data;
  } catch (error) {
    throw new Error(`Health check failed: ${error.message}`);
  }
};

// Export axios instance for custom requests
export { api };

// Export default API methods
export default todoAPI;
