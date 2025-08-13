const express = require('express');
const router = express.Router();
const { getConnection } = require('../config/database');

// GET /api/todos - ดึงรายการ todos ทั้งหมด
router.get('/', async (req, res) => {
  try {
    const {
      completed,
      limit = 50,
      offset = 0,
      search,
      sort = 'created_at',
      order = 'desc'
    } = req.query;

    // Validate parameters
    const validSortFields = ['created_at', 'title', 'updated_at'];
    const validOrderValues = ['asc', 'desc'];
    
    if (!validSortFields.includes(sort)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid sort field',
        details: { field: 'sort', allowed: validSortFields }
      });
    }

    if (!validOrderValues.includes(order.toLowerCase())) {
      return res.status(400).json({
        success: false,
        error: 'Invalid order value',
        details: { field: 'order', allowed: validOrderValues }
      });
    }

    const parsedLimit = Math.min(parseInt(limit) || 50, 100);
    const parsedOffset = Math.max(parseInt(offset) || 0, 0);

    // Build SQL query
    let sql = 'SELECT * FROM todos';
    let countSql = 'SELECT COUNT(*) as total FROM todos';
    const params = [];
    const whereConditions = [];

    // Add completion filter
    if (completed !== undefined) {
      const isCompleted = completed === 'true' || completed === '1';
      whereConditions.push('completed = ?');
      params.push(isCompleted);
    }

    // Add search filter
    if (search && search.trim()) {
      const searchTerm = `%${search.trim()}%`;
      whereConditions.push('(title LIKE ? OR description LIKE ?)');
      params.push(searchTerm, searchTerm);
    }

    // Add WHERE clause if needed
    if (whereConditions.length > 0) {
      const whereClause = ' WHERE ' + whereConditions.join(' AND ');
      sql += whereClause;
      countSql += whereClause;
    }

    // Add sorting and pagination
    sql += ` ORDER BY ${sort} ${order.toUpperCase()} LIMIT ? OFFSET ?`;
    params.push(parsedLimit, parsedOffset);

    // Get total count
    const countParams = params.slice(0, -2);
    const [countResult] = await getConnection().query(countSql, countParams);
    const total = countResult[0].total;

    // Get todos
    const [todos] = await getConnection().query(sql, params);

    // Calculate pagination info
    const hasMore = total > parsedOffset + todos.length;
    const currentCount = todos.length;

    res.json({
      success: true,
      data: {
        todos,
        total,
        count: currentCount,
        hasMore,
        pagination: {
          limit: parsedLimit,
          offset: parsedOffset,
          page: Math.floor(parsedOffset / parsedLimit) + 1,
          totalPages: Math.ceil(total / parsedLimit)
        }
      },
      message: todos.length > 0 ? 'Todos retrieved successfully' : 'No todos found'
    });

  } catch (error) {
    console.error('❌ Error in GET /api/todos:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to retrieve todos',
      message: 'Database error occurred'
    });
  }
});

// POST /api/todos - สร้าง todo ใหม่
router.post('/', async (req, res) => {
  try {
    const { title, description, completed = false } = req.body;

    // Validation
    if (!title || !title.trim()) {
      return res.status(400).json({
        success: false,
        error: 'Title is required',
        details: { field: 'title', code: 'REQUIRED' }
      });
    }

    if (title.trim().length > 255) {
      return res.status(400).json({
        success: false,
        error: 'Title too long',
        details: { field: 'title', maxLength: 255, currentLength: title.trim().length }
      });
    }

    if (description && description.trim().length > 1000) {
      return res.status(400).json({
        success: false,
        error: 'Description too long',
        details: { field: 'description', maxLength: 1000, currentLength: description.trim().length }
      });
    }

    // Sanitize input
    const sanitizedTitle = title.trim();
    const sanitizedDescription = description ? description.trim() : null;
    const sanitizedCompleted = Boolean(completed);

    // Insert new todo
    const sql = 'INSERT INTO todos (title, description, completed, created_at, updated_at) VALUES (?, ?, ?, NOW(), NOW())';
    const [result] = await getConnection().query(sql, [sanitizedTitle, sanitizedDescription, sanitizedCompleted]);

    // Get the created todo
    const [todos] = await getConnection().query('SELECT * FROM todos WHERE id = ?', [result.insertId]);
    const newTodo = todos[0];

    res.status(201).json({
      success: true,
      data: {
        todo: newTodo
      },
      message: 'Todo created successfully'
    });

  } catch (error) {
    console.error('❌ Error in POST /api/todos:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to create todo',
      message: 'Database error occurred'
    });
  }
});

