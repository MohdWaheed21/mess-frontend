import { useEffect, useState } from 'react'
import { getAllStudents, getAllBills, getUnpaidBills, getAllFeedback } from '../../services/api'

export default function AdminHome() {
  const [stats, setStats] = useState({ students: 0, bills: 0, unpaid: 0, feedback: 0, totalRevenue: 0 })

  useEffect(() => {
    Promise.all([getAllStudents(), getAllBills(), getUnpaidBills(), getAllFeedback()])
      .then(([s, b, ub, f]) => {
        const totalRevenue = b.data.reduce((sum, bill) => sum + (bill.paidAmount || 0), 0)
        setStats({
          students: s.data.length,
          bills: b.data.length,
          unpaid: ub.data.length,
          feedback: f.data.filter(fb => fb.status === 'PENDING').length,
          totalRevenue,
        })
      })
  }, [])

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Admin Dashboard 🏠</h1>
        <p className="page-subtitle">Overview of the hostel mess system</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card blue"><div className="stat-label">Total Students</div><div className="stat-value">{stats.students}</div></div>
        <div className="stat-card green"><div className="stat-label">Revenue Collected</div><div className="stat-value">₹{stats.totalRevenue.toFixed(0)}</div></div>
        <div className="stat-card red"><div className="stat-label">Unpaid Bills</div><div className="stat-value">{stats.unpaid}</div></div>
        <div className="stat-card orange"><div className="stat-label">Pending Feedback</div><div className="stat-value">{stats.feedback}</div></div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginTop: 8 }}>
        <div className="card">
          <div className="card-title">Quick Actions</div>
          {[
            { icon: '👥', label: 'Manage Students', desc: 'View and manage registered students', path: '/admin/students' },
            { icon: '🍽️', label: 'Update Menu', desc: 'Add or edit weekly meal schedule', path: '/admin/menu' },
            { icon: '✅', label: 'Mark Attendance', desc: "Record today's meal attendance", path: '/admin/attendance' },
            { icon: '💰', label: 'Generate Bills', desc: 'Create monthly billing for students', path: '/admin/billing' },
          ].map(a => (
            <a key={a.label} href={a.path} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 0', borderBottom: '1px solid #f0f4f8', textDecoration: 'none', color: 'inherit' }}>
              <span style={{ fontSize: 24 }}>{a.icon}</span>
              <div>
                <div style={{ fontWeight: 600, fontSize: 14, color: '#2d3748' }}>{a.label}</div>
                <div style={{ fontSize: 12, color: '#718096' }}>{a.desc}</div>
              </div>
            </a>
          ))}
        </div>

        <div className="card">
          <div className="card-title">System Info</div>
          {[
            { label: 'Total Bills Generated', value: stats.bills },
            { label: 'Active Students', value: stats.students },
            { label: 'Pending Feedback', value: stats.feedback },
            { label: 'Unpaid Bills', value: stats.unpaid },
          ].map(item => (
            <div key={item.label} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid #f0f4f8', fontSize: 14 }}>
              <span style={{ color: '#4a5568' }}>{item.label}</span>
              <span style={{ fontWeight: 600, color: '#2d3748' }}>{item.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
