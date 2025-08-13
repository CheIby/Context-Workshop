import axios from 'axios';

// Create axios instance with base configuration
const apiClient = axios.create({
  baseURL: process.env.REACT_APP_API_URL + process.env.REACT_APP_API_BASE_PATH,
  timeout: 10000, // 10 seconds
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: false,
});

// Request interceptor for logging
apiClient.interceptors.request.use(
  (config) => {
    console.log(`🚀 API Request: ${config.method?.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    console.error('❌ Request Error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor for logging and error handling
apiClient.interceptors.response.use(
  (response) => {
    console.log(`✅ API Response: ${response.status} ${response.config.url}`);
    return response;
  },
  (error) => {
    console.error('❌ Response Error:', error.response?.status, error.response?.data);
    return Promise.reject(error);
  }
);

/**
 * Get all todos with optional filtering and pagination
 * @param {Object} params - Query parameters
 * @param {boolean} params.completed - Filter by completion status
 * @param {number} params.limit - Number of records to return (max 100)
 * @param {number} params.offset - Skip records for pagination
 * @param {string} params.search - Search in title and description
 * @param {string} params.sort - Field to sort by (created_at, title, updated_at)
 * @param {string} params.order - Sort order (asc, desc)
 * @returns {Promise<Array>} Array of todos
 */
export const getAllTodos = async (params = {}) => {
  try {
    const response = await apiClient.get('/todos', { params });
    
    if (response.data.success) {
      return response.data.data.todos;
    } else {
      throw new Error(response.data.error || 'Failed to fetch todos');
    }
  } catch (error) {
    if (error.response?.data?.error) {
      throw new Error(error.response.data.error);
    }
    throw new Error('Network error occurred while fetching todos');
  }
};

/**
 * Get a single todo by ID
 * @param {number} id - Todo ID
 * @returns {Promise<Object>} Todo object
 */
export const getTodoById = async (id) => {
  try {
    const response = await apiClient.get(`/todos/${id}`);
    
    if (response.data.success) {
      return response.data.data.todo;
    } else {
      throw new Error(response.data.error || 'Failed to fetch todo');
    }
  } catch (error) {
    if (error.response?.status === 404) {
      throw new Error('Todo not found');
    }
    if (error.response?.data?.error) {
      throw new Error(error.response.data.error);
    }
    throw new Error('Network error occurred while fetching todo');
  }
};

/**
 * Create a new todo
 * @param {Object} todoData - Todo data
 * @param {string} todoData.title - Todo title (required)
 * @param {string} todoData.description - Todo description (optional)
 * @param {boolean} todoData.completed - Completion status (optional, default: false)
 * @returns {Promise<Object>} Created todo object
 */
export const createTodo = async (todoData) => {
  try {
    // Validate required fields
    if (!todoData.title || !todoData.title.trim()) {
      throw new Error('Title is required');
    }

    const response = await apiClient.post('/todos', todoData);
    
    if (response.data.success) {
      return response.data.data.todo;
    } else {
      throw new Error(response.data.error || 'Failed to create todo');
    }
  } catch (error) {
    if (error.response?.status === 400) {
      throw new Error(error.response.data.error || 'Validation error');
    }
    if (error.response?.data?.error) {
      throw new Error(error.response.data.error);
    }
    throw new Error('Network error occurred while creating todo');
  }
};

/**
 * Update an existing todo
 * @param {number} id - Todo ID
 * @param {Object} updates - Fields to update
 * @param {string} updates.title - New title (optional)
 * @param {string} updates.description - New description (optional)
 * @param {boolean} updates.completed - New completion status (optional)
 * @returns {Promise<Object>} Updated todo object
 */
export const updateTodo = async (id, updates) => {
  try {
    // Validate ID
    if (!id || isNaN(parseInt(id)) || parseInt(id) <= 0) {
      throw new Error('Invalid todo ID');
    }

    const response = await apiClient.put(`/todos/${id}`, updates);
    
    if (response.data.success) {
      return response.data.data.todo;
    } else {
      throw new Error(response.data.error || 'Failed to update todo');
    }
  } catch (error) {
    if (error.response?.status === 404) {
      throw new Error('Todo not found');
    }
    if (error.response?.status === 400) {
      throw new Error(error.response.data.error || 'Validation error');
    }
    if (error.response?.data?.error) {
      throw new Error(error.response.data.error);
    }
    throw new Error('Network error occurred while updating todo');
  }
};

/**
 * Delete a todo
 * @param {number} id - Todo ID
 * @returns {Promise<Object>} Deletion confirmation
 */
export const deleteTodo = async (id) => {
  try {
    // Validate ID
    if (!id || isNaN(parseInt(id)) || parseInt(id) <= 0) {
      throw new Error('Invalid todo ID');
    }

    const response = await apiClient.delete(`/todos/${id}`);
    
    if (response.data.success) {
      return response.data.data;
    } else {
      throw new Error(response.data.error || 'Failed to delete todo');
    }
  } catch (error) {
    if (error.response?.status === 404) {
      throw new Error('Todo not found');
    }
    if (error.response?.data?.error) {
      throw new Error(error.response.data.error);
    }
    throw new Error('Network error occurred while deleting todo');
  }
};

/**
 * Toggle todo completion status
 * @param {number} id - Todo ID
 * @returns {Promise<Object>} Updated todo object
 */
export const toggleTodoComplete = async (id) => {
  try {
    // Get current todo to check current status
    const currentTodo = await getTodoById(id);
    const newStatus = !currentTodo.completed;
    
    return await updateTodo(id, { completed: newStatus });
  } catch (error) {
    throw new Error(`Failed to toggle todo completion: ${error.message}`);
  }
};

/**
 * Search todos by keyword
 * @param {string} keyword - Search keyword
 * @returns {Promise<Array>} Array of matching todos
 */
export const searchTodos = async (keyword) => {
  if (!keyword || !keyword.trim()) {
    return getAllTodos();
  }
  
  return getAllTodos({ search: keyword.trim() });
};

/**
 * Get todos by completion status
 * @param {boolean} completed - Completion status to filter by
 * @returns {Promise<Array>} Array of filtered todos
 */
export const getTodosByStatus = async (completed) => {
  return getAllTodos({ completed });
};

/**
 * Get todo statistics
 * @returns {Promise<Object>} Todo statistics
 */
export const getTodoStats = async () => {
  try {
    const allTodos = await getAllTodos();
    
    const total = allTodos.length;
    const completed = allTodos.filter(todo => todo.completed).length;
    const active = total - completed;
    const completionPercentage = total > 0 ? Math.round((completed / total) * 100) : 0;
    
    return {
      total,
      completed,
      active,
      completionPercentage
    };
  } catch (error) {
    throw new Error(`Failed to get todo statistics: ${error.message}`);
  }
};

export default {
  getAllTodos,
  getTodoById,
  createTodo,
  updateTodo,
  deleteTodo,
  toggleTodoComplete,
  searchTodos,
  getTodosByStatus,
  getTodoStats
};
