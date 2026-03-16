import { useEffect, useState } from 'react'
import { submitFeedback, getMyFeedback } from '../../services/api'

export default function FeedbackPage() {
  const [feedbacks, setFeedbacks] = useState([])
  const [form, setForm] = useState({ subject: '', message: '', rating: 5 })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState('')

  useEffect(() => {
    getMyFeedback().then(r => setFeedbacks(r.data))
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await submitFeedback(form)
      setFeedbacks([res.data, ...feedbacks])
      setForm({ subject: '', message: '', rating: 5 })
      setSuccess('Feedback submitted successfully!')
      setTimeout(() => setSuccess(''), 3000)
    } finally { setLoading(false) }
  }

  const statusBadge = (s) => ({ PENDING: 'badge-yellow', REVIEWED: 'badge-blue', RESOLVED: 'badge-green' }[s] || 'badge-yellow')

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Feedback 💬</h1>
        <p className="page-subtitle">Share your feedback about the mess</p>
      </div>
      <div className="card" style={{ marginBottom: 24 }}>
        <div className="card-title">Submit Feedback</div>
        {success && <div className="alert alert-success">{success}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label>Subject</label>
              <input type="text" placeholder="e.g. Food quality" value={form.subject}
                onChange={e => setForm({ ...form, subject: e.target.value })} required />
            </div>
            <div className="form-group">
              <label>Rating (1-5)</label>
              <select value={form.rating} onChange={e => setForm({ ...form, rating: +e.target.value })}>
                {[1,2,3,4,5].map(n => <option key={n} value={n}>{'⭐'.repeat(n)} ({n})</option>)}
              </select>
            </div>
          </div>
          <div className="form-group">
            <label>Message</label>
            <textarea rows={4} placeholder="Describe your feedback..." value={form.message}
              onChange={e => setForm({ ...form, message: e.target.value })} required />
          </div>
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Submitting...' : 'Submit Feedback'}
          </button>
        </form>
      </div>
      <div className="card">
        <div className="card-title">My Feedback History</div>
        {feedbacks.length === 0
          ? <p style={{ color: '#a0aec0', fontSize: 14 }}>No feedback submitted yet.</p>
          : feedbacks.map(f => (
            <div key={f.id} style={{ padding: '16px 0', borderBottom: '1px solid #f0f4f8' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 6 }}>
                <div>
                  <span style={{ fontWeight: 600, fontSize: 14 }}>{f.subject}</span>
                  <span className="stars" style={{ marginLeft: 8, fontSize: 13 }}>{'⭐'.repeat(f.rating)}</span>
                </div>
                <span className={`badge ${statusBadge(f.status)}`}>{f.status}</span>
              </div>
              <p style={{ fontSize: 13, color: '#4a5568', marginBottom: 6 }}>{f.message}</p>
              {f.adminReply && (
                <div style={{ background: '#ebf8ff', borderLeft: '3px solid #63b3ed', padding: '8px 12px', borderRadius: 4, fontSize: 13 }}>
                  <strong>Admin reply:</strong> {f.adminReply}
                </div>
              )}
              <div style={{ fontSize: 11, color: '#a0aec0', marginTop: 6 }}>{f.createdAt?.split('T')[0]}</div>
            </div>
          ))}
      </div>
    </div>
  )
}
