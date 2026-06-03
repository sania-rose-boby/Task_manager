import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { getTask, deleteTask } from "../services/taskService";

function TaskDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTask = async () => {
      try {
        const response = await getTask(id);
        setTask(response.data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching task:", error);
        setLoading(false);
      }
    };
    fetchTask();
  }, [id]);

  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      await deleteTask(id);
      navigate("/");
    }
  };

  if (loading) return <div className="container"><div className="loading">Loading task...</div></div>;
  if (!task) return <div className="container glass"><div className="small muted">Task not found</div></div>;

  return (
    <div className="container glass">
      <div className="page-header">
        <h1 className="page-heading">{task.title}</h1>
        <div className="small muted">View and manage your task</div>
      </div>

      <div className="detail-card">
        <div className="detail-section">
          <div className="detail-label">Description</div>
          <p className="detail-text">{task.description || "No description provided"}</p>
        </div>

        <div className="detail-grid">
          <div className="detail-section">
            <div className="detail-label">Status</div>
            <span className={`badge badge-${task.status.toLowerCase().replace(/ /g, '-')}`}>{task.status}</span>
          </div>
          <div className="detail-section">
            <div className="detail-label">Priority</div>
            <span className={`badge badge-${task.priority.toLowerCase()}`}>{task.priority}</span>
          </div>
          {task.due_date && (
            <div className="detail-section">
              <div className="detail-label">Due Date</div>
              <span className="detail-text">{new Date(task.due_date).toLocaleDateString()}</span>
            </div>
          )}
        </div>
      </div>

      <div style={{marginTop:18, display:'flex', gap:10, flexWrap:'wrap'}}>
        <Link to={`/edit/${task.id}`}><button className="btn">✏️ Edit Task</button></Link>
        <button className="btn danger" onClick={handleDelete}>🗑️ Delete Task</button>
        <Link to="/"><button className="btn secondary">← Back to Tasks</button></Link>
      </div>
    </div>
  );
}

export default TaskDetails