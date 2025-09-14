import { useState, useEffect } from 'react'
import { mockIssueService, type Issue, type User } from '../services/mockService'

interface AdminDashboardProps {
  user: User
}

export default function AdminDashboard({ user }: AdminDashboardProps) {
  const [issues, setIssues] = useState<Issue[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedIssue, setSelectedIssue] = useState<Issue | null>(null)
  const [updateForm, setUpdateForm] = useState({
    status: '',
    progress_report: ''
  })

  useEffect(() => {
    loadIssues()
  }, [])

  const loadIssues = async () => {
    try {
      const data = await mockIssueService.listIssues()
      setIssues(data)
    } catch (error) {
      console.error('Failed to load issues:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleUpdateIssue = async (issueId: string) => {
    if (!updateForm.status) {
      alert('Please select a status')
      return
    }
    
    try {
      await mockIssueService.updateIssue(issueId, {
        status: updateForm.status as any,
        progress_report: updateForm.progress_report
      })
      
      await loadIssues() // Reload issues
      setSelectedIssue(null)
      setUpdateForm({ status: '', progress_report: '' })
      alert('Issue updated successfully!')
    } catch (error) {
      console.error('Failed to update issue:', error)
      alert('Failed to update issue. Please try again.')
    }
  }

  const handleQuickStatusUpdate = async (issueId: string, status: string) => {
    try {
      await mockIssueService.updateIssue(issueId, {
        status: status as any
      })
      
      await loadIssues() // Reload issues
      alert(`Issue status updated to ${status.replace('_', ' ')}`)
    } catch (error) {
      console.error('Failed to update issue:', error)
      alert('Failed to update issue. Please try again.')
    }
  }

  const handleDeleteIssue = async (issueId: string) => {
    if (confirm('Are you sure you want to delete this issue?')) {
      try {
        await mockIssueService.deleteIssue(issueId)
        await loadIssues() // Reload issues
        alert('Issue deleted successfully!')
      } catch (error) {
        console.error('Failed to delete issue:', error)
        alert('Failed to delete issue. Please try again.')
      }
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open': return 'bg-red-100 text-red-800'
      case 'in_progress': return 'bg-yellow-100 text-yellow-800'
      case 'resolved': return 'bg-green-100 text-green-800'
      case 'closed': return 'bg-gray-100 text-gray-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center">Loading issues...</div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
            <p className="text-gray-600">Manage all civic issues</p>
          </div>
          <button
            onClick={loadIssues}
            className="bg-gray-600 text-white px-4 py-2 rounded-md hover:bg-gray-700"
          >
            🔄 Refresh
          </button>
        </div>
      </div>

      <div className="grid gap-6">
        {issues.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No issues found</p>
          </div>
        ) : (
          issues.map((issue) => (
            <div key={issue.id} className="bg-white rounded-lg shadow p-6">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-semibold text-gray-900">
                  {issue.title}
                </h3>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(issue.status)}`}>
                  {issue.status.replace('_', ' ')}
                </span>
              </div>
              
              <p className="text-gray-600 mb-4">{issue.description}</p>
              
              {issue.image_url && (
                <div className="mb-4">
                  <img
                    src={issue.image_url}
                    alt="Issue"
                    className="w-full h-48 object-cover rounded-md"
                  />
                </div>
              )}
              
              {issue.location_lat && issue.location_lng && (
                <p className="text-sm text-gray-500 mb-2">
                  📍 Location: {issue.location_lat.toFixed(4)}, {issue.location_lng.toFixed(4)}
                </p>
              )}
              
              {issue.progress_report && (
                <div className="bg-blue-50 p-3 rounded-md mb-4">
                  <h4 className="font-medium text-blue-900 mb-1">Progress Update:</h4>
                  <p className="text-blue-800 text-sm">{issue.progress_report}</p>
                </div>
              )}
              
              <div className="flex justify-between items-center">
                <div className="text-sm text-gray-500">
                  <span>Reported: {new Date(issue.created_at).toLocaleDateString()}</span>
                  <span className="ml-4">ID: {issue.id}</span>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => {
                      setSelectedIssue(issue)
                      setUpdateForm({
                        status: issue.status,
                        progress_report: issue.progress_report || ''
                      })
                    }}
                    className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700"
                  >
                    ✏️ Edit
                  </button>
                  
                  {issue.status !== 'in_progress' && (
                    <button
                      onClick={() => handleQuickStatusUpdate(issue.id, 'in_progress')}
                      className="bg-yellow-600 text-white px-3 py-1 rounded text-sm hover:bg-yellow-700"
                    >
                      🔄 Start
                    </button>
                  )}
                  
                  {issue.status !== 'resolved' && (
                    <button
                      onClick={() => handleQuickStatusUpdate(issue.id, 'resolved')}
                      className="bg-green-600 text-white px-3 py-1 rounded text-sm hover:bg-green-700"
                    >
                      ✅ Resolve
                    </button>
                  )}
                  
                  {issue.status !== 'closed' && (
                    <button
                      onClick={() => handleQuickStatusUpdate(issue.id, 'closed')}
                      className="bg-gray-600 text-white px-3 py-1 rounded text-sm hover:bg-gray-700"
                    >
                      🔒 Close
                    </button>
                  )}
                  
                  <button
                    onClick={() => handleDeleteIssue(issue.id)}
                    className="bg-red-600 text-white px-3 py-1 rounded text-sm hover:bg-red-700"
                  >
                    🗑️ Delete
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Update Modal */}
      {selectedIssue && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h3 className="text-lg font-semibold mb-4">Update Issue</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Status
                </label>
                <select
                  value={updateForm.status}
                  onChange={(e) => setUpdateForm(prev => ({ ...prev, status: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                >
                  <option value="open">Open</option>
                  <option value="in_progress">In Progress</option>
                  <option value="resolved">Resolved</option>
                  <option value="closed">Closed</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Progress Report
                </label>
                <textarea
                  value={updateForm.progress_report}
                  onChange={(e) => setUpdateForm(prev => ({ ...prev, progress_report: e.target.value }))}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                  placeholder="Update on progress..."
                />
              </div>
            </div>
            
            <div className="flex justify-end space-x-3 mt-6">
              <button
                onClick={() => setSelectedIssue(null)}
                className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={() => handleUpdateIssue(selectedIssue.id)}
                className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
              >
                Update
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
