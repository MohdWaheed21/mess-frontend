import { useEffect, useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { getMyBills, getAttendanceCount, getTodayMenu } from '../../services/api'

export default function StudentHome() {
  const { user } = useAuth()
  const [todayMenu, setTodayMenu] = useState([])
  const [bills, setBills] = useState([])
  const [attendanceCount, setAttendanceCount] = useState(0)

  useEffect(() => {
    const now = new Date()
    getAttendanceCount(now.getFullYear(), now.getMonth() + 1).then(r => setAttendanceCount(r.data))
    getMyBills().then(r => setBills(r.data))
    getTodayMenu().then(r => setTodayMenu(r.data))
  }, [])

  const unpaidBills = bills.filter(b => !b.paid)
  const totalDue = unpaidBills.reduce((s, b) => s + b.dueAmount, 0)

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Welcome, {user?.name} 👋</h1>
        <p className="page-subtitle">Here's your mess overview for today</p>
      </div>
      <div className="stats-grid">
        <div className="stat-card blue"><div className="stat-label">Meals This Month</div><div className="stat-value">{attendanceCount}</div></div>
        <div className="stat-card orange"><div className="stat-label">Pending Bills</div><div className="stat-value">{unpaidBills.length}</div></div>
        <div className="stat-card red"><div className="stat-label">Amount Due</div><div className="stat-value">₹{totalDue.toFixed(0)}</div></div>
        <div className="stat-card green"><div className="stat-label">Today's Meals</div><div className="stat-value">{todayMenu.length}</div></div>
      </div>
      <div className="card">
        <div className="card-title">Today's Menu</div>
        {todayMenu.length === 0
          ? <p style={{ color: '#a0aec0', fontSize: 14 }}>No menu set for today.</p>
          : ['BREAKFAST', 'LUNCH', 'SNACKS', 'DINNER'].map(meal => {
              const items = todayMenu.filter(m => m.mealType === meal)
              if (!items.length) return null
              return (
                <div className="meal-section" key={meal}>
                  <div className="meal-header">{meal}</div>
                  {items.map(item => (
                    <div className="menu-item" key={item.id}>
                      <span className="menu-item-name">{item.itemName}</span>
                      <span className={item.vegetarian ? 'veg-dot' : 'nonveg-dot'} />
                    </div>
                  ))}
                </div>
              )
            })}
      </div>
    </div>
  )
}
