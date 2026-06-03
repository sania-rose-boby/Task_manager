import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { login } from '../services/authService';
import '../styles/Auth.css';

function Login() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: '',
    password: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await login(formData.username, formData.password);
      localStorage.setItem('token', response.token);
      localStorage.setItem('user', JSON.stringify(response.user));
      navigate('/');
    } catch (err) {
      setError(err.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card glass">
        <div className="auth-header">
          <h1 className="auth-title">📝 Task Manager</h1>
          <p className="small muted">Sign in to continue</p>
        </div>

        {error && <div className="error-banner">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-field">
            <label htmlFor="username">Username</label>
            <input className="input" type="text" id="username" name="username" placeholder="Enter your username" value={formData.username} onChange={handleChange} required />
          </div>

          <div className="form-field">
            <label htmlFor="password">Password</label>
            <input className="input" type="password" id="password" name="password" placeholder="Enter your password" value={formData.password} onChange={handleChange} required />
          </div>

          <button type="submit" className="btn btn-lg" disabled={loading} style={{width:'100%'}}>
            {loading ? '🔄 Logging in...' : '🚀 Login'}
          </button>
        </form>

        <div className="auth-footer">
          Don't have an account? <Link to="/register" className="link-accent">Register here</Link>
        </div>
      </div>
    </div>
  );
}

export default Login;
