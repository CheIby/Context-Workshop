-- Todo List Application Database Schema
-- Database: todoapp

USE todoapp;

-- Create todos table
CREATE TABLE IF NOT EXISTS todos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    completed BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    -- Add indexes for better performance
    INDEX idx_completed (completed),
    INDEX idx_created_at (created_at),
    INDEX idx_title (title)
);

-- Insert sample data
INSERT INTO todos (title, description, completed) VALUES
    ('Learn React', 'Complete React tutorial and build a simple app', FALSE),
    ('Build Todo App', 'Create a full-stack todo application', FALSE),
    ('Deploy to Production', 'Deploy the application to a cloud platform', FALSE),
    ('Write Documentation', 'Document the API and user guide', FALSE),
    ('Add Unit Tests', 'Implement comprehensive testing suite', FALSE);

-- Create a view for todo statistics
CREATE OR REPLACE VIEW todo_stats AS
SELECT 
    COUNT(*) as total_todos,
    COUNT(CASE WHEN completed = TRUE THEN 1 END) as completed_todos,
    COUNT(CASE WHEN completed = FALSE THEN 1 END) as active_todos,
    ROUND((COUNT(CASE WHEN completed = TRUE THEN 1 END) / COUNT(*)) * 100, 2) as completion_percentage
FROM todos;
