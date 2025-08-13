import React from 'react';
import { List, AlertCircle, Loader2, Inbox } from 'lucide-react';
import TodoItem from './TodoItem';

const TodoList = ({ 
  todos = [], 
  loading = false, 
  error = null,
  onToggleComplete,
  onDelete,
  onEdit,
  filter = 'all'
}) => {
  // Filter todos based on current filter
  const getFilteredTodos = () => {
    switch (filter) {
      case 'completed':
        return todos.filter(todo => todo.completed);
      case 'active':
        return todos.filter(todo => !todo.completed);
      default:
        return todos;
    }
  };

  const filteredTodos = getFilteredTodos();

  // Loading skeleton component
  const LoadingSkeleton = () => (
    <div className="space-y-4">
      {[...Array(3)].map((_, index) => (
        <div key={index} className="animate-pulse">
          <div className="bg-gray-200 rounded-2xl h-24"></div>
        </div>
      ))}
    </div>
  );

  // Error state component
  const ErrorState = ({ message }) => (
    <div className="text-center py-16">
      <div className="w-24 h-24 mx-auto mb-6 bg-red-100 rounded-full flex items-center justify-center">
        <AlertCircle className="w-12 h-12 text-red-600" />
      </div>
      <h3 className="text-2xl font-bold text-gray-800 mb-3">Oops! Something went wrong</h3>
      <p className="text-gray-600 mb-6 max-w-md mx-auto">{message}</p>
      <button 
        onClick={() => window.location.reload()}
        className="px-6 py-3 bg-gradient-to-r from-red-500 to-pink-600 text-white rounded-xl font-semibold hover:from-red-600 hover:to-pink-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
      >
        Try Again
      </button>
    </div>
  );

  // Empty state component
  const EmptyState = () => {
    const getEmptyMessage = () => {
      switch (filter) {
        case 'completed':
          return {
            title: 'No completed tasks yet',
            subtitle: 'Complete some todos to see them here',
            icon: Inbox,
            color: 'green'
          };
        case 'active':
          return {
            title: 'No active tasks',
            subtitle: 'All your todos are completed! Great job!',
            icon: Inbox,
            color: 'green'
          };
        default:
          return {
            title: 'No todos yet',
            subtitle: 'Start by adding your first todo item',
            icon: Inbox,
            color: 'blue'
          };
      }
    };

    const emptyInfo = getEmptyMessage();
    const EmptyIcon = emptyInfo.icon;

    return (
      <div className="text-center py-16">
        <div className={`w-32 h-32 mx-auto mb-6 bg-gradient-to-br from-${emptyInfo.color}-100 to-${emptyInfo.color}-200 rounded-full flex items-center justify-center shadow-2xl border-4 border-white`}>
          <EmptyIcon className={`w-16 h-16 text-${emptyInfo.color}-600`} />
        </div>
        <h3 className="text-3xl font-bold text-gray-800 mb-4">{emptyInfo.title}</h3>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
          {emptyInfo.subtitle}
        </p>
        
        {filter === 'all' && (
          <div className="inline-flex items-center space-x-3 px-8 py-4 bg-gradient-to-r from-blue-500 via-purple-600 to-pink-600 text-white rounded-2xl font-bold shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:-translate-y-1 hover:scale-105">
            <span>🚀</span>
            <span>Add Your First Todo</span>
          </div>
        )}
      </div>
    );
  };

  // Pass the correct props to TodoItem component
  const renderTodoItem = (todo) => (
    <TodoItem
      key={todo.id}
      todo={todo}
      onToggleComplete={onToggleComplete}
      onUpdate={onEdit}
      onDelete={onDelete}
    />
  );

  // Main render
  if (loading) {
    return (
      <div className="bg-white/90 backdrop-blur-sm shadow-xl rounded-3xl p-8 border border-white/30">
        <div className="flex items-center space-x-3 mb-6">
          <Loader2 className="w-6 h-6 text-blue-600 animate-spin" />
          <h3 className="text-2xl font-bold text-gray-800">Loading todos...</h3>
        </div>
        <LoadingSkeleton />
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white/90 backdrop-blur-sm shadow-xl rounded-3xl p-8 border border-white/30">
        <ErrorState message={error} />
      </div>
    );
  }

  if (filteredTodos.length === 0) {
    return (
      <div className="bg-white/90 backdrop-blur-sm shadow-xl rounded-3xl p-8 border border-white/30">
        <EmptyState />
      </div>
    );
  }

  return (
    <div className="bg-white/90 backdrop-blur-sm shadow-xl rounded-3xl p-4 sm:p-6 md:p-8 border border-white/30">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 sm:mb-6 space-y-3 sm:space-y-0">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl">
            <List className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
          </div>
          <div>
            <h3 className="text-xl sm:text-2xl font-bold text-gray-800">Todo List</h3>
            <p className="text-sm sm:text-base text-gray-600">
              {filter === 'all' ? 'All todos' : 
               filter === 'completed' ? 'Completed todos' : 'Active todos'} 
              ({filteredTodos.length})
            </p>
          </div>
        </div>
        
        {/* Filter indicator */}
        <div className="px-3 sm:px-4 py-2 bg-gradient-to-r from-gray-100 to-gray-200 rounded-xl border border-gray-300 self-start sm:self-auto">
          <span className="text-xs sm:text-sm font-semibold text-gray-700 capitalize">
            {filter} filter
          </span>
        </div>
      </div>
      
      {/* Todos list */}
      <div className="space-y-3 sm:space-y-4">
        {filteredTodos.map(renderTodoItem)}
      </div>
      
      {/* Footer */}
      <div className="mt-6 sm:mt-8 pt-4 sm:pt-6 border-t border-gray-200">
        <div className="text-center text-sm text-gray-500">
          <p>Showing {filteredTodos.length} of {todos.length} todos</p>
          {filter !== 'all' && (
            <p className="mt-1">
              <button 
                onClick={() => window.location.reload()}
                className="text-blue-600 hover:text-blue-700 underline"
              >
                View all todos
              </button>
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default TodoList;
