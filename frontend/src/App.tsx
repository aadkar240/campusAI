import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { useAuthStore } from './store/authStore'
import AuthPage from './pages/AuthPage'
import CompanyDetailPage from './pages/CompanyDetailPage'
import ProfilePage from './pages/ProfilePage'
import ExperienceForm from './pages/ExperienceForm'
import AdminLoginPage from './pages/AdminLoginPage'
import PortalPage from './pages/PortalPage'
import LandingPage from './pages/LandingPage'
import Layout from './components/Layout'
import ProtectedRoute from './components/ProtectedRoute'
import PortalRoute from './components/PortalRoute'

function App() {
  const { isAuthenticated } = useAuthStore()

  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/auth" element={!isAuthenticated ? <AuthPage /> : <Navigate to="/portal" />} />
        <Route
          path="/portal"
          element={
            <PortalRoute>
              <Layout>
                <PortalPage />
              </Layout>
            </PortalRoute>
          }
        />
        <Route
          path="/dashboard"
          element={<Navigate to="/portal?tab=user" replace />}
        />
        <Route
          path="/company/:companyName"
          element={
            <ProtectedRoute>
              <CompanyDetailPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Layout>
                <ProfilePage />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/experience/new"
          element={
            <ProtectedRoute>
              <Layout>
                <ExperienceForm />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/experience/:id/edit"
          element={
            <ProtectedRoute>
              <Layout>
                <ExperienceForm />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/login"
          element={<AdminLoginPage />}
        />
        <Route
          path="/admin"
          element={<Navigate to="/portal?tab=admin" replace />}
        />
      </Routes>
    </Router>
  )
}

export default App
