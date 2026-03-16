import { useEffect, useState } from 'react'
import { getAllStudents, deactivateStudent } from '../../services/api'

export default function StudentsPage() {
  const [students, setStudents] = useState([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getAllStudents().then(r => { setStudents(r.data); setLoading(false) })
  }, [])

  const filtered = students.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.email.toLowerCase().includes(search.toLowerCase()) ||
    (s.rollNumber || '').toLowerCase().includes(search.toLowerCase())
  )

  const handleDeactivate = async (id) => {
    if (!window.confirm('Deactivate this student?')) return
    await deactivateStudent(id)
    setStudents(students.filter(s => s.id !== id))
  }

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Students 👥</h1>
        <p className="page-subtitle">Manage all registered students</p>
      </div>

      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <input
            type="text"
            placeholder="Search by name, email or roll number..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{ padding: '9px 14px', border: '1px solid #e2e8f0', borderRadius: 8, fontSize: 14, width: 320, outline: 'none' }}
          />
          <span style={{ fontSize: 13, color: '#718096' }}>{filtered.length} students</span>
        </div>

        {loading ? <div className="loading">Loading...</div> : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Name</th><th>Email</th><th>Roll No.</th><th>Room</th><th>Block</th><th>Joined</th><th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0
                  ? <tr><td colSpan={7} style={{ textAlign: 'center', color: '#a0aec0', padding: 32 }}>No students found</td></tr>
                  : filtered.map(s => (
                    <tr key={s.id}>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                          <div style={{ width: 32, height: 32, borderRadius: '50%', background: '#ebf8ff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, color: '#3182ce', fontSize: 13 }}>
                            {s.name[0].toUpperCase()}
                          </div>
                          {s.name}
                        </div>
                      </td>
                      <td>{s.email}</td>
                      <td>{s.rollNumber || '-'}</td>
                      <td>{s.roomNumber || '-'}</td>
                      <td>{s.hostelBlock || '-'}</td>
                      <td>{s.joinDate || '-'}</td>
                      <td>
                        <button className="btn btn-danger btn-sm" onClick={() => handleDeactivate(s.id)}>Remove</button>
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
