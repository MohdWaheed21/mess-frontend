import { useEffect, useState } from 'react'
import { getAllFeedback, replyFeedback } from '../../services/api'
 
export default function AdminFeedbackPage() {
  const [feedbacks, setFeedbacks] = useState([])
  const [replies, setReplies] = useState({})
  const [filter, setFilter] = useState('ALL')
  const [loading, setLoading] = useState(true)
  const [success, setSuccess] = useState('')
 
  const fetchFeedback = () => {
    setLoading(true)
    getAllFeedback().then(r => { setFeedbacks(r.data); setLoading(false) })
  }
 
  useEffect(() => { fetchFeedback() }, [])
 
  const handleReply = async (id) => {
    const reply = replies[id]
    if (!reply?.trim()) return
    try {
      const res = await replyFeedback(id, reply)
      setFeedbacks(prev => prev.map(f => f.id === id ? res.data : f))
      setReplies(prev => ({ ...prev, [id]: '' }))
      setSuccess('Reply sent successfully!')
      setTimeout(() => setSuccess(''), 3000)
    } catch {
      setSuccess('Error sending reply.')
      setTimeout(() => setSuccess(''), 3000)
    }
  }
 
  const counts = {
    ALL: feedbacks.length,
    PENDING: feedbacks.filter(f => f.status === 'PENDING').length,
    RESOLVED: feedbacks.filter(f => f.status === 'RESOLVED').length,
  }
 
  const filtered = feedbacks.filter(f => filter === 'ALL' || f.status === filter)
  const statusBadge = (s) => ({ PENDING: 'badge-yellow', REVIEWED: 'badge-blue', RESOLVED: 'badge-green' }[s] || 'badge-yellow')
 
  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Feedback 💬</h1>
        <p className="page-subtitle">Review and respond to student feedback</p>
      </div>
 
      <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
        {[['ALL', 'All'], ['PENDING', 'Pending'], ['RESOLVED', 'Resolved']].map(([val, label]) => (
          <button key={val} onClick={() => setFilter(val)}
            style={{
              padding: '7px 16px', borderRadius: 8, border: '1px solid #e2e8f0',
              background: filter === val ? '#3182ce' : '#fff',
              color: filter === val ? '#fff' : '#4a5568',
              cursor: 'pointer', fontSize: 13, fontWeight: 500
            }}>
            {label} ({counts[val]})
          </button>
        ))}
        <button className="btn btn-outline btn-sm" onClick={fetchFeedback} style={{ marginLeft: 'auto' }}>
          🔄 Refresh
        </button>
      </div>
 
      {success && (
        <div className={`alert ${success.includes('Error') ? 'alert-error' : 'alert-success'}`} style={{ marginBottom: 16 }}>
          {success}
        </div>
      )}
 
      {loading ? (
        <div className="loading">Loading feedback...</div>
      ) : filtered.length === 0 ? (
        <div className="card"><p style={{ color: '#a0aec0', fontSize: 14 }}>No feedback found.</p></div>
      ) : (
        filtered.map(f => (
          <div className="card" key={f.id} style={{ marginBottom: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
              <div>
                <div style={{ fontWeight: 700, fontSize: 15, color: '#1a202c' }}>{f.subject}</div>
                <div style={{ fontSize: 12, color: '#718096', marginTop: 3 }}>
                  By <strong>{f.userName}</strong> · {f.createdAt?.split('T')[0]} · {'⭐'.repeat(f.rating)}
                </div>
              </div>
              <span className={`badge ${statusBadge(f.status)}`}>{f.status}</span>
            </div>
 
            <p style={{ fontSize: 14, color: '#4a5568', lineHeight: 1.6, marginBottom: 14 }}>{f.message}</p>
 
            {f.adminReply ? (
              <div style={{ background: '#f0fff4', borderLeft: '3px solid #68d391', padding: '10px 14px', borderRadius: 4, fontSize: 13 }}>
                <strong style={{ color: '#276749' }}>Your reply:</strong>
                <span style={{ color: '#2d3748', marginLeft: 8 }}>{f.adminReply}</span>
              </div>
            ) : (
              <div style={{ display: 'flex', gap: 8, marginTop: 4 }}>
                <input type="text" placeholder="Type your reply and press Enter or click Reply..."
                  value={replies[f.id] || ''}
                  onChange={e => setReplies(prev => ({ ...prev, [f.id]: e.target.value }))}
                  onKeyDown={e => e.key === 'Enter' && handleReply(f.id)}
                  style={{ flex: 1, padding: '8px 12px', border: '1px solid #e2e8f0', borderRadius: 8, fontSize: 14, outline: 'none' }} />
                <button className="btn btn-primary btn-sm" onClick={() => handleReply(f.id)}>Reply</button>
              </div>
            )}
          </div>
        ))
      )}
    </div>
  )
}