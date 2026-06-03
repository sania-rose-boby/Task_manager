import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getTasks, deleteTask } from "../services/taskService";

function TaskList() {
  const [tasks, setTasks] = useState([]);

  const loadTasks = async () => {
    try {
      const response = await getTasks();
      setTasks(response.data || []);
    } catch (err) {
      setTasks([]);
    }
  };

  useEffect(() => { loadTasks(); }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this task?')) return;
    await deleteTask(id);
    loadTasks();
  };

  return (
    <div className="container">
      <div className="toolbar">
        <div className="title">Your Tasks</div>
        <Link to="/create"><button className="btn">Create Task</button></Link>
      </div>

      {tasks.length === 0 && (
        <div className="center small">No tasks yet. Create one to get started.</div>
      )}

      <div className="task-grid">
        {tasks.map((task) => (
          <div key={task.id} className="task-card">
            <h3>{task.title}</h3>
            <div className="task-meta">Due: {task.due_date || '—'} · Priority: {task.priority || 'Normal'}</div>
            <p style={{marginTop:10}}>{task.description}</p>
            <div style={{marginTop:12, display:'flex', gap:8}}>
              <Link to={`/tasks/${task.id}`}><button className="btn secondary">View</button></Link>
              <Link to={`/edit/${task.id}`}><button className="btn">Edit</button></Link>
              <button className="btn danger" onClick={() => handleDelete(task.id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TaskList;