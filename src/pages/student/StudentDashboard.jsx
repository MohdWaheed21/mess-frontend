import { Routes, Route } from 'react-router-dom'
import Sidebar from '../../components/common/Sidebar'
import StudentHome from '../../components/student/StudentHome'
import MenuPage from '../../components/student/MenuPage'
import AttendancePage from '../../components/student/AttendancePage'
import BillsPage from '../../components/student/BillsPage'
import FeedbackPage from '../../components/student/FeedbackPage'
import ProfilePage from '../../components/student/ProfilePage'

export default function StudentDashboard() {
  return (
    <div className="layout">
      <Sidebar />
      <div className="main-content">
        <Routes>
          <Route index element={<StudentHome />} />
          <Route path="menu" element={<MenuPage />} />
          <Route path="attendance" element={<AttendancePage />} />
          <Route path="bills" element={<BillsPage />} />
          <Route path="feedback" element={<FeedbackPage />} />
          <Route path="profile" element={<ProfilePage />} />
        </Routes>
      </div>
    </div>
  )
}
