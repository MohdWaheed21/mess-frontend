import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import Login from './pages/auth/Login'
import Register from './pages/auth/Register'
import StudentDashboard from './pages/student/StudentDashboard'
import AdminDashboard from './pages/admin/AdminDashboard'
import './App.css'
 
function PrivateRoute({ children, role }) {
  const { user } = useAuth()
  if (!user) return <Navigate to="/login" />
  if (role && user.role !== role) return <Navigate to="/login" />
  return children
}
 
function AppRoutes() {
  const { user } = useAuth()
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/student/*" element={
        <PrivateRoute role="ROLE_STUDENT"><StudentDashboard /></PrivateRoute>
      } />
      <Route path="/admin/*" element={
        <PrivateRoute role="ROLE_ADMIN"><AdminDashboard /></PrivateRoute>
      } />
      <Route path="/" element={
        user
          ? user.role === 'ROLE_ADMIN'
            ? <Navigate to="/admin" />
            : <Navigate to="/student" />
          : <Navigate to="/login" />
      } />
    </Routes>
  )
}
 
export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  )
}