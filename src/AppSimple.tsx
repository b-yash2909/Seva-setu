import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { mockAuthService, mockIssueService, type User, type Issue } from './services/mockService'
import LoginPage from './components/LoginPageSimple'
import HomePage from './components/HomePageSimple'
import ReportIssue from './components/ReportIssueSimple'
import AdminDashboard from './components/AdminDashboardSimple'
import './App.css'

function App() {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check if user is logged in
    const currentUser = mockAuthService.getCurrentUser()
    setUser(currentUser)
    setLoading(false)
  }, [])

  const handleLogin = async (email: string, password: string) => {
    try {
      const result = await mockAuthService.signin(email, password)
      setUser(result.user)
    } catch (error) {
      console.error('Login failed:', error)
      alert('Login failed. Try: admin@city.gov / password123 for admin or john@example.com / password123 for user')
    }
  }

  const handleSignup = async (email: string, password: string) => {
    try {
      const result = await mockAuthService.signup(email, password)
      setUser(result.user)
    } catch (error) {
      console.error('Signup failed:', error)
    }
  }

  const handleLogout = () => {
    mockAuthService.signout()
    setUser(null)
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Loading...</div>
      </div>
    )
  }

  if (!user) {
    return <LoginPage onLogin={handleLogin} onSignup={handleSignup} />
  }

  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <nav className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16">
              <div className="flex items-center">
                <h1 className="text-xl font-bold text-gray-900">
                  Civic Issue Reporter
                </h1>
              </div>
              <div className="flex items-center space-x-4">
                <span className="text-sm text-gray-700">
                  {user.email} {user.isAdmin && '(Admin)'}
                </span>
                <button
                  onClick={handleLogout}
                  className="bg-red-600 text-white px-4 py-2 rounded-md text-sm hover:bg-red-700"
                >
                  Logout
                </button>
              </div>
            </div>
          </div>
        </nav>

        <Routes>
          <Route path="/" element={<HomePage user={user} />} />
          <Route path="/report" element={<ReportIssue user={user} />} />
          {user.isAdmin && (
            <Route path="/admin" element={<AdminDashboard user={user} />} />
          )}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App
