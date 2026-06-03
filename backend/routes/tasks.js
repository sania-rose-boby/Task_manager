import express from 'express';
import { v4 as uuidv4 } from 'uuid';
import db from '../db.js';
import { validateTask } from '../middleware/validation.js';
import { verifyToken } from '../middleware/auth.js';

const router = express.Router();

// Protect all task routes
router.use(verifyToken);

// GET all tasks for logged in user
router.get('/', async (req, res) => {
  try {
    const tasks = await db.allAsync('SELECT * FROM tasks WHERE user_id = ? ORDER BY created_at DESC', [req.userId]);
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch tasks', message: err.message });
  }
});

// GET task by ID
router.get('/:id', async (req, res) => {
  try {
    const task = await db.getAsync('SELECT * FROM tasks WHERE id = ? AND user_id = ?', [req.params.id, req.userId]);
    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }
    res.json(task);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch task', message: err.message });
  }
});

// CREATE a new task
router.post('/', validateTask, async (req, res) => {
  try {
    const { title, description, status, due_date, priority } = req.body;
    const id = uuidv4();

    await db.runAsync(
      'INSERT INTO tasks (id, user_id, title, description, status, due_date, priority) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [id, req.userId, title, description, status || 'To Do', due_date || null, priority || 'Medium']
    );

    const newTask = await db.getAsync('SELECT * FROM tasks WHERE id = ?', [id]);
    res.status(201).json(newTask);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create task', message: err.message });
  }
});

// UPDATE a task
router.put('/:id', async (req, res) => {
  try {
    const { title, description, status, due_date, priority } = req.body;

    // Validate required fields
    if (!title || !title.trim()) {
      return res.status(400).json({ error: 'Title is required' });
    }

    const task = await db.getAsync('SELECT * FROM tasks WHERE id = ? AND user_id = ?', [req.params.id, req.userId]);
    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }

    await db.runAsync(
      'UPDATE tasks SET title = ?, description = ?, status = ?, due_date = ?, priority = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
      [
        title || task.title,
        description !== undefined ? description : task.description,
        status || task.status,
        due_date !== undefined ? due_date : task.due_date,
        priority || task.priority,
        req.params.id
      ]
    );

    const updatedTask = await db.getAsync('SELECT * FROM tasks WHERE id = ?', [req.params.id]);
    res.json(updatedTask);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update task', message: err.message });
  }
});

// DELETE a task
router.delete('/:id', async (req, res) => {
  try {
    const task = await db.getAsync('SELECT * FROM tasks WHERE id = ? AND user_id = ?', [req.params.id, req.userId]);
    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }

    await db.runAsync('DELETE FROM tasks WHERE id = ?', [req.params.id]);
    res.json({ message: 'Task deleted successfully', id: req.params.id });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete task', message: err.message });
  }
});

// UPDATE task status only
router.patch('/:id/status', async (req, res) => {
  try {
    const { status } = req.body;
    const validStatuses = ['To Do', 'In Progress', 'Done'];

    if (!status || !validStatuses.includes(status)) {
      return res.status(400).json({ error: 'Invalid status. Must be one of: ' + validStatuses.join(', ') });
    }

    const task = await db.getAsync('SELECT * FROM tasks WHERE id = ? AND user_id = ?', [req.params.id, req.userId]);
    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }

    await db.runAsync('UPDATE tasks SET status = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?', [status, req.params.id]);

    const updatedTask = await db.getAsync('SELECT * FROM tasks WHERE id = ?', [req.params.id]);
    res.json(updatedTask);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update task status', message: err.message });
  }
});

export default router;
