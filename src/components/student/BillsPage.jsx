import { useEffect, useState } from 'react'
import { getMyBills } from '../../services/api'

const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']

export default function BillsPage() {
  const [bills, setBills] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getMyBills().then(r => { setBills(r.data); setLoading(false) })
  }, [])

  const totalDue = bills.filter(b => !b.paid).reduce((s, b) => s + b.dueAmount, 0)
  const totalPaid = bills.filter(b => b.paid).reduce((s, b) => s + b.totalAmount, 0)

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">My Bills 💰</h1>
        <p className="page-subtitle">View and track your mess billing</p>
      </div>
      <div className="stats-grid" style={{ marginBottom: 20 }}>
        <div className="stat-card red"><div className="stat-label">Total Due</div><div className="stat-value">₹{totalDue.toFixed(0)}</div></div>
        <div className="stat-card green"><div className="stat-label">Total Paid</div><div className="stat-value">₹{totalPaid.toFixed(0)}</div></div>
        <div className="stat-card blue"><div className="stat-label">Total Bills</div><div className="stat-value">{bills.length}</div></div>
      </div>
      {loading ? <div className="loading">Loading...</div> : (
        <div className="card">
          <div className="card-title">Billing History</div>
          <div className="table-wrap">
            <table>
              <thead><tr><th>Month</th><th>Total</th><th>Paid</th><th>Due</th><th>Due Date</th><th>Status</th></tr></thead>
              <tbody>
                {bills.length === 0
                  ? <tr><td colSpan={6} style={{ textAlign: 'center', color: '#a0aec0', padding: 32 }}>No bills yet</td></tr>
                  : bills.map(b => (
                    <tr key={b.id}>
                      <td>{MONTHS[b.month - 1]} {b.year}</td>
                      <td>₹{b.totalAmount}</td>
                      <td>₹{b.paidAmount}</td>
                      <td style={{ color: b.dueAmount > 0 ? '#e53e3e' : '#38a169' }}>₹{b.dueAmount}</td>
                      <td>{b.dueDate}</td>
                      <td><span className={`badge ${b.paid ? 'badge-green' : 'badge-red'}`}>{b.paid ? 'Paid' : 'Pending'}</span></td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
