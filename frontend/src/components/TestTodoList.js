import React, { useState } from 'react';
import TodoList from './TodoList';
import FilterTabs from './FilterTabs';

// Mock data for testing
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

const TestTodoList = () => {
  const [todos, setTodos] = useState(mockTodos);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Calculate stats
  const stats = {
    total: todos.length,
    active: todos.filter(todo => !todo.completed).length,
    completed: todos.filter(todo => todo.completed).length
  };

  // Mock handlers
  const handleToggleComplete = async (id) => {
    setLoading(true);
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    setTodos(prev => prev.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
    setLoading(false);
  };

  const handleUpdate = async (id, updates) => {
    setLoading(true);
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    setTodos(prev => prev.map(todo => 
      todo.id === id ? { ...todo, ...updates, updated_at: new Date().toISOString() } : todo
    ));
    setLoading(false);
  };

  const handleDelete = async (id) => {
    setLoading(true);
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    setTodos(prev => prev.filter(todo => todo.id !== id));
    setLoading(false);
  };

  const handleFilterChange = (newFilter) => {
    setFilter(newFilter);
  };

  const handleAddTodo = () => {
    const newTodo = {
      id: Date.now(),
      title: `New Todo ${todos.length + 1}`,
      description: 'This is a new todo item for testing',
      completed: false,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    setTodos(prev => [newTodo, ...prev]);
  };

  const handleClearCompleted = () => {
    setTodos(prev => prev.filter(todo => !todo.completed));
  };

  const handleMarkAllComplete = () => {
    setTodos(prev => prev.map(todo => ({ ...todo, completed: true })));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 p-6">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">🧪 Todo Components Test</h1>
          <p className="text-gray-600">Testing TodoList, TodoItem, and FilterTabs components with mock data</p>
        </div>

        {/* Control Panel */}
        <div className="bg-white/90 backdrop-blur-sm shadow-xl rounded-3xl p-6 border border-white/30">
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={handleAddTodo}
              className="px-6 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-xl font-semibold hover:from-green-600 hover:to-green-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              ➕ Add Test Todo
            </button>
            
            <button
              onClick={handleMarkAllComplete}
              className="px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl font-semibold hover:from-blue-600 hover:to-blue-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              ✅ Mark All Complete
            </button>
            
            <button
              onClick={handleClearCompleted}
              className="px-6 py-3 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-xl font-semibold hover:from-red-600 hover:to-red-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              🗑️ Clear Completed
            </button>
          </div>
        </div>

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
          onEdit={handleUpdate}
          onDelete={handleDelete}
        />

        {/* Debug Info */}
        <div className="bg-white/90 backdrop-blur-sm shadow-xl rounded-3xl p-6 border border-white/30">
          <h3 className="text-xl font-bold text-gray-800 mb-4">🔍 Debug Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div>
              <strong>Current Filter:</strong> {filter}
            </div>
            <div>
              <strong>Total Todos:</strong> {stats.total}
            </div>
            <div>
              <strong>Loading:</strong> {loading ? 'Yes' : 'No'}
            </div>
            <div>
              <strong>Error:</strong> {error || 'None'}
            </div>
            <div>
              <strong>Active:</strong> {stats.active}
            </div>
            <div>
              <strong>Completed:</strong> {stats.completed}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestTodoList;
