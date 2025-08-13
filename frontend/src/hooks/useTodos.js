import { useState, useEffect, useCallback } from 'react';
import { 
  getAllTodos, 
  createTodo, 
  updateTodo, 
  deleteTodo, 
  toggleTodoComplete,
  getTodoStats 
} from '../services/todoService';
import toast from 'react-hot-toast';

const useTodos = () => {
  // State variables
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('all'); // 'all', 'active', 'completed'

  // Load todos from API
  const loadTodos = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      const todosData = await getAllTodos();
      setTodos(todosData);
    } catch (err) {
      setError(err.message);
      toast.error(`Failed to load todos: ${err.message}`);
    } finally {
      setLoading(false);
    }
  }, []);

  // Add new todo
  const addTodo = useCallback(async (todoData) => {
    if (!todoData.title || !todoData.title.trim()) {
      throw new Error('Title is required');
    }

    setLoading(true);
    setError(null);
    
    try {
      const newTodo = await createTodo(todoData);
      setTodos(prevTodos => [newTodo, ...prevTodos]); // Add to top
      toast.success('Todo created successfully!');
      return newTodo;
    } catch (err) {
      setError(err.message);
      toast.error(`Failed to create todo: ${err.message}`);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Update existing todo
  const updateTodoItem = useCallback(async (id, updates) => {
    setLoading(true);
    setError(null);
    
    try {
      const updatedTodo = await updateTodo(id, updates);
      setTodos(prevTodos => 
        prevTodos.map(todo => 
          todo.id === id ? updatedTodo : todo
        )
      );
      toast.success('Todo updated successfully!');
      return updatedTodo;
    } catch (err) {
      setError(err.message);
      toast.error(`Failed to update todo: ${err.message}`);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Remove todo
  const removeTodo = useCallback(async (id) => {
    // Store todo reference for rollback
    const todoToDelete = todos.find(todo => todo.id === id);
    
    // Optimistic update - remove from state immediately
    setTodos(prevTodos => prevTodos.filter(todo => todo.id !== id));
    
    try {
      await deleteTodo(id);
      toast.success('Todo deleted successfully!');
    } catch (err) {
      // Rollback on error
      setTodos(prevTodos => [...prevTodos, todoToDelete]);
      setError(err.message);
      toast.error(`Failed to delete todo: ${err.message}`);
      throw err;
    }
  }, [todos]);

  // Toggle todo completion status
  const toggleComplete = useCallback(async (id) => {
    const currentTodo = todos.find(todo => todo.id === id);
    if (!currentTodo) return;

    // Optimistic update
    const newCompleted = !currentTodo.completed;
    setTodos(prevTodos => 
      prevTodos.map(todo => 
        todo.id === id ? { ...todo, completed: newCompleted } : todo
      )
    );

    try {
      await updateTodo(id, { completed: newCompleted });
      const status = newCompleted ? 'completed' : 'marked as active';
      toast.success(`Todo ${status}!`);
    } catch (err) {
      // Rollback on error
      setTodos(prevTodos => 
        prevTodos.map(todo => 
          todo.id === id ? currentTodo : todo
        )
      );
      setError(err.message);
      toast.error(`Failed to toggle todo: ${err.message}`);
      throw err;
    }
  }, [todos]);

  // Filter todos based on current filter
  const getFilteredTodos = useCallback(() => {
    switch (filter) {
      case 'active':
        return todos.filter(todo => !todo.completed);
      case 'completed':
        return todos.filter(todo => todo.completed);
      default:
        return todos;
    }
  }, [todos, filter]);

  // Get todo statistics
  const getStats = useCallback(() => {
    const total = todos.length;
    const completed = todos.filter(todo => todo.completed).length;
    const active = total - completed;
    const completionPercentage = total > 0 ? Math.round((completed / total) * 100) : 0;

    return {
      total,
      completed,
      active,
      completionPercentage
    };
  }, [todos]);

  // Clear error
  const clearError = useCallback(() => {
    setError(null);
  }, []);

  // Load todos on component mount
  useEffect(() => {
    loadTodos();
  }, [loadTodos]);

  // Return state and functions
  return {
    // State
    todos: getFilteredTodos(),
    allTodos: todos,
    loading,
    error,
    filter,
    stats: getStats(),
    
    // Actions
    loadTodos,
    addTodo,
    updateTodo: updateTodoItem,
    removeTodo,
    toggleComplete,
    setFilter,
    clearError,
    
    // Computed values
    hasTodos: todos.length > 0,
    filteredCount: getFilteredTodos().length
  };
};

export default useTodos;