// PUT /api/todos/:id - อัพเดท todo ที่มีอยู่
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, completed } = req.body;

    // Validate ID
    const todoId = parseInt(id);
    if (isNaN(todoId) || todoId <= 0) {
      return res.status(400).json({
        success: false,
        error: 'Invalid ID',
        details: { field: 'id', value: id, code: 'INVALID_FORMAT' }
      });
    }

    // Check if todo exists
    const [existingTodos] = await getConnection().query('SELECT * FROM todos WHERE id = ?', [todoId]);
    if (existingTodos.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Todo not found',
        details: { id: todoId, code: 'NOT_FOUND' }
      });
    }

    const existingTodo = existingTodos[0];
    const updates = {};

    // Validate and prepare updates
    if (title !== undefined) {
      if (!title || !title.trim()) {
        return res.status(400).json({
          success: false,
          error: 'Title cannot be empty',
          details: { field: 'title', code: 'REQUIRED' }
        });
      }
      if (title.trim().length > 255) {
        return res.status(400).json({
          success: false,
          error: 'Title too long',
          details: { field: 'title', maxLength: 255, currentLength: title.trim().length }
        });
      }
      updates.title = title.trim();
    }

    if (description !== undefined) {
      if (description && description.trim().length > 1000) {
        return res.status(400).json({
          success: false,
          error: 'Description too long',
          details: { field: 'description', maxLength: 1000, currentLength: description.trim().length }
        });
      }
      updates.description = description ? description.trim() : null;
    }

    if (completed !== undefined) {
      updates.completed = Boolean(completed);
    }

    // Check if there are any updates
    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        error: 'No fields to update',
        details: { code: 'NO_UPDATES' }
      });
    }

    // Build UPDATE query
    const updateFields = Object.keys(updates).map(field => `${field} = ?`).join(', ');
    const updateValues = Object.values(updates);
    updateValues.push(todoId); // Add ID for WHERE clause

    const sql = `UPDATE todos SET ${updateFields}, updated_at = NOW() WHERE id = ?`;
    await getConnection().query(sql, updateValues);

    // Get updated todo
    const [updatedTodos] = await getConnection().query('SELECT * FROM todos WHERE id = ?', [todoId]);
    const updatedTodo = updatedTodos[0];

    res.json({
      success: true,
      data: {
        todo: updatedTodo
      },
      message: 'Todo updated successfully'
    });

  } catch (error) {
    console.error('❌ Error in PUT /api/todos/:id:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to update todo',
      message: 'Database error occurred'
    });
  }
});

// DELETE /api/todos/:id - ลบ todo
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    // Validate ID
    const todoId = parseInt(id);
    if (isNaN(todoId) || todoId <= 0) {
      return res.status(400).json({
        success: false,
        error: 'Invalid ID',
        details: { field: 'id', value: id, code: 'INVALID_FORMAT' }
      });
    }

    // Check if todo exists and get details for logging
    const [existingTodos] = await getConnection().query('SELECT * FROM todos WHERE id = ?', [todoId]);
    if (existingTodos.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Todo not found',
        details: { id: todoId, code: 'NOT_FOUND' }
      });
    }

    const todoToDelete = existingTodos[0];

    // Delete todo
    const sql = 'DELETE FROM todos WHERE id = ?';
    const [result] = await getConnection().query(sql, [todoId]);

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        error: 'Todo not found',
        details: { id: todoId, code: 'NOT_FOUND' }
      });
    }

    res.json({
      success: true,
      data: {
        deletedId: todoId,
        deletedTodo: {
          title: todoToDelete.title,
          description: todoToDelete.description,
          completed: todoToDelete.completed
        }
      },
      message: 'Todo deleted successfully'
    });

  } catch (error) {
    console.error('❌ Error in DELETE /api/todos/:id:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to delete todo',
      message: 'Database error occurred'
    });
  }
});

module.exports = router;
