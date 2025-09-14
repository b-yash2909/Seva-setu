import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { mockAuthService, type User } from './services/mockService'
import LoginPage from './components/LoginPage'
import HomePage from './components/HomePage'
import ReportIssue from './components/ReportIssue'
import AdminDashboard from './components/AdminDashboard'
import { Toaster } from './components/ui/sonner'

function App() {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const checkUser = async () => {
      // Simulate checking for a session
      const storedUser = localStorage.getItem('demoUser')
      if (storedUser) {
        setUser(JSON.parse(storedUser))
      }
      setLoading(false)
    }
    checkUser()
  }, [])

  const handleLogin = async (email: string, password: string) => {
    try {
      const result = await mockAuthService.signin(email, password)
      if (result.user) {
        setUser(result.user)
        localStorage.setItem('demoUser', JSON.stringify(result.user))
      }
    } catch (error) {
      throw error
    }
  }

  const handleSignup = async (email: string, password: string) => {
    try {
      const result = await mockAuthService.signup(email, password)
      if (result.user) {
        setUser(result.user)
        localStorage.setItem('demoUser', JSON.stringify(result.user))
      }
    } catch (error) {
      throw error
    }
  }

  const handleLogout = () => {
    mockAuthService.signout()
    setUser(null)
    localStorage.removeItem('demoUser')
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-gray-600 text-lg">Loading Civic Reporter...</p>
        </div>
      </div>
    )
  }

  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Routes>
          <Route 
            path="/login" 
            element={
              user ? (
                <Navigate to="/" replace />
              ) : (
                <LoginPage 
                  onLogin={handleLogin} 
                  onSignup={handleSignup} 
                />
              )
            } 
          />
          
          <Route 
            path="/" 
            element={
              user ? (
                <HomePage user={user} />
              ) : (
                <Navigate to="/login" replace />
              )
            } 
          />
          
          <Route 
            path="/report" 
            element={
              user ? (
                <ReportIssue user={user} />
              ) : (
                <Navigate to="/login" replace />
              )
            } 
          />
          
          <Route 
            path="/admin" 
            element={
              user?.isAdmin ? (
                <AdminDashboard user={user} />
              ) : (
                <Navigate to="/" replace />
              )
            } 
          />
          
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        
        {/* Toast Notifications */}
        <Toaster position="top-right" />
      </div>
    </Router>
  )
}

export default App