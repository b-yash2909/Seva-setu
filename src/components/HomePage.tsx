import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card'
import { Button } from './ui/button'
import { Badge } from './ui/badge'
import { Avatar, AvatarFallback } from './ui/avatar'
import { Separator } from './ui/separator'
import { 
  Plus, 
  MapPin, 
  Calendar, 
  ThumbsUp, 
  Share2, 
  RefreshCw, 
  Shield,
  AlertCircle,
  Clock,
  CheckCircle,
  XCircle,
  Image as ImageIcon,
  User as UserIcon
} from 'lucide-react'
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

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'open': return <AlertCircle className="w-4 h-4 text-red-500" />
      case 'in_progress': return <Clock className="w-4 h-4 text-yellow-500" />
      case 'resolved': return <CheckCircle className="w-4 h-4 text-green-500" />
      case 'closed': return <XCircle className="w-4 h-4 text-gray-500" />
      default: return <AlertCircle className="w-4 h-4 text-gray-500" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open': return 'bg-red-100 text-red-800 border-red-200'
      case 'in_progress': return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      case 'resolved': return 'bg-green-100 text-green-800 border-green-200'
      case 'closed': return 'bg-gray-100 text-gray-800 border-gray-200'
      default: return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  const getInitials = (email: string) => {
    return email.split('@')[0].substring(0, 2).toUpperCase()
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-gray-600">Loading issues...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Civic Reporter</h1>
                <p className="text-sm text-gray-500">
                  {user.isAdmin ? 'Admin Dashboard' : 'Community Issues'}
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Avatar className="w-8 h-8">
                  <AvatarFallback className="bg-blue-100 text-blue-600 text-sm">
                    {getInitials(user.email)}
                  </AvatarFallback>
                </Avatar>
                <div className="text-sm">
                  <p className="font-medium text-gray-900">{user.email}</p>
                  {user.isAdmin && (
                    <Badge variant="secondary" className="bg-blue-100 text-blue-800 text-xs">
                      Admin
                    </Badge>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">
                {user.isAdmin ? 'Manage Community Issues' : 'Community Issues'}
              </h2>
              <p className="text-gray-600 mt-2">
                {user.isAdmin 
                  ? 'Oversee and manage all reported civic issues' 
                  : 'Stay informed about issues in your community'
                }
              </p>
            </div>
            <div className="flex space-x-3">
              <Button
                variant="outline"
                onClick={loadIssues}
                className="flex items-center space-x-2"
              >
                <RefreshCw className="w-4 h-4" />
                <span>Refresh</span>
              </Button>
              <Link to="/report">
                <Button className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 flex items-center space-x-2">
                  <Plus className="w-4 h-4" />
                  <span>Report Issue</span>
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Admin Quick Access */}
        {user.isAdmin && (
          <Card className="mb-6 bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Shield className="w-6 h-6 text-blue-600" />
                  <div>
                    <h3 className="font-semibold text-blue-900">Admin Tools</h3>
                    <p className="text-sm text-blue-700">Access advanced management features</p>
                  </div>
                </div>
                <Link to="/admin">
                  <Button variant="outline" className="border-blue-300 text-blue-700 hover:bg-blue-100">
                    Admin Dashboard
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Issues Grid */}
        {issues.length === 0 ? (
          <Card className="text-center py-12">
            <CardContent>
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <AlertCircle className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No Issues Found</h3>
              <p className="text-gray-600 mb-6">
                {user.isAdmin 
                  ? 'No issues have been reported yet.' 
                  : 'No issues have been reported in your area yet.'
                }
              </p>
              <Link to="/report">
                <Button className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700">
                  <Plus className="w-4 h-4 mr-2" />
                  Report the First Issue
                </Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {issues.map((issue) => (
              <Card key={issue.id} className="hover:shadow-lg transition-shadow duration-200">
                <CardHeader className="pb-3">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <CardTitle className="text-lg line-clamp-2">{issue.title}</CardTitle>
                      <CardDescription className="mt-1 line-clamp-2">
                        {issue.description}
                      </CardDescription>
                    </div>
                    <Badge className={`ml-2 ${getStatusColor(issue.status)}`}>
                      <div className="flex items-center space-x-1">
                        {getStatusIcon(issue.status)}
                        <span className="capitalize">{issue.status.replace('_', ' ')}</span>
                      </div>
                    </Badge>
                  </div>
                </CardHeader>

                <CardContent className="space-y-4">
                  {/* Image */}
                  {issue.image_url && (
                    <div className="relative">
                      <img
                        src={issue.image_url}
                        alt="Issue"
                        className="w-full h-48 object-cover rounded-lg"
                      />
                      <div className="absolute top-2 right-2 bg-black/50 text-white px-2 py-1 rounded text-xs">
                        <ImageIcon className="w-3 h-3 inline mr-1" />
                        Photo
                      </div>
                    </div>
                  )}

                  {/* Location */}
                  {issue.location_lat && issue.location_lng && (
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <MapPin className="w-4 h-4" />
                      <span>
                        {issue.location_lat.toFixed(4)}, {issue.location_lng.toFixed(4)}
                      </span>
                    </div>
                  )}

                  {/* Progress Report */}
                  {issue.progress_report && (
                    <div className="bg-blue-50 p-3 rounded-lg border border-blue-200">
                      <h4 className="font-medium text-blue-900 mb-1 text-sm">Progress Update</h4>
                      <p className="text-blue-800 text-sm">{issue.progress_report}</p>
                    </div>
                  )}

                  <Separator />

                  {/* Footer */}
                  <div className="flex justify-between items-center">
                    <div className="flex items-center space-x-2 text-sm text-gray-500">
                      <Calendar className="w-4 h-4" />
                      <span>{new Date(issue.created_at).toLocaleDateString()}</span>
                    </div>
                    
                    <div className="flex space-x-2">
                      {!user.isAdmin && (
                        <Button
                          size="sm"
                          variant={votedIssues.has(issue.id) ? "secondary" : "outline"}
                          onClick={() => handleVote(issue.id)}
                          disabled={votedIssues.has(issue.id)}
                          className="h-8"
                        >
                          <ThumbsUp className="w-3 h-3 mr-1" />
                          {votedIssues.has(issue.id) ? 'Voted' : 'Vote'}
                        </Button>
                      )}
                      
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleShare(issue)}
                        className="h-8"
                      >
                        <Share2 className="w-3 h-3 mr-1" />
                        Share
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}