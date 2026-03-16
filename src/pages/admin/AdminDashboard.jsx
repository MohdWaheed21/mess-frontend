import { Routes, Route } from 'react-router-dom'
import Sidebar from '../../components/common/Sidebar'
import AdminHome from '../../components/admin/AdminHome'
import StudentsPage from '../../components/admin/StudentsPage'
import AdminMenuPage from '../../components/admin/AdminMenuPage'
import AdminAttendancePage from '../../components/admin/AdminAttendancePage'
import BillingPage from '../../components/admin/BillingPage'
import AdminFeedbackPage from '../../components/admin/AdminFeedbackPage'

export default function AdminDashboard() {
  return (
    <div className="layout">
      <Sidebar />
      <div className="main-content">
        <Routes>
          <Route index element={<AdminHome />} />
          <Route path="students" element={<StudentsPage />} />
          <Route path="menu" element={<AdminMenuPage />} />
          <Route path="attendance" element={<AdminAttendancePage />} />
          <Route path="billing" element={<BillingPage />} />
          <Route path="feedback" element={<AdminFeedbackPage />} />
        </Routes>
      </div>
    </div>
  )
}
