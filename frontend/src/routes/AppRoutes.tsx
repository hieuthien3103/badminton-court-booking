import { Routes, Route } from 'react-router-dom'
import { Home } from '../pages/public/Home'
import { Search } from '../pages/public/Search'
import { VenueDetail } from '../pages/public/VenueDetail'
import { Login } from '../pages/public/Login'
import { Register } from '../pages/public/Register'
import { About } from '../pages/public/About'
import { Contact } from '../pages/public/Contact'
import { Dashboard } from '../pages/owner/Dashboard'
import { VenueManagement } from '../pages/owner/VenueManagement'
import { PostManagement } from '../pages/owner/PostManagement'
import { CheckIn } from '../pages/owner/CheckIn'
import { Profile } from '../pages/customer/Profile'
import { Dashboard as AdminDashboard } from '../pages/admin/Dashboard'
import { UserManagement } from '../pages/admin/UserManagement'
import { VenueApproval } from '../pages/admin/VenueApproval'

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/search" element={<Search />} />
      <Route path="/venue/:id" element={<VenueDetail />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/customer/profile" element={<Profile />} />
      <Route path="/customer/bookings" element={<Profile />} />
      <Route path="/customer/settings" element={<Profile />} />
      <Route path="/admin" element={<AdminDashboard />} />
      <Route path="/admin/users" element={<UserManagement />} />
      <Route path="/admin/venues" element={<VenueApproval />} />
      <Route path="/admin/reports" element={<AdminDashboard />} />
      <Route path="/admin/reviews" element={<AdminDashboard />} />
      <Route path="/admin/settings" element={<AdminDashboard />} />
      <Route path="/owner" element={<Dashboard />} />
      <Route path="/owner/venues" element={<VenueManagement />} />
      <Route path="/owner/posts" element={<PostManagement />} />
      <Route path="/owner/check-in" element={<CheckIn />} />
      <Route path="/owner/dashboard" element={<Dashboard />} />
      <Route path="/owner/bookings" element={<Dashboard />} />
      <Route path="/owner/revenue" element={<Dashboard />} />
    </Routes>
  )
}