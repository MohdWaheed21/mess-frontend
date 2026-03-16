import { useEffect, useState } from 'react'
import { getAllStudents, generateBill, getAllBills, payBill } from '../../services/api'
 
const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December']
 
export default function BillingPage() {
  const [students, setStudents] = useState([])
  const [bills, setBills] = useState([])
  const [activeTab, setActiveTab] = useState('bills')
  const [form, setForm] = useState({
    userId: '', month: new Date().getMonth() + 1,
    year: new Date().getFullYear(), totalAmount: '', dueDate: '', remarks: ''
  })
  const [payAmount, setPayAmount] = useState({})
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)
 
  const fetchBills = () => getAllBills().then(r => setBills(r.data))
 
  useEffect(() => {
    getAllStudents().then(r => setStudents(r.data))
    fetchBills()
  }, [])
 
  const handleGenerate = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      await generateBill({
        ...form,
        userId: +form.userId,
        month: +form.month,
        year: +form.year,
        totalAmount: +form.totalAmount
      })
      await fetchBills()
      setSuccess('Bill generated successfully!')
      setTimeout(() => setSuccess(''), 3000)
      setForm({ userId: '', month: new Date().getMonth() + 1, year: new Date().getFullYear(), totalAmount: '', dueDate: '', remarks: '' })
      setActiveTab('bills')
    } catch (err) {
      setSuccess('Error generating bill: ' + (err.response?.data?.error || 'Please try again'))
      setTimeout(() => setSuccess(''), 4000)
    } finally { setLoading(false) }
  }
 
  const handlePay = async (billId) => {
    const amount = payAmount[billId]
    if (!amount || +amount <= 0) return
    try {
      await payBill(billId, amount)
      await fetchBills()
      setPayAmount(prev => ({ ...prev, [billId]: '' }))
      setSuccess('Payment recorded!')
      setTimeout(() => setSuccess(''), 3000)
    } catch {
      setSuccess('Error recording payment.')
      setTimeout(() => setSuccess(''), 3000)
    }
  }
 
  const totalRevenue = bills.reduce((s, b) => s + Number(b.paidAmount || 0), 0)
  const totalDue = bills.reduce((s, b) => s + Number(b.dueAmount || 0), 0)
 
  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Billing 💰</h1>
        <p className="page-subtitle">Generate and manage student bills</p>
      </div>
 
      <div className="stats-grid" style={{ marginBottom: 20 }}>
        <div className="stat-card green"><div className="stat-label">Total Collected</div><div className="stat-value">₹{totalRevenue.toFixed(0)}</div></div>
        <div className="stat-card red"><div className="stat-label">Total Due</div><div className="stat-value">₹{totalDue.toFixed(0)}</div></div>
        <div className="stat-card blue"><div className="stat-label">Total Bills</div><div className="stat-value">{bills.length}</div></div>
        <div className="stat-card orange"><div className="stat-label">Unpaid</div><div className="stat-value">{bills.filter(b => !b.paid).length}</div></div>
      </div>
 
      {success && (
        <div className={`alert ${success.includes('Error') ? 'alert-error' : 'alert-success'}`} style={{ marginBottom: 16 }}>
          {success}
        </div>
      )}
 
      <div className="tabs">
        <button className={`tab ${activeTab === 'bills' ? 'active' : ''}`} onClick={() => setActiveTab('bills')}>All Bills</button>
        <button className={`tab ${activeTab === 'generate' ? 'active' : ''}`} onClick={() => setActiveTab('generate')}>Generate Bill</button>
      </div>
 
      {activeTab === 'generate' && (
        <div className="card" style={{ maxWidth: 560 }}>
          <div className="card-title">Generate New Bill</div>
          <form onSubmit={handleGenerate}>
            <div className="form-group">
              <label>Student</label>
              <select value={form.userId} onChange={e => setForm({ ...form, userId: e.target.value })} required>
                <option value="">Select student...</option>
                {students.map(s => <option key={s.id} value={s.id}>{s.name} ({s.rollNumber || s.email})</option>)}
              </select>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Month</label>
                <select value={form.month} onChange={e => setForm({ ...form, month: e.target.value })}>
                  {MONTHS.map((m, i) => <option key={i + 1} value={i + 1}>{m}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>Year</label>
                <input type="number" value={form.year} onChange={e => setForm({ ...form, year: e.target.value })} min="2020" max="2099" />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Total Amount (₹)</label>
                <input type="number" placeholder="e.g. 3000" value={form.totalAmount}
                  onChange={e => setForm({ ...form, totalAmount: e.target.value })} required />
              </div>
              <div className="form-group">
                <label>Due Date</label>
                <input type="date" value={form.dueDate} onChange={e => setForm({ ...form, dueDate: e.target.value })} />
              </div>
            </div>
            <div className="form-group">
              <label>Remarks (optional)</label>
              <input type="text" placeholder="e.g. Monthly mess fee" value={form.remarks}
                onChange={e => setForm({ ...form, remarks: e.target.value })} />
            </div>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Generating...' : 'Generate Bill'}
            </button>
          </form>
        </div>
      )}
 
      {activeTab === 'bills' && (
        <div className="card">
          {bills.length === 0 ? (
            <p style={{ color: '#a0aec0', fontSize: 14, textAlign: 'center', padding: 32 }}>No bills generated yet.</p>
          ) : (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr><th>Student</th><th>Month</th><th>Total</th><th>Paid</th><th>Due</th><th>Status</th><th>Record Payment</th></tr>
                </thead>
                <tbody>
                  {bills.map(b => (
                    <tr key={b.id}>
                      <td>{b.userName}</td>
                      <td>{MONTHS[b.month - 1]} {b.year}</td>
                      <td>₹{b.totalAmount}</td>
                      <td>₹{b.paidAmount}</td>
                      <td style={{ color: b.dueAmount > 0 ? '#e53e3e' : '#38a169' }}>₹{b.dueAmount}</td>
                      <td><span className={`badge ${b.paid ? 'badge-green' : 'badge-red'}`}>{b.paid ? 'Paid' : 'Pending'}</span></td>
                      <td>
                        {!b.paid && (
                          <div style={{ display: 'flex', gap: 6 }}>
                            <input type="number" placeholder="₹ amount"
                              value={payAmount[b.id] || ''}
                              onChange={e => setPayAmount(prev => ({ ...prev, [b.id]: e.target.value }))}
                              style={{ width: 90, padding: '4px 8px', border: '1px solid #e2e8f0', borderRadius: 6, fontSize: 13 }} />
                            <button className="btn btn-success btn-sm" onClick={() => handlePay(b.id)}>Pay</button>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  )
}