import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createTask } from "../services/taskService";

function CreateTask() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    status: "To Do",
    due_date: "",
    priority: "Medium",
  });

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

    await createTask(formData);

    navigate("/");
  };

  return (
    <div className="container glass">
      <div className="page-header">
        <h1 className="page-heading"><span className="heading-icon">📋</span>Create New Task</h1>
        <div className="small muted">Add details and set a due date or priority.</div>
      </div>

      <form onSubmit={handleSubmit} className="form-card">
        <div className="form-group form-field">
          <label htmlFor="title">Title <span style={{color:'#e53e3e'}}> *</span></label>
          <input
            className="input"
            type="text"
            id="title"
            name="title"
            placeholder="Enter task title"
            value={formData.title}
            onChange={handleChange}
            required
          />
          <div className="small muted">Give your task a short, descriptive title.</div>
        </div>

        <div className="form-group">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            placeholder="Enter task description"
            value={formData.description}
            onChange={handleChange}
            rows="4"
          />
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
          <button type="submit" className="btn btn-lg" disabled={!formData.title.trim()}>Create Task</button>
          <button type="button" className="btn secondary btn-cancel" onClick={() => navigate(-1)}>Cancel</button>
        </div>
      </form>
    </div>
  );
}

export default CreateTask;