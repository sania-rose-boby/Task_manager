import express from 'express';
import cors from 'cors';
import db from './db.js';
import tasksRouter from './routes/tasks.js';
import authRouter from './routes/auth.js';

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Initialize database
db.initialize();

// Auth routes (no authentication needed)
app.use('/api/auth', authRouter);

// Task routes (requires authentication)
app.use('/api/tasks', tasksRouter);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Task Manager API is running' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal server error', message: err.message });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Not found' });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  console.log(`API Docs: http://localhost:${PORT}/api/tasks`);
});
