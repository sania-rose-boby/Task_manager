import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate } from 'react-router-dom'
import TaskList from './pages/TaskList'
import CreateTask from './pages/CreateTask'
import EditTask from './pages/EditTask'
import TaskDetails from './pages/TaskDetails'
import Login from './pages/Login'
import Register from './pages/Register'
import { isAuthenticated, logout, getUser } from './services/authService'
import './App.css'

function ProtectedRoute({ children }) {
  if (!isAuthenticated()) {
    return <Navigate to="/login" replace />
  }
  return children
}

function Navbar() {
  const navigate = useNavigate()
  const user = getUser()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  if (!isAuthenticated()) {
    return null
  }

  return (
    <nav className="navbar">
      <div className="nav-content">
        <h1 className="nav-title">📝 Task Manager</h1>
        <div className="nav-user">
          <span className="username">Welcome, {user?.username}!</span>
          <button onClick={handleLogout} className="btn-logout">Logout</button>
        </div>
      </div>
    </nav>
  )
}

function AppContent() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/" element={<ProtectedRoute><TaskList /></ProtectedRoute>} />
        <Route path="/create" element={<ProtectedRoute><CreateTask /></ProtectedRoute>} />
        <Route path="/edit/:id" element={<ProtectedRoute><EditTask /></ProtectedRoute>} />
        <Route path="/task/:id" element={<ProtectedRoute><TaskDetails /></ProtectedRoute>} />
        <Route path="*" element={<Navigate to={isAuthenticated() ? "/" : "/login"} replace />} />
      </Routes>
    </>
  )
}

function App() {
  return (
    <Router>
      <div className="app-container">
        <AppContent />
      </div>
    </Router>
  )
}

export default App