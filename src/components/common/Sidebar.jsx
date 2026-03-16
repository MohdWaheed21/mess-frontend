import { useAuth } from '../../context/AuthContext'
import { useNavigate, useLocation } from 'react-router-dom'

const studentLinks = [
  { label: 'Dashboard', icon: '🏠', path: '/student' },
  { label: 'Weekly Menu', icon: '🍽️', path: '/student/menu' },
  { label: 'Attendance', icon: '✅', path: '/student/attendance' },
  { label: 'My Bills', icon: '💰', path: '/student/bills' },
  { label: 'Feedback', icon: '💬', path: '/student/feedback' },
  { label: 'Profile', icon: '👤', path: '/student/profile' },
]

const adminLinks = [
  { label: 'Dashboard', icon: '🏠', path: '/admin' },
  { label: 'Students', icon: '👥', path: '/admin/students' },
  { label: 'Manage Menu', icon: '🍽️', path: '/admin/menu' },
  { label: 'Attendance', icon: '✅', path: '/admin/attendance' },
  { label: 'Billing', icon: '💰', path: '/admin/billing' },
  { label: 'Feedback', icon: '💬', path: '/admin/feedback' },
]

export default function Sidebar() {
  const { user, signOut } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const links = user?.role === 'ROLE_ADMIN' ? adminLinks : studentLinks

  return (
    <div className="sidebar">
      <div className="sidebar-logo">
        🍽️ MessHub
        <span>{user?.role === 'ROLE_ADMIN' ? 'Admin Panel' : 'Student Portal'}</span>
      </div>
      <nav className="sidebar-nav">
        {links.map(link => (
          <div
            key={link.path}
            className={`nav-item ${location.pathname === link.path ? 'active' : ''}`}
            onClick={() => navigate(link.path)}
          >
            <span style={{ fontSize: 16 }}>{link.icon}</span>
            {link.label}
          </div>
        ))}
      </nav>
      <div className="sidebar-footer">
        <div style={{ fontWeight: 500, color: '#e2e8f0', fontSize: 14 }}>{user?.name}</div>
        <div style={{ fontSize: 12, marginTop: 2 }}>{user?.email}</div>
        <button onClick={() => { signOut(); navigate('/login') }}>Sign Out</button>
      </div>
    </div>
  )
}
