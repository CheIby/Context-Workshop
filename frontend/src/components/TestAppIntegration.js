import React, { useState } from 'react';
import Header from './Header';
import AddTodo from './AddTodo';
import FilterTabs from './FilterTabs';
import TodoList from './TodoList';
import NetworkTest from './NetworkTest';

// Mock data for testing integration
const mockTodos = [
  {
    id: 1,
    title: 'Learn React Hooks',
    description: 'Complete the React Hooks tutorial and build a sample app',
    completed: false,
    created_at: '2024-01-01T10:00:00.000Z',
    updated_at: '2024-01-01T10:00:00.000Z'
  },
  {
    id: 2,
    title: 'Build Todo App',
    description: 'Create a full-stack todo application with React and Node.js',
    completed: true,
    created_at: '2024-01-01T11:00:00.000Z',
    updated_at: '2024-01-01T15:00:00.000Z'
  },
  {
    id: 3,
    title: 'Deploy to Production',
    description: 'Deploy the todo app to Heroku or Vercel',
    completed: false,
    created_at: '2024-01-01T12:00:00.000Z',
    updated_at: '2024-01-01T12:00:00.000Z'
  },
  {
    id: 4,
    title: 'Write Documentation',
    description: 'Create comprehensive documentation for the project',
    completed: false,
    created_at: '2024-01-01T13:00:00.000Z',
    updated_at: '2024-01-01T13:00:00.000Z'
  },
  {
    id: 5,
    title: 'Add Unit Tests',
    description: 'Implement Jest tests for all components and functions',
    completed: true,
    created_at: '2024-01-01T14:00:00.000Z',
    updated_at: '2024-01-01T16:00:00.000Z'
  }
];

