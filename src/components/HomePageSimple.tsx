import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { mockIssueService, type Issue, type User } from '../services/mockService'

interface HomePageProps {
  user: User
}

export default function HomePage({ user }: HomePageProps) {
  const [issues, setIssues] = useState<Issue[]>([])
  const [loading, setLoading] = useState(true)
  const [votedIssues, setVotedIssues] = useState<Set<string>>(new Set())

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

  const handleVote = (issueId: string) => {
    if (votedIssues.has(issueId)) {
      alert('You have already voted on this issue!')
      return
    }
    
    setVotedIssues(prev => new Set([...prev, issueId]))
    alert('Thank you for voting! Your vote has been recorded.')
  }

  const handleShare = (issue: Issue) => {
    const shareText = `Check out this civic issue: ${issue.title}\n\n${issue.description}\n\nReported via Civic Issue Reporter`
    if (navigator.share) {
      navigator.share({
        title: issue.title,
        text: shareText,
        url: window.location.href
      })
    } else {
      navigator.clipboard.writeText(shareText)
      alert('Issue details copied to clipboard!')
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
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Welcome, {user.email}
          </h1>
          <p className="text-gray-600">
            {user.isAdmin ? 'Manage all civic issues' : 'Track your reported issues'}
          </p>
        </div>
        <div className="flex space-x-3">
          <button
            onClick={loadIssues}
            className="bg-gray-600 text-white px-4 py-2 rounded-md hover:bg-gray-700"
          >
            🔄 Refresh
          </button>
          <Link
            to="/report"
            className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700"
          >
            📝 Report New Issue
          </Link>
        </div>
      </div>

      {user.isAdmin && (
        <div className="mb-6">
          <Link
            to="/admin"
            className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700"
          >
            Admin Dashboard
          </Link>
        </div>
      )}

      <div className="grid gap-6">
        {issues.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No issues found</p>
            <Link
              to="/report"
              className="text-indigo-600 hover:text-indigo-500 mt-2 inline-block"
            >
              Report the first issue
            </Link>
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
                
                <div className="flex space-x-2">
                  {!user.isAdmin && (
                    <button
                      onClick={() => handleVote(issue.id)}
                      disabled={votedIssues.has(issue.id)}
                      className={`px-3 py-1 rounded text-sm ${
                        votedIssues.has(issue.id)
                          ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                          : 'bg-blue-600 text-white hover:bg-blue-700'
                      }`}
                    >
                      {votedIssues.has(issue.id) ? '✓ Voted' : 'Vote'}
                    </button>
                  )}
                  
                  <button
                    onClick={() => handleShare(issue)}
                    className="px-3 py-1 bg-green-600 text-white rounded text-sm hover:bg-green-700"
                  >
                    Share
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
