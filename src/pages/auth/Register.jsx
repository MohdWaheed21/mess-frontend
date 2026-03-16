import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { register } from '../../services/api'

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '', rollNumber: '', roomNumber: '', phone: '', hostelBlock: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { signIn } = useAuth()
  const navigate = useNavigate()

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const res = await register(form)
      const { token, ...user } = res.data
      signIn(user, token)
      navigate('/student')
    } catch (err) {
      setError(err.response?.data?.error || 'Registration failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card" style={{ maxWidth: 520 }}>
        <h2 className="auth-title">Create Account</h2>
        <p className="auth-subtitle">Register as a new student</p>
        {error && <div className="alert alert-error">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label>Full Name</label>
              <input type="text" placeholder="Rahul Sharma" value={form.name} onChange={set('name')} required />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input type="email" placeholder="rahul@hostel.com" value={form.email} onChange={set('email')} required />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Password</label>
              <input type="password" placeholder="Min 6 characters" value={form.password} onChange={set('password')} required />
            </div>
            <div className="form-group">
              <label>Roll Number</label>
              <input type="text" placeholder="22CS001" value={form.rollNumber} onChange={set('rollNumber')} />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Room Number</label>
              <input type="text" placeholder="A-101" value={form.roomNumber} onChange={set('roomNumber')} />
            </div>
            <div className="form-group">
              <label>Hostel Block</label>
              <input type="text" placeholder="Block A" value={form.hostelBlock} onChange={set('hostelBlock')} />
            </div>
          </div>
          <div className="form-group">
            <label>Phone Number</label>
            <input type="tel" placeholder="9876543210" value={form.phone} onChange={set('phone')} />
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: 12 }} disabled={loading}>
            {loading ? 'Registering...' : 'Create Account'}
          </button>
        </form>
        <p style={{ textAlign: 'center', marginTop: 16, fontSize: 14, color: '#718096' }}>
          Already have an account?{' '}
          <Link to="/login" style={{ color: '#3182ce', textDecoration: 'none', fontWeight: 500 }}>Sign in</Link>
        </p>
      </div>
    </div>
  )
}
