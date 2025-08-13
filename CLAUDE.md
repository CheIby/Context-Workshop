# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a full-stack Todo List web application built as an AI-assisted development workshop. The application follows a three-tier architecture with a React frontend, Express.js backend, and MySQL database running in Docker.

## Architecture

```
┌─────────────┐    HTTP/REST    ┌─────────────┐    MySQL    ┌─────────────┐
│   React     │ ──────────────→ │  Express.js │ ───────────→│   MySQL     │
│  Frontend   │ ←────────────── │   Backend   │ ←─────────── │  (Docker)   │
└─────────────┘                 └─────────────┘             └─────────────┘
```

## Development Commands

### Database (MySQL in Docker)
- Start MySQL container: `cd database && docker-compose up -d`
- Stop MySQL container: `cd database && docker-compose down`
- View logs: `docker-compose logs mysql`
- Connect to MySQL: `docker exec -it todoapp-mysql mysql -u todoapp_user -p todoapp`

### Backend (Express.js API)
- Development server: `cd backend && npm run dev` (uses nodemon)
- Production server: `cd backend && npm start`
- Test API endpoints: `cd backend && npm run test`

### Frontend (React)
- Development server: `cd frontend && npm start` (runs on http://localhost:3000)
- Build for production: `cd frontend && npm run build`
- Run tests: `cd frontend && npm test`

## Core Architecture Patterns

### Database Layer
- **Connection Pool**: Uses mysql2 with connection pooling (limit: 10 connections)
- **Schema**: Single `todos` table with id, title, description, completed, created_at, updated_at
- **Initialization**: Automatic schema creation via init.sql mounted in Docker

### Backend API Layer
- **RESTful Design**: Standard CRUD operations at `/api/todos`
  - GET `/api/todos` - List todos with filtering and pagination
  - POST `/api/todos` - Create new todo
  - PUT `/api/todos/:id` - Update existing todo
  - DELETE `/api/todos/:id` - Delete todo
- **Response Format**: Standardized JSON response with `success`, `data`, `message` fields
- **Error Handling**: Centralized error middleware with appropriate HTTP status codes
- **CORS**: Configured for frontend development (localhost:3000)

### Frontend Architecture  
- **State Management**: Custom `useTodos` hook with optimistic updates
- **API Layer**: Dedicated `todoService.js` with axios for HTTP requests
- **Component Structure**: Modular components (Header, TodoList, TodoItem, AddTodo, FilterTabs)
- **Styling**: Tailwind CSS with responsive design

## Environment Configuration

### Backend (.env)
```
PORT=5001
DB_HOST=localhost
DB_PORT=3306  
DB_NAME=todoapp
DB_USER=todoapp_user
DB_PASSWORD=todoapp_pass
```

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:5001
REACT_APP_API_BASE_PATH=/api
REACT_APP_TITLE=Todo List App
```

## Development Workflow

1. **Start Database**: Run MySQL container first
2. **Start Backend**: API server depends on database connection
3. **Start Frontend**: React dev server connects to backend API
4. **API Testing**: Use built-in test scripts or Postman for endpoint validation

## Key Implementation Details

### Database Connection Management
- Connection pool automatically handles reconnections
- Health check endpoint at `/api/health` verifies database connectivity
- Graceful shutdown handling for SIGTERM/SIGINT

### API Error Handling
- Custom error classes: ValidationError, NotFoundError, DatabaseError  
- Consistent error response format across all endpoints
- Request/response logging with timing information

### Frontend State Management
- `useTodos` hook provides centralized todo operations
- Optimistic updates with rollback on API failures
- Loading states and error handling throughout UI
- Real-time filtering and statistics calculation

### Development Progress Tracking
The `Plan.md` file contains a detailed numbered development plan (DATABASE 001-003, BACKEND 001-009, FRONTEND 001-020, etc.) with checkboxes indicating completion status. This serves as both documentation and progress tracking for the workshop format.

## Testing Strategy

- **Backend**: Manual API testing with curl/Postman via `npm run test`
- **Frontend**: React Testing Library setup (standard CRA configuration)
- **Integration**: Full-stack workflow testing from UI to database
- **Database**: Connection testing and CRUD operation validation