import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { register } from '../services/authService';
import '../styles/Auth.css';

function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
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

    // Basic validation
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      setLoading(false);
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      setLoading(false);
      return;
    }

    try {
      const response = await register(
        formData.username,
        formData.email,
        formData.password,
        formData.confirmPassword
      );
      localStorage.setItem('token', response.token);
      localStorage.setItem('user', JSON.stringify(response.user));
      navigate('/');
    } catch (err) {
      setError(err.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card glass">
        <div className="auth-header">
          <h1 className="auth-title">📝 Task Manager</h1>
          <p className="small muted">Create your account to get started</p>
        </div>

        {error && <div className="error-banner">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-field">
            <label htmlFor="username">Username</label>
            <input className="input" type="text" id="username" name="username" placeholder="Choose a username" value={formData.username} onChange={handleChange} minLength="3" required />
          </div>

          <div className="form-field">
            <label htmlFor="email">Email</label>
            <input className="input" type="email" id="email" name="email" placeholder="Enter your email" value={formData.email} onChange={handleChange} required />
          </div>

          <div className="form-field">
            <label htmlFor="password">Password <span style={{color:'#e53e3e'}}>*</span></label>
            <input className="input" type="password" id="password" name="password" placeholder="Create a password (min 6 chars)" value={formData.password} onChange={handleChange} minLength="6" required />
          </div>

          <div className="form-field">
            <label htmlFor="confirmPassword">Confirm Password <span style={{color:'#e53e3e'}}>*</span></label>
            <input className="input" type="password" id="confirmPassword" name="confirmPassword" placeholder="Confirm your password" value={formData.confirmPassword} onChange={handleChange} minLength="6" required />
          </div>

          <button type="submit" className="btn btn-lg" disabled={loading} style={{width:'100%'}}>
            {loading ? '🔄 Creating Account...' : '✨ Register'}
          </button>
        </form>

        <div className="auth-footer">
          Already have an account? <Link to="/login" className="link-accent">Login here</Link>
        </div>
      </div>
    </div>
  );
}

export default Register;
