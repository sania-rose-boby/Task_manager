# Task Manager Application

A full-stack task management application with React frontend and Express.js backend.

## Project Structure

```
task_manager/
├── backend/          # Express.js API server
│   ├── server.js     # Main server file
│   ├── db.js         # SQLite database setup
│   ├── routes/
│   │   └── tasks.js  # Task API endpoints
│   ├── middleware/
│   │   └── validation.js  # Form validation
│   ├── package.json
│   └── tasks.db      # SQLite database file
│
└── frontend/         # React + Vite application
    ├── src/
    │   ├── App.jsx       # Main app with routing
    │   ├── App.css       # Application styles
    │   ├── main.jsx      # React entry point
    │   ├── index.css     # Base styles
    │   ├── pages/        # Page components
    │   │   ├── TaskList.jsx       # View all tasks
    │   │   ├── CreateTask.jsx     # Create new task
    │   │   ├── EditTask.jsx       # Edit existing task
    │   │   └── TaskDetails.jsx    # Task detail view
    │   ├── services/
    │   │   └── taskService.js    # API calls
    │   └── components/   # Reusable components
    └── package.json
```

## Features

✅ **Create Tasks** - Add new tasks with title, description, status, priority, and due date
✅ **View Tasks** - See all tasks in a beautiful card layout
✅ **Edit Tasks** - Update task details
✅ **Delete Tasks** - Remove tasks
✅ **Task Status** - Change task status (To Do, In Progress, Done)
✅ **Form Validation** - Client and server-side validation
✅ **Beautiful UI** - Modern gradient design with responsive layout

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Backend Setup**
```bash
cd backend
npm install
npm run dev
# Server runs on http://localhost:5000
```

2. **Frontend Setup** (in a new terminal)
```bash
cd frontend
npm install
npm run dev
# App runs on http://localhost:5173 or http://localhost:5174
```

## API Endpoints

### Tasks
- `GET /api/tasks` - Get all tasks
- `GET /api/tasks/:id` - Get task by ID
- `POST /api/tasks` - Create new task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task
- `PATCH /api/tasks/:id/status` - Update task status

### Health Check
- `GET /api/health` - Server status

## Task Schema

```javascript
{
  id: string (UUID),
  title: string (required),
  description: string,
  status: string ('To Do', 'In Progress', 'Done'),
  due_date: string (ISO date),
  priority: string ('Low', 'Medium', 'High'),
  created_at: datetime,
  updated_at: datetime
}
```

## Form Validation Rules

### Title
- Required
- Maximum 255 characters

### Description
- Optional
- Maximum 2000 characters

### Status
- Valid values: 'To Do', 'In Progress', 'Done'

### Priority
- Valid values: 'Low', 'Medium', 'High'

### Due Date
- Optional
- Must be valid date format

## Technologies Used

**Frontend:**
- React 19
- Vite (build tool)
- React Router (navigation)
- Axios (HTTP client)

**Backend:**
- Express.js (web framework)
- SQLite3 (database)
- UUID (unique IDs)
- CORS (cross-origin support)

## Database

SQLite database file: `backend/tasks.db`

The database is automatically initialized on server startup with the tasks table.

## Styling

- Modern gradient background (purple to darker purple)
- Responsive card-based layout
- Color-coded buttons (blue for primary, orange for edit, red for delete)
- Smooth transitions and hover effects
- Mobile-friendly design

## Usage

1. Go to http://localhost:5175 (or the port shown in terminal)
2. Click "Create New Task" button
3. Fill in the task details
4. Click "Create Task" to save
5. View, edit, or delete tasks from the list
6. Click on a task card to see full details

## Development

### Add a new field to tasks
1. Update the database schema in `backend/db.js`
2. Add validation in `backend/middleware/validation.js`
3. Update routes in `backend/routes/tasks.js`
4. Update frontend services and components

### Customize styling
- Edit `frontend/src/App.css` for global styles
- CSS classes:
  - `.app-container` - Main container
  - `.container` - Content wrapper
  - `.task-card` - Individual task card
  - `.form-group` - Form field wrapper
  - `.btn-*` - Button variations

## Troubleshooting

**Port already in use?**
- The app automatically tries the next available port if 5173/5174 is in use

**API connection errors?**
- Ensure backend is running on port 5000
- Check CORS is enabled in `server.js`
- Verify `taskService.js` has correct API URL

**Database issues?**
- Delete `backend/tasks.db` to reset database
- Server will recreate it on next start

## License

MIT
