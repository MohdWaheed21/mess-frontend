import { useEffect, useState } from 'react'
import { getAdminWeeklyMenu, addMenuItem, updateMenuItem, deleteMenuItem } from '../../services/api'

const DAYS = ['MONDAY','TUESDAY','WEDNESDAY','THURSDAY','FRIDAY','SATURDAY','SUNDAY']
const MEALS = ['BREAKFAST','LUNCH','SNACKS','DINNER']
const emptyForm = { dayOfWeek: 'MONDAY', mealType: 'BREAKFAST', itemName: '', description: '', vegetarian: true }

export default function AdminMenuPage() {
  const [menu, setMenu] = useState({})
  const [activeDay, setActiveDay] = useState('MONDAY')
  const [form, setForm] = useState(emptyForm)
  const [editing, setEditing] = useState(null)
  const [showForm, setShowForm] = useState(false)

  const fetchMenu = () => getAdminWeeklyMenu().then(r => setMenu(r.data))

  useEffect(() => { fetchMenu() }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    editing ? await updateMenuItem(editing, form) : await addMenuItem(form)
    setForm(emptyForm)
    setEditing(null)
    setShowForm(false)
    fetchMenu()
  }

  const handleEdit = (item) => {
    setForm({ dayOfWeek: item.dayOfWeek, mealType: item.mealType, itemName: item.itemName, description: item.description || '', vegetarian: item.vegetarian })
    setEditing(item.id)
    setShowForm(true)
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this menu item?')) return
    await deleteMenuItem(id)
    fetchMenu()
  }

  const dayMenu = menu[activeDay] || []

  return (
    <div>
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h1 className="page-title">Manage Menu 🍽️</h1>
          <p className="page-subtitle">Add and update weekly meal schedule</p>
        </div>
        <button className="btn btn-primary" onClick={() => { setForm(emptyForm); setEditing(null); setShowForm(!showForm) }}>
          {showForm ? 'Cancel' : '+ Add Item'}
        </button>
      </div>

      {showForm && (
        <div className="card" style={{ marginBottom: 20 }}>
          <div className="card-title">{editing ? 'Edit Menu Item' : 'Add Menu Item'}</div>
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label>Day</label>
                <select value={form.dayOfWeek} onChange={e => setForm({ ...form, dayOfWeek: e.target.value })}>
                  {DAYS.map(d => <option key={d}>{d}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>Meal Type</label>
                <select value={form.mealType} onChange={e => setForm({ ...form, mealType: e.target.value })}>
                  {MEALS.map(m => <option key={m}>{m}</option>)}
                </select>
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Item Name</label>
                <input type="text" placeholder="e.g. Idli Sambar" value={form.itemName}
                  onChange={e => setForm({ ...form, itemName: e.target.value })} required />
              </div>
              <div className="form-group">
                <label>Description (optional)</label>
                <input type="text" placeholder="Additional details" value={form.description}
                  onChange={e => setForm({ ...form, description: e.target.value })} />
              </div>
            </div>
            <div className="form-group" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <input type="checkbox" id="veg" checked={form.vegetarian}
                onChange={e => setForm({ ...form, vegetarian: e.target.checked })} style={{ width: 'auto' }} />
              <label htmlFor="veg" style={{ marginBottom: 0 }}>Vegetarian</label>
            </div>
            <button type="submit" className="btn btn-primary">{editing ? 'Update Item' : 'Add Item'}</button>
          </form>
        </div>
      )}

      <div className="day-tabs">
        {DAYS.map(d => (
          <button key={d} className={`day-tab ${activeDay === d ? 'active' : ''}`} onClick={() => setActiveDay(d)}>
            {d.slice(0, 3)}
          </button>
        ))}
      </div>

      <div className="card">
        <div className="card-title">{activeDay}</div>
        {MEALS.map(meal => {
          const items = dayMenu.filter(m => m.mealType === meal)
          return (
            <div className="meal-section" key={meal}>
              <div className="meal-header">{meal}</div>
              {items.length === 0
                ? <p style={{ fontSize: 13, color: '#a0aec0', padding: '4px 0' }}>No items</p>
                : items.map(item => (
                  <div key={item.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 14px', background: '#f7fafc', borderRadius: 8, marginBottom: 6 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <span className={item.vegetarian ? 'veg-dot' : 'nonveg-dot'} />
                      <div>
                        <div style={{ fontWeight: 500, fontSize: 14 }}>{item.itemName}</div>
                        {item.description && <div style={{ fontSize: 12, color: '#718096' }}>{item.description}</div>}
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <button className="btn btn-outline btn-sm" onClick={() => handleEdit(item)}>Edit</button>
                      <button className="btn btn-danger btn-sm" onClick={() => handleDelete(item.id)}>Delete</button>
                    </div>
                  </div>
                ))}
            </div>
          )
        })}
      </div>
    </div>
  )
}
