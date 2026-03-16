import axios from 'axios'

const API = axios.create({ baseURL: 'http://localhost:8080/api' })

API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

API.interceptors.response.use(
  res => res,
  err => {
    if (err.response?.status === 401) {
      localStorage.clear()
      window.location.href = '/login'
    }
    return Promise.reject(err)
  }
)

// Auth
export const login = (data) => API.post('/auth/login', data)
export const register = (data) => API.post('/auth/register', data)

// Student
export const getWeeklyMenu = () => API.get('/student/menu')
export const getTodayMenu = () => API.get('/student/menu/today')
export const getMyAttendance = (from, to) => API.get(`/student/attendance?from=${from}&to=${to}`)
export const getAttendanceCount = (year, month) => API.get(`/student/attendance/count?year=${year}&month=${month}`)
export const getMyBills = () => API.get('/student/bills')
export const submitFeedback = (data) => API.post('/student/feedback', data)
export const getMyFeedback = () => API.get('/student/feedback')
export const getProfile = () => API.get('/student/profile')

// Admin
export const getAllStudents = () => API.get('/admin/students')
export const deactivateStudent = (id) => API.delete(`/admin/students/${id}`)
export const addMenuItem = (data) => API.post('/admin/menu', data)
export const updateMenuItem = (id, data) => API.put(`/admin/menu/${id}`, data)
export const deleteMenuItem = (id) => API.delete(`/admin/menu/${id}`)
export const getAdminWeeklyMenu = () => API.get('/admin/menu/weekly')
export const markAttendance = (data) => API.post('/admin/attendance', data)
export const getAttendanceByDate = (date) => API.get(`/admin/attendance?date=${date}`)
export const generateBill = (data) => API.post('/admin/bills', data)
export const payBill = (id, amount) => API.put(`/admin/bills/${id}/pay?amount=${amount}`)
export const getAllBills = () => API.get('/admin/bills')
export const getUnpaidBills = () => API.get('/admin/bills/unpaid')
export const getAllFeedback = () => API.get('/admin/feedback')
export const replyFeedback = (id, reply) => API.put(`/admin/feedback/${id}/reply?reply=${encodeURIComponent(reply)}`)

export default API
