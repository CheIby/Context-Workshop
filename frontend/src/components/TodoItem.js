import React, { useState } from 'react';
import { CheckCircle, Clock, Edit, Trash2, Save, X } from 'lucide-react';

const TodoItem = ({ 
  todo, 
  onToggleComplete, 
  onUpdate, 
  onDelete 
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(todo.title);
  const [editDescription, setEditDescription] = useState(todo.description || '');
  const [isLoading, setIsLoading] = useState(false);

  const handleToggle = async () => {
    if (onToggleComplete) {
      setIsLoading(true);
      try {
        await onToggleComplete(todo.id);
      } finally {
        setIsLoading(false);
      }
    }
  };

  const handleEdit = () => {
    setIsEditing(true);
    setEditTitle(todo.title);
    setEditDescription(todo.description || '');
  };

  const handleSave = async () => {
    if (!editTitle.trim()) {
      alert('Title is required');
      return;
    }

    setIsLoading(true);
    try {
      await onUpdate(todo.id, {
        title: editTitle.trim(),
        description: editDescription.trim()
      });
      setIsEditing(false);
    } catch (error) {
      console.error('Failed to update todo:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditTitle(todo.title);
    setEditDescription(todo.description || '');
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this todo?')) {
      setIsLoading(true);
      try {
        await onDelete(todo.id);
      } finally {
        setIsLoading(false);
      }
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && e.ctrlKey) {
      handleSave();
    } else if (e.key === 'Escape') {
      handleCancel();
    }
  };

  if (isEditing) {
    return (
      <div className="group relative overflow-hidden bg-white rounded-2xl shadow-lg border-2 border-blue-300">
        {/* Edit mode indicator */}
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-500"></div>
        
        <div className="p-4 sm:p-6">
          <div className="space-y-3 sm:space-y-4">
            {/* Title input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Title *
              </label>
              <input
                type="text"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                onKeyDown={handleKeyPress}
                className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-sm sm:text-base"
                placeholder="Enter todo title..."
                maxLength={255}
                autoFocus
              />
              <div className="text-right text-xs text-gray-500 mt-1">
                {editTitle.length}/255
              </div>
            </div>

            {/* Description input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description
              </label>
              <textarea
                value={editDescription}
                onChange={(e) => setEditDescription(e.target.value)}
                onKeyDown={handleKeyPress}
                rows={3}
                className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 resize-none text-sm sm:text-base"
                placeholder="Enter description (optional)..."
                maxLength={1000}
              />
              <div className="text-right text-xs text-gray-500 mt-1">
                {editDescription.length}/1000
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-end space-y-2 sm:space-y-0 sm:space-x-3 pt-2">
              <button
                onClick={handleCancel}
                disabled={isLoading}
                className="w-full sm:w-auto px-4 py-2 text-gray-600 bg-gray-100 rounded-xl hover:bg-gray-200 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
              >
                <X className="w-4 h-4" />
                <span>Cancel</span>
              </button>
              
              <button
                onClick={handleSave}
                disabled={isLoading || !editTitle.trim()}
                className="w-full sm:w-auto px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl hover:from-blue-600 hover:to-purple-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2 shadow-lg"
              >
                {isLoading ? (
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <Save className="w-4 h-4" />
                )}
                <span>Save</span>
              </button>
            </div>

            {/* Keyboard shortcuts hint */}
            <div className="text-xs text-gray-500 text-center pt-2 border-t border-gray-100">
              <span>Ctrl+Enter to save • Esc to cancel</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`group relative overflow-hidden bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border-2 ${
      todo.completed 
        ? 'border-green-200 bg-gradient-to-r from-green-50 to-green-100' 
        : 'border-gray-200 hover:border-blue-300'
    }`}>
      {/* Status indicator */}
      <div className={`absolute left-0 top-0 bottom-0 w-1 ${
        todo.completed ? 'bg-green-500' : 'bg-orange-500'
      }`}></div>
      
      <div className="p-6">
        <div className="flex items-start justify-between">
          <div className="flex-1 min-w-0">
            {/* Title and status */}
            <div className="flex items-center space-x-3 mb-3">
              <h3 className={`text-xl font-bold truncate ${
                todo.completed 
                  ? 'line-through text-green-700' 
                  : 'text-gray-800'
              }`}>
                {todo.title}
              </h3>
              
              <span className={`px-3 py-1 rounded-full text-xs font-bold flex-shrink-0 ${
                todo.completed 
                  ? 'bg-green-100 text-green-700' 
                  : 'bg-orange-100 text-orange-700'
              }`}>
                {todo.completed ? 'Completed' : 'Active'}
              </span>
            </div>
            
            {/* Description */}
            {todo.description && (
              <p className={`text-gray-600 mb-4 leading-relaxed ${
                todo.completed ? 'line-through opacity-75' : ''
              }`}>
                {todo.description}
              </p>
            )}
            
            {/* Metadata */}
            <div className="flex items-center space-x-4 text-sm text-gray-500">
              <span className="flex items-center space-x-1">
                <span>ID:</span>
                <span className="font-mono">{todo.id}</span>
              </span>
              <span className="flex items-center space-x-1">
                <span>Created:</span>
                <span>{new Date(todo.created_at).toLocaleDateString()}</span>
              </span>
              {todo.updated_at !== todo.created_at && (
                <span className="flex items-center space-x-1">
                  <span>Updated:</span>
                  <span>{new Date(todo.updated_at).toLocaleDateString()}</span>
                </span>
              )}
            </div>
          </div>
          
          {/* Action buttons */}
          <div className="flex items-center space-x-2 ml-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <button
              onClick={handleToggle}
              disabled={isLoading}
              className={`p-3 rounded-xl transition-all duration-200 ${
                todo.completed 
                  ? 'bg-green-100 text-green-600 hover:bg-green-200' 
                  : 'bg-orange-100 text-orange-600 hover:bg-orange-200'
              } disabled:opacity-50 disabled:cursor-not-allowed`}
              title={todo.completed ? 'Mark as active' : 'Mark as completed'}
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin"></div>
              ) : todo.completed ? (
                <CheckCircle className="w-5 h-5" />
              ) : (
                <Clock className="w-5 h-5" />
              )}
            </button>
            
            <button
              onClick={handleEdit}
              disabled={isLoading}
              className="p-3 bg-blue-100 text-blue-600 rounded-xl hover:bg-blue-200 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              title="Edit todo"
            >
              <Edit className="w-5 h-5" />
            </button>
            
            <button
              onClick={handleDelete}
              disabled={isLoading}
              className="p-3 bg-red-100 text-red-600 rounded-xl hover:bg-red-200 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              title="Delete todo"
            >
              <Trash2 className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TodoItem;
