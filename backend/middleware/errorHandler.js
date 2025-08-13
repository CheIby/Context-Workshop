// Custom Error Classes
class ValidationError extends Error {
  constructor(message, field, code = 'VALIDATION_ERROR') {
    super(message);
    this.name = 'ValidationError';
    this.field = field;
    this.code = code;
    this.statusCode = 400;
  }
}

class NotFoundError extends Error {
  constructor(message, resource, id) {
    super(message);
    this.name = 'NotFoundError';
    this.resource = resource;
    this.id = id;
    this.code = 'NOT_FOUND';
    this.statusCode = 404;
  }
}

class DatabaseError extends Error {
  constructor(message, originalError) {
    super(message);
    this.name = 'DatabaseError';
    this.originalError = originalError;
    this.code = 'DATABASE_ERROR';
    this.statusCode = 500;
  }
}

class AuthenticationError extends Error {
  constructor(message) {
    super(message);
    this.name = 'AuthenticationError';
    this.code = 'AUTHENTICATION_ERROR';
    this.statusCode = 401;
  }
}

// Global Error Handler Middleware
const errorHandler = (err, req, res, next) => {
  // Generate unique request ID for tracking
  const requestId = req.headers['x-request-id'] || `req_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  
  // Default error values
  let statusCode = err.statusCode || 500;
  let errorMessage = err.message || 'Internal Server Error';
  let errorCode = err.code || 'INTERNAL_ERROR';
  let details = {};

  // Handle specific error types
  if (err instanceof ValidationError) {
    statusCode = 400;
    errorMessage = err.message;
    errorCode = err.code;
    details = {
      field: err.field,
      code: err.code
    };
  } else if (err instanceof NotFoundError) {
    statusCode = 404;
    errorMessage = err.message;
    errorCode = err.code;
    details = {
      resource: err.resource,
      id: err.id,
      code: err.code
    };
  } else if (err instanceof DatabaseError) {
    statusCode = 500;
    errorMessage = 'Database operation failed';
    errorCode = err.code;
    details = {
      code: err.code,
      originalError: process.env.NODE_ENV === 'development' ? err.originalError?.message : undefined
    };
  } else if (err instanceof AuthenticationError) {
    statusCode = 401;
    errorMessage = err.message;
    errorCode = err.code;
  } else if (err.name === 'ValidationError') {
    // Mongoose validation errors (if using MongoDB)
    statusCode = 400;
    errorMessage = 'Validation failed';
    errorCode = 'VALIDATION_ERROR';
    details = {
      fields: Object.keys(err.errors || {}),
      code: 'VALIDATION_ERROR'
    };
  } else if (err.code === 'ER_DUP_ENTRY') {
    // MySQL duplicate entry error
    statusCode = 409;
    errorMessage = 'Resource already exists';
    errorCode = 'DUPLICATE_ENTRY';
    details = {
      code: 'DUPLICATE_ENTRY',
      field: err.sqlMessage?.includes('title') ? 'title' : 'unknown'
    };
  } else if (err.code === 'ER_NO_REFERENCED_ROW_2') {
    // MySQL foreign key constraint error
    statusCode = 400;
    errorMessage = 'Referenced resource not found';
    errorCode = 'FOREIGN_KEY_CONSTRAINT';
    details = {
      code: 'FOREIGN_KEY_CONSTRAINT'
    };
  }

  // Log error details
  const logLevel = statusCode >= 500 ? 'error' : 'warn';
  console[logLevel](`❌ ${logLevel.toUpperCase()}: ${errorMessage}`, {
    requestId,
    method: req.method,
    url: req.originalUrl,
    statusCode,
    errorCode,
    userAgent: req.get('User-Agent'),
    ip: req.ip,
    timestamp: new Date().toISOString(),
    stack: process.env.NODE_ENV === 'development' ? err.stack : undefined
  });

  // Prepare error response
  const errorResponse = {
    success: false,
    error: errorMessage,
    details: {
      code: errorCode,
      requestId,
      timestamp: new Date().toISOString(),
      ...details
    }
  };

  // Add stack trace in development mode
  if (process.env.NODE_ENV === 'development') {
    errorResponse.details.stack = err.stack;
  }

  // Send error response
  res.status(statusCode).json(errorResponse);
};

// Async Error Wrapper
const asyncHandler = (fn) => {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};

// Not Found Handler
const notFoundHandler = (req, res) => {
  const error = new NotFoundError(
    `Cannot ${req.method} ${req.originalUrl}`,
    'route',
    req.originalUrl
  );
  res.status(404).json({
    success: false,
    error: error.message,
    details: {
      code: error.code,
      method: req.method,
      url: req.originalUrl,
      timestamp: new Date().toISOString()
    }
  });
};

module.exports = {
  ValidationError,
  NotFoundError,
  DatabaseError,
  AuthenticationError,
  errorHandler,
  asyncHandler,
  notFoundHandler
};
