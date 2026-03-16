import { useEffect, useState } from 'react'
import { getMyAttendance } from '../../services/api'

export default function AttendancePage() {
  const [records, setRecords] = useState([])
  const [loading, setLoading] = useState(true)
  const now = new Date()
  const [from, setFrom] = useState(new Date(now.getFullYear(), now.getMonth(), 1).toISOString().split('T')[0])
  const [to, setTo] = useState(now.toISOString().split('T')[0])

  const fetchData = () => {
    setLoading(true)
    getMyAttendance(from, to).then(r => { setRecords(r.data); setLoading(false) })
  }

  useEffect(() => { fetchData() }, [])

  const present = records.filter(r => r.present).length
  const total = records.length

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">My Attendance ✅</h1>
        <p className="page-subtitle">Track your meal attendance</p>
      </div>
      <div className="card" style={{ marginBottom: 20 }}>
        <div style={{ display: 'flex', gap: 12, alignItems: 'flex-end', flexWrap: 'wrap' }}>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label>From</label>
            <input type="date" value={from} onChange={e => setFrom(e.target.value)} />
          </div>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label>To</label>
            <input type="date" value={to} onChange={e => setTo(e.target.value)} />
          </div>
          <button className="btn btn-primary" onClick={fetchData}>Search</button>
        </div>
      </div>
      <div className="stats-grid" style={{ marginBottom: 20 }}>
        <div className="stat-card green"><div className="stat-label">Present</div><div className="stat-value">{present}</div></div>
        <div className="stat-card red"><div className="stat-label">Absent</div><div className="stat-value">{total - present}</div></div>
        <div className="stat-card blue"><div className="stat-label">Total Records</div><div className="stat-value">{total}</div></div>
        <div className="stat-card orange"><div className="stat-label">Attendance %</div><div className="stat-value">{total ? Math.round((present / total) * 100) : 0}%</div></div>
      </div>
      <div className="card">
        <div className="card-title">Attendance Records</div>
        {loading ? <div className="loading">Loading...</div> : (
          <div className="table-wrap">
            <table>
              <thead><tr><th>Date</th><th>Meal</th><th>Status</th><th>Marked By</th></tr></thead>
              <tbody>
                {records.length === 0
                  ? <tr><td colSpan={4} style={{ textAlign: 'center', color: '#a0aec0', padding: 32 }}>No records found</td></tr>
                  : records.map(r => (
                    <tr key={r.id}>
                      <td>{r.date}</td>
                      <td>{r.mealType}</td>
                      <td><span className={`badge ${r.present ? 'badge-green' : 'badge-red'}`}>{r.present ? 'Present' : 'Absent'}</span></td>
                      <td>{r.markedBy || '-'}</td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
