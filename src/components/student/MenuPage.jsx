import { useEffect, useState } from 'react'
import { getWeeklyMenu } from '../../services/api'

const DAYS = ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY']
const MEALS = ['BREAKFAST', 'LUNCH', 'SNACKS', 'DINNER']

export default function MenuPage() {
  const [menu, setMenu] = useState({})
  const [activeDay, setActiveDay] = useState(DAYS[new Date().getDay() === 0 ? 6 : new Date().getDay() - 1])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getWeeklyMenu().then(r => { setMenu(r.data); setLoading(false) })
  }, [])

  const dayMenu = menu[activeDay] || []

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Weekly Menu 🍽️</h1>
        <p className="page-subtitle">View the mess schedule for the week</p>
      </div>
      <div className="day-tabs">
        {DAYS.map(d => (
          <button key={d} className={`day-tab ${activeDay === d ? 'active' : ''}`} onClick={() => setActiveDay(d)}>
            {d.slice(0, 3)}
          </button>
        ))}
      </div>
      {loading ? <div className="loading">Loading menu...</div> : (
        <div className="card">
          <div className="card-title">{activeDay}</div>
          {MEALS.map(meal => {
            const items = dayMenu.filter(m => m.mealType === meal)
            return (
              <div className="meal-section" key={meal}>
                <div className="meal-header">{meal}</div>
                {items.length === 0
                  ? <p style={{ fontSize: 13, color: '#a0aec0', padding: '6px 0' }}>Not set</p>
                  : items.map(item => (
                    <div className="menu-item" key={item.id}>
                      <div>
                        <div className="menu-item-name">{item.itemName}</div>
                        {item.description && <div style={{ fontSize: 12, color: '#718096', marginTop: 2 }}>{item.description}</div>}
                      </div>
                      <span className={item.vegetarian ? 'veg-dot' : 'nonveg-dot'} />
                    </div>
                  ))}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
