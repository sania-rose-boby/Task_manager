// Validation middleware for tasks
export const validateTask = (req, res, next) => {
  const { title, description, status, due_date, priority } = req.body;

  // Validate required fields
  if (!title || !title.trim()) {
    return res.status(400).json({ error: 'Title is required' });
  }

  if (title.trim().length > 255) {
    return res.status(400).json({ error: 'Title must be less than 255 characters' });
  }

  if (description && description.length > 2000) {
    return res.status(400).json({ error: 'Description must be less than 2000 characters' });
  }

  if (status && !['To Do', 'In Progress', 'Done'].includes(status)) {
    return res.status(400).json({ error: 'Invalid status. Must be one of: To Do, In Progress, Done' });
  }

  if (priority && !['Low', 'Medium', 'High'].includes(priority)) {
    return res.status(400).json({ error: 'Invalid priority. Must be one of: Low, Medium, High' });
  }

  if (due_date && new Date(due_date).toString() === 'Invalid Date') {
    return res.status(400).json({ error: 'Invalid due date format' });
  }

  next();
};
