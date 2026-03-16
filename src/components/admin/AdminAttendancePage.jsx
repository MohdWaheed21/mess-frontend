import { useEffect, useState, useCallback } from 'react'
import { getAllStudents, markAttendance, getAttendanceByDate } from '../../services/api'
 
const MEALS = ['BREAKFAST', 'LUNCH', 'SNACKS', 'DINNER']
 
export default function AdminAttendancePage() {
  const [students, setStudents] = useState([])
  const [date, setDate] = useState(new Date().toISOString().split('T')[0])
  const [selectedMeal, setSelectedMeal] = useState('LUNCH')
  const [attendance, setAttendance] = useState({})
  const [saving, setSaving] = useState(false)
  const [success, setSuccess] = useState('')
 
  useEffect(() => {
    getAllStudents().then(r => setStudents(r.data))
  }, [])
 
  const loadAttendance = useCallback(() => {
    getAttendanceByDate(date).then(r => {
      const map = {}
      r.data.filter(a => a.mealType === selectedMeal)
            .forEach(a => { map[a.userId] = a.present })
      setAttendance(map)
    })
  }, [date, selectedMeal])
 
  useEffect(() => { loadAttendance() }, [loadAttendance])
 
  const toggleAll = (val) => {
    const map = {}
    students.forEach(s => { map[s.id] = val })
    setAttendance(map)
  }
 
  const handleSave = async () => {
    setSaving(true)
    try {
      await Promise.all(
        students.map(s => markAttendance({
          userId: s.id, date, mealType: selectedMeal, present: !!attendance[s.id]
        }))
      )
      setSuccess('Attendance saved successfully!')
      setTimeout(() => setSuccess(''), 3000)
      loadAttendance()
    } catch {
      setSuccess('Error saving. Please try again.')
      setTimeout(() => setSuccess(''), 3000)
    } finally { setSaving(false) }
  }
 
  const presentCount = Object.values(attendance).filter(Boolean).length
 
  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Mark Attendance ✅</h1>
        <p className="page-subtitle">Record student meal attendance</p>
      </div>
 
      <div className="card" style={{ marginBottom: 20 }}>
        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', alignItems: 'flex-end' }}>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label>Date</label>
            <input type="date" value={date} onChange={e => setDate(e.target.value)} />
          </div>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label>Meal Type</label>
            <select value={selectedMeal} onChange={e => setSelectedMeal(e.target.value)}>
              {MEALS.map(m => <option key={m}>{m}</option>)}
            </select>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="btn btn-success btn-sm" onClick={() => toggleAll(true)}>Mark All Present</button>
            <button className="btn btn-outline btn-sm" onClick={() => toggleAll(false)}>Mark All Absent</button>
          </div>
        </div>
      </div>
 
      {success && (
        <div className={`alert ${success.includes('Error') ? 'alert-error' : 'alert-success'}`} style={{ marginBottom: 16 }}>
          {success}
        </div>
      )}
 
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <div className="card-title" style={{ marginBottom: 0 }}>{selectedMeal} — {date}</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <span style={{ fontSize: 13, color: '#718096' }}>
              Present: <strong style={{ color: '#38a169' }}>{presentCount}</strong> / {students.length}
            </span>
            <button className="btn btn-primary" onClick={handleSave} disabled={saving}>
              {saving ? 'Saving...' : 'Save Attendance'}
            </button>
          </div>
        </div>
        {students.length === 0 ? (
          <p style={{ color: '#a0aec0', fontSize: 14, textAlign: 'center', padding: 32 }}>No students registered yet.</p>
        ) : (
          <div className="table-wrap">
            <table>
              <thead><tr><th>Student</th><th>Roll No.</th><th>Room</th><th>Present</th></tr></thead>
              <tbody>
                {students.map(s => (
                  <tr key={s.id}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div style={{ width: 30, height: 30, borderRadius: '50%', background: '#ebf8ff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, color: '#3182ce', fontSize: 12 }}>
                          {s.name[0].toUpperCase()}
                        </div>
                        {s.name}
                      </div>
                    </td>
                    <td>{s.rollNumber || '-'}</td>
                    <td>{s.roomNumber || '-'}</td>
                    <td>
                      <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
                        <input type="checkbox" checked={!!attendance[s.id]}
                          onChange={e => setAttendance(prev => ({ ...prev, [s.id]: e.target.checked }))}
                          style={{ width: 18, height: 18, cursor: 'pointer' }} />
                        <span className={`badge ${attendance[s.id] ? 'badge-green' : 'badge-red'}`}>
                          {attendance[s.id] ? 'Present' : 'Absent'}
                        </span>
                      </label>
                    </td>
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