const TestAppIntegration = () => {
  const [todos, setTodos] = useState(mockTodos);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showError, setShowError] = useState(false);

  // Calculate stats
  const stats = {
    total: todos.length,
    active: todos.filter(todo => !todo.completed).length,
    completed: todos.filter(todo => todo.completed).length,
    completionPercentage: todos.length > 0 ? Math.round((todos.filter(todo => todo.completed).length / todos.length) * 100) : 0
  };

  // Mock handlers
  const handleAddTodo = async (todoData) => {
    setLoading(true);
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const newTodo = {
      id: Date.now(),
      ...todoData,
      completed: false,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    
    setTodos(prev => [newTodo, ...prev]);
    setLoading(false);
  };

  const handleUpdateTodo = async (id, updates) => {
    setLoading(true);
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 600));
    
    setTodos(prev => prev.map(todo => 
      todo.id === id ? { ...todo, ...updates, updated_at: new Date().toISOString() } : todo
    ));
    setLoading(false);
  };

  const handleDeleteTodo = async (id) => {
    setLoading(true);
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    setTodos(prev => prev.filter(todo => todo.id !== id));
    setLoading(false);
  };

  const handleToggleComplete = async (id) => {
    setLoading(true);
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 400));
    
    setTodos(prev => prev.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
    setLoading(false);
  };

  const handleFilterChange = (newFilter) => {
    setFilter(newFilter);
  };

  const handleClearError = () => {
    setError(null);
  };

  // Simulate different scenarios
  const simulateError = () => {
    console.log('Simulate Error clicked!');
    setError('This is a simulated error to test error handling. You can dismiss it or try again.');
  };

  const simulateNetworkError = () => {
    console.log('Network Error clicked!');
    setError('Network connection failed. Please check your internet connection and try again.');
  };

  const simulateServerError = () => {
    console.log('Server Error clicked!');
    setError('Server error (500). Our team has been notified and is working on a fix.');
  };

  const clearAllErrors = () => {
    console.log('Clear All Errors clicked!');
    setError(null);
    setShowError(false);
  };

  const resetTodos = () => {
    console.log('Reset Todos clicked!');
    setTodos([...mockTodos]);
    setFilter('all');
    setError(null);
    setShowError(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 p-3 sm:p-4 md:p-6">
      <div className="max-w-6xl mx-auto space-y-4 sm:space-y-6">
        {/* Test Header */}
        <div className="text-center">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-3 sm:mb-4">🧪 App Integration Test</h1>
          <p className="text-sm sm:text-base text-gray-600 px-2">Testing complete App.js integration with all components</p>
        </div>

        {/* Test Control Panel */}
        <div className="bg-white/90 backdrop-blur-sm shadow-xl rounded-3xl p-4 sm:p-6 border border-white/30">
          <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-3 sm:mb-4">🎮 Test Controls</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            {/* Data Controls */}
            <div className="space-y-2">
              <h4 className="font-semibold text-gray-700">Data Controls</h4>
              <button
                onClick={(event) => {
                  console.log('Reset Todos clicked!');
                  resetTodos();
                  // Visual feedback
                  const button = event.target;
                  button.style.transform = 'scale(0.95)';
                  setTimeout(() => {
                    button.style.transform = 'scale(1)';
                  }, 150);
                }}
                className="w-full px-4 py-2 bg-blue-100 text-blue-700 rounded-xl hover:bg-blue-200 transition-all duration-200 text-sm active:scale-95"
              >
                🔄 Reset Todos
              </button>
              <button
                onClick={(event) => {
                  console.log('Clear All clicked!');
                  setTodos([]);
                  // Visual feedback
                  const button = event.target;
                  button.style.transform = 'scale(0.95)';
                  setTimeout(() => {
                    button.style.transform = 'scale(1)';
                  }, 150);
                }}
                className="w-full px-4 py-2 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-all duration-200 text-sm active:scale-95"
              >
                🗑️ Clear All
              </button>
            </div>

            {/* Error Simulation */}
            <div className="space-y-2">
              <h4 className="font-semibold text-gray-700">Error Simulation</h4>
              <button
                onClick={(event) => {
                  console.log('Simulate Error clicked!');
                  simulateError();
                  // Visual feedback
                  const button = event.target;
                  button.style.transform = 'scale(0.95)';
                  setTimeout(() => {
                    button.style.transform = 'scale(1)';
                  }, 150);
                }}
                className="w-full px-4 py-2 bg-yellow-100 text-yellow-700 rounded-xl hover:bg-yellow-200 transition-all duration-200 text-sm active:scale-95"
              >
                ⚠️ Simulate Error
              </button>
              <button
                onClick={(event) => {
                  console.log('Network Error clicked!');
                  simulateNetworkError();
                  // Visual feedback
                  const button = event.target;
                  button.style.transform = 'scale(0.95)';
                  setTimeout(() => {
                    button.style.transform = 'scale(1)';
                  }, 150);
                }}
                className="w-full px-4 py-2 bg-orange-100 text-orange-700 rounded-xl hover:bg-orange-200 transition-all duration-200 text-sm active:scale-95"
              >
                🌐 Network Error
              </button>
              <button
                onClick={(event) => {
                  console.log('Server Error clicked!');
                  simulateServerError();
                  // Visual feedback
                  const button = event.target;
                  button.style.transform = 'scale(0.95)';
                  setTimeout(() => {
                    button.style.transform = 'scale(1)';
                  }, 150);
                }}
                className="w-full px-4 py-2 bg-red-100 text-red-700 rounded-xl hover:bg-red-200 transition-all duration-200 text-sm active:scale-95"
              >
                🖥️ Server Error
              </button>
            </div>

            {/* State Controls */}
            <div className="space-y-2">
              <h4 className="font-semibold text-gray-700">State Controls</h4>
              <button
                onClick={(event) => {
                  console.log('Toggle Show Error clicked!');
                  setShowError(!showError);
                  // Visual feedback
                  const button = event.target;
                  button.style.transform = 'scale(0.95)';
                  setTimeout(() => {
                    button.style.transform = 'scale(1)';
                  }, 150);
                }}
                className="w-full px-4 py-2 bg-purple-100 text-purple-700 rounded-xl hover:bg-purple-200 transition-all duration-200 text-sm active:scale-95"
              >
                {showError ? '🙈 Hide Error' : '👁️ Show Error'}
              </button>
              <button
                onClick={(event) => {
                  console.log('Clear All Errors clicked!');
                  clearAllErrors();
                  // Visual feedback
                  const button = event.target;
                  button.style.transform = 'scale(0.95)';
                  setTimeout(() => {
                    button.style.transform = 'scale(1)';
                  }, 150);
                }}
                className="w-full px-4 py-2 bg-green-100 text-green-700 rounded-xl hover:bg-green-200 transition-all duration-200 text-sm active:scale-95"
              >
                ✅ Clear Errors
              </button>
            </div>
          </div>
        </div>

        {/* Main App Components */}
        <div className="space-y-6">
          {/* Header */}
          <Header 
            title="Todo List App"
            stats={stats}
          />

          {/* Network Test */}
          <NetworkTest />

          {/* Add Todo */}
          <AddTodo 
            onAdd={handleAddTodo}
            loading={loading}
          />

          {/* Filter Tabs */}
          <FilterTabs
            currentFilter={filter}
            onFilterChange={handleFilterChange}
            stats={stats}
          />

          {/* Todo List */}
          <TodoList
            todos={todos}
            loading={loading}
            error={error}
            filter={filter}
            onToggleComplete={handleToggleComplete}
            onEdit={handleUpdateTodo}
            onDelete={handleDeleteTodo}
          />

          {/* Error Display */}
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-2xl p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-red-100 rounded-full flex items-center justify-center">
                    <span className="text-red-600 text-sm font-bold">!</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-red-800">Error</h3>
                    <p className="text-red-600">{error}</p>
                  </div>
                </div>
                <button
                  onClick={(event) => {
                    handleClearError();
                    // Visual feedback
                    const button = event.target;
                    button.style.transform = 'scale(0.95)';
                    setTimeout(() => {
                      button.style.transform = 'scale(1)';
                    }, 150);
                  }}
                  className="px-4 py-2 bg-red-100 text-red-700 rounded-xl hover:bg-red-200 transition-all duration-200 active:scale-95"
                >
                  Dismiss
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Debug Information */}
        <div className="bg-white/90 backdrop-blur-sm shadow-xl rounded-3xl p-6 border border-white/30">
          <h3 className="text-xl font-bold text-gray-800 mb-4">🔍 Integration Debug Info</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
            <div>
              <strong>Current Filter:</strong> {filter}
            </div>
            <div>
              <strong>Total Todos:</strong> {stats.total}
            </div>
            <div>
              <strong>Loading State:</strong> {loading ? 'Yes' : 'No'}
            </div>
            <div>
              <strong>Error State:</strong> {error ? 'Yes' : 'No'}
            </div>
            <div>
              <strong>Active Todos:</strong> {stats.active}
            </div>
            <div>
              <strong>Completed Todos:</strong> {stats.completed}
            </div>
            <div>
              <strong>Completion %:</strong> {stats.completionPercentage}%
            </div>
            <div>
              <strong>Filtered Count:</strong> {todos.filter(todo => {
                switch (filter) {
                  case 'active': return !todo.completed;
                  case 'completed': return todo.completed;
                  default: return true;
                }
              }).length}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestAppIntegration;
