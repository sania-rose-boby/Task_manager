import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getTask, updateTask } from "../services/taskService";

function EditTask() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    status: "To Do",
    due_date: "",
    priority: "Medium",
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTask = async () => {
      try {
        const response = await getTask(id);
        setFormData(response.data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching task:", error);
        setLoading(false);
      }
    };
    fetchTask();
  }, [id]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      alert("Title is required");
      return;
    }

    await updateTask(id, formData);
    navigate("/");
  };

  if (loading) return <div className="container"><div className="loading">Loading task...</div></div>;

  return (
    <div className="container glass">
      <div className="page-header">
        <h1 className="page-heading"><span className="heading-icon">✏️</span>Edit Task</h1>
        <div className="small muted">Update task details, status, or priority.</div>
      </div>

      <form onSubmit={handleSubmit} className="form-card">
        <div className="form-group form-field">
          <label htmlFor="title">Title <span style={{color:'#e53e3e'}}> *</span></label>
          <input className="input" type="text" id="title" name="title" value={formData.title} onChange={handleChange} required />
        </div>

        <div className="form-field">
          <label htmlFor="description">Description</label>
          <textarea className="input" id="description" name="description" value={formData.description} onChange={handleChange} rows="4" />
        </div>

        <div className="form-row">
          <div className="form-field">
            <label htmlFor="status">Status</label>
            <select className="input" id="status" name="status" value={formData.status} onChange={handleChange}>
              <option>To Do</option>
              <option>In Progress</option>
              <option>Done</option>
            </select>
          </div>

          <div className="form-field">
            <label htmlFor="priority">Priority</label>
            <select className="input" id="priority" name="priority" value={formData.priority} onChange={handleChange}>
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>
          </div>

          <div className="form-field">
            <label htmlFor="due_date">Due Date</label>
            <input className="input" type="date" id="due_date" name="due_date" value={formData.due_date} onChange={handleChange} />
          </div>
        </div>

        <div style={{marginTop:14, display:'flex', gap:10}}>
          <button type="submit" className="btn btn-lg" disabled={!formData.title.trim()}>Update Task</button>
          <button type="button" className="btn secondary btn-cancel" onClick={() => navigate("/")}>Cancel</button>
        </div>
      </form>
    </div>
  );
}

export default EditTask