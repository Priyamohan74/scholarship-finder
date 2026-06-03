import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { AuthProvider, useAuth } from './context/AuthContext'

import Landing       from './pages/Landing'
import Login         from './pages/Login'
import Register      from './pages/Register'
import Dashboard     from './pages/Dashboard'
import Scholarships  from './pages/Scholarships'
import ScholarshipDetail from './pages/ScholarshipDetail'
import Recommendations from './pages/Recommendations'
import Resume        from './pages/Resume'
import Profile       from './pages/Profile'
import Chatbot       from './pages/Chatbot'
import Applications  from './pages/Applications'
import Layout        from './components/Layout'

function PrivateRoute({ children }) {
  const { token, loading } = useAuth()
  if (loading) return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="animate-spin w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full" />
    </div>
  )
  return token ? children : <Navigate to="/login" replace />
}

function PublicRoute({ children }) {
  const { token } = useAuth()
  return token ? <Navigate to="/dashboard" replace /> : children
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Toaster position="top-right" toastOptions={{ duration: 3000, style: { borderRadius: '12px', fontFamily: 'Plus Jakarta Sans' } }} />
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login"    element={<PublicRoute><Login /></PublicRoute>} />
          <Route path="/register" element={<PublicRoute><Register /></PublicRoute>} />

          <Route element={<PrivateRoute><Layout /></PrivateRoute>}>
            <Route path="/dashboard"      element={<Dashboard />} />
            <Route path="/scholarships"   element={<Scholarships />} />
            <Route path="/scholarships/:id" element={<ScholarshipDetail />} />
            <Route path="/recommendations" element={<Recommendations />} />
            <Route path="/resume"         element={<Resume />} />
            <Route path="/profile"        element={<Profile />} />
            <Route path="/chatbot"        element={<Chatbot />} />
            <Route path="/applications"   element={<Applications />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}
