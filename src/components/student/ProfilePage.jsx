import { useEffect, useState } from 'react'
import { getProfile } from '../../services/api'

export default function ProfilePage() {
  const [profile, setProfile] = useState(null)

  useEffect(() => {
    getProfile().then(r => setProfile(r.data))
  }, [])

  if (!profile) return <div className="loading">Loading profile...</div>

  const fields = [
    { label: 'Full Name', value: profile.name },
    { label: 'Email', value: profile.email },
    { label: 'Roll Number', value: profile.rollNumber || '-' },
    { label: 'Room Number', value: profile.roomNumber || '-' },
    { label: 'Hostel Block', value: profile.hostelBlock || '-' },
    { label: 'Phone', value: profile.phone || '-' },
    { label: 'Join Date', value: profile.joinDate || '-' },
    { label: 'Status', value: profile.active ? 'Active' : 'Inactive' },
  ]

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">My Profile 👤</h1>
        <p className="page-subtitle">Your registered details</p>
      </div>
      <div className="card" style={{ maxWidth: 600 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 28, paddingBottom: 20, borderBottom: '1px solid #e2e8f0' }}>
          <div style={{ width: 64, height: 64, borderRadius: '50%', background: '#ebf8ff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28 }}>
            {profile.name?.[0]?.toUpperCase()}
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 18 }}>{profile.name}</div>
            <div style={{ fontSize: 13, color: '#718096', marginTop: 2 }}>{profile.email}</div>
            <span className="badge badge-green" style={{ marginTop: 6 }}>Student</span>
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          {fields.map(f => (
            <div key={f.label}>
              <div style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px', color: '#a0aec0', marginBottom: 4 }}>{f.label}</div>
              <div style={{ fontSize: 14, color: '#2d3748', fontWeight: 500 }}>{f.value}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
