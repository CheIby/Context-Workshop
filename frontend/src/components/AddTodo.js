import React, { useState } from 'react';
import { Plus, X, AlertCircle, Send, Sparkles } from 'lucide-react';

const AddTodo = ({ onAddTodo, loading = false }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [errors, setErrors] = useState({});
  const [isExpanded, setIsExpanded] = useState(false);

  const validateForm = () => {
    const newErrors = {};
    
    if (!title.trim()) {
      newErrors.title = 'Title is required';
    } else if (title.trim().length > 255) {
      newErrors.title = 'Title must be less than 255 characters';
    }
    
    if (description.trim().length > 1000) {
      newErrors.description = 'Description must be less than 1000 characters';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    try {
      await onAddTodo({
        title: title.trim(),
        description: description.trim() || undefined
      });
      
      // Reset form
      setTitle('');
      setDescription('');
      setErrors({});
      setIsExpanded(false);
    } catch (error) {
      // Error is handled by parent component
      console.error('Failed to add todo:', error);
    }
  };

  const handleCancel = () => {
    setTitle('');
    setDescription('');
    setErrors({});
    setIsExpanded(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && e.ctrlKey) {
      handleSubmit(e);
    } else if (e.key === 'Escape') {
      handleCancel();
    }
  };

  const isFormValid = title.trim() && !loading;

  return (
    <div className="relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 opacity-30"></div>
      
      <div className="relative bg-white/90 backdrop-blur-sm shadow-xl rounded-3xl p-4 sm:p-6 md:p-8 border border-white/30">
        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
          {/* Title Input Section */}
          <div className="space-y-3 sm:space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center space-y-3 sm:space-y-0 sm:space-x-4">
              <div className="flex-1">
                <input
                  type="text"
                  placeholder="What needs to be done?"
                  value={title}
                  onChange={(e) => {
                    setTitle(e.target.value);
                    if (errors.title) setErrors(prev => ({ ...prev, title: null }));
                  }}
                  onKeyDown={handleKeyDown}
                  className={`input w-full text-lg sm:text-xl md:text-2xl font-semibold text-gray-800 border-2 transition-all duration-300 ${
                    errors.title 
                      ? 'border-red-500 focus:border-red-500 focus:ring-red-200' 
                      : 'border-gray-200 focus:border-blue-500 focus:ring-blue-200'
                  } ${!isExpanded ? 'rounded-2xl' : 'rounded-t-2xl'}`}
                  disabled={loading}
                  autoFocus={isExpanded}
                />
              </div>
              
              {!isExpanded ? (
                <button
                  type="button"
                  onClick={() => setIsExpanded(true)}
                  className="w-full sm:w-auto p-3 sm:p-4 bg-gradient-to-br from-blue-500 via-purple-600 to-pink-600 text-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                  disabled={loading}
                >
                  <Plus className="w-5 h-5 sm:w-6 sm:h-6" />
                  <span className="sm:hidden">Add Todo</span>
                </button>
              ) : (
                <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-3">
                  <button
                    type="submit"
                    disabled={!isFormValid}
                    className={`w-full sm:w-auto px-4 sm:px-6 py-3 sm:py-4 bg-gradient-to-r from-green-500 to-blue-600 text-white rounded-2xl font-bold shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 ${
                      !isFormValid ? 'opacity-50 cursor-not-allowed' : ''
                    } flex items-center justify-center space-x-2`}
                  >
                    {loading ? (
                      <div className="flex items-center space-x-2 sm:space-x-3">
                        <div className="w-4 h-4 sm:w-5 sm:h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>Adding...</span>
                      </div>
                    ) : (
                      <div className="flex items-center space-x-2 sm:space-x-3">
                        <Send className="w-4 h-4 sm:w-5 sm:h-5" />
                        <span>Add Todo</span>
                      </div>
                    )}
                  </button>
                  
                  <button
                    type="button"
                    onClick={handleCancel}
                    className="w-full sm:w-auto px-4 sm:px-6 py-3 sm:py-4 bg-gradient-to-r from-gray-500 to-gray-600 text-white rounded-2xl font-bold shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 flex items-center justify-center space-x-2"
                    disabled={loading}
                  >
                    <X className="w-4 h-4 sm:w-5 sm:h-5" />
                    <span className="sm:hidden">Cancel</span>
                  </button>
                </div>
              )}
            </div>
            
            {/* Title Error */}
            {errors.title && (
              <div className="flex items-center space-x-3 text-red-600 text-sm bg-red-50 p-3 rounded-xl border border-red-200">
                <AlertCircle className="w-5 h-5 flex-shrink-0" />
                <span className="font-medium">{errors.title}</span>
              </div>
            )}
          </div>

          {/* Description Input Section (Expanded) */}
          {isExpanded && (
            <div className="space-y-4 animate-in slide-in-from-top-2 duration-300">
              <div className="space-y-3">
                <div className="relative">
                  <textarea
                    placeholder="Add description (optional)"
                    value={description}
                    onChange={(e) => {
                      setDescription(e.target.value);
                      if (errors.description) setErrors(prev => ({ ...prev, description: null }));
                    }}
                    onKeyDown={handleKeyDown}
                    rows={4}
                    className={`input w-full resize-none text-lg border-2 transition-all duration-300 rounded-b-2xl ${
                      errors.description 
                        ? 'border-red-500 focus:border-red-500 focus:ring-red-200' 
                        : 'border-gray-200 focus:border-blue-500 focus:ring-blue-200'
                    }`}
                    disabled={loading}
                  />
                  
                  {/* Character count indicator */}
                  <div className="absolute bottom-3 right-3">
                    <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                      description.length > 900 
                        ? 'bg-orange-100 text-orange-700' 
                        : 'bg-gray-100 text-gray-600'
                    }`}>
                      {description.length}/1000
                    </div>
                  </div>
                </div>
                
                {/* Description Error */}
                {errors.description && (
                  <div className="flex items-center space-x-3 text-red-600 text-sm bg-red-50 p-3 rounded-xl border border-red-200">
                    <AlertCircle className="w-5 h-5 flex-shrink-0" />
                    <span className="font-medium">{errors.description}</span>
                  </div>
                )}
              </div>

              {/* Help Text */}
              <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-2xl border border-blue-200">
                <div className="flex items-center space-x-3 text-blue-700">
                  <Sparkles className="w-5 h-5 text-blue-600" />
                  <div className="text-sm">
                    <p className="font-semibold mb-1">Pro Tips:</p>
                    <ul className="space-y-1 text-blue-600">
                      <li>• Press <kbd className="px-2 py-1 bg-blue-200 rounded text-xs font-mono">Ctrl + Enter</kbd> to submit quickly</li>
                      <li>• Press <kbd className="px-2 py-1 bg-blue-200 rounded text-xs font-mono">Escape</kbd> to cancel</li>
                      <li>• Add description for better organization</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Quick Add Hint */}
          {!isExpanded && title.trim() && (
            <div className="text-center">
              <div className="inline-flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-green-50 to-blue-50 rounded-full border border-green-200">
                <span className="text-sm text-green-700 font-medium">
                  Press Enter to add quickly, or click + to add description
                </span>
              </div>
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

export default AddTodo;
