import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card'
import { Button } from './ui/button'
import { Badge } from './ui/badge'
import { Input } from './ui/input'
import { Label } from './ui/label'
import { Textarea } from './ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select'
import { Alert, AlertDescription } from './ui/alert'
import { Avatar, AvatarFallback } from './ui/avatar'
import { Separator } from './ui/separator'
import { 
  Shield, 
  RefreshCw, 
  Edit, 
  Trash2, 
  CheckCircle, 
  Clock, 
  AlertCircle, 
  XCircle,
  MapPin,
  Calendar,
  User as UserIcon,
  Image as ImageIcon,
  TrendingUp,
  Filter,
  Search
} from 'lucide-react'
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
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  useEffect(() => {
    loadIssues()
  }, [])

  const loadIssues = async () => {
    try {
      const data = await mockIssueService.listIssues()
      setIssues(data)
    } catch (error) {
      console.error('Failed to load issues:', error)
      setError('Failed to load issues')
    } finally {
      setLoading(false)
    }
  }

  const handleUpdateIssue = async (issueId: string) => {
    if (!updateForm.status) {
      setError('Please select a status')
      return
    }
    
    setError('')
    setSuccess('')
    
    try {
      await mockIssueService.updateIssue(issueId, {
        status: updateForm.status as any,
        progress_report: updateForm.progress_report
      })
      
      await loadIssues()
      setSelectedIssue(null)
      setUpdateForm({ status: '', progress_report: '' })
      setSuccess('Issue updated successfully!')
    } catch (error) {
      console.error('Failed to update issue:', error)
      setError('Failed to update issue. Please try again.')
    }
  }

  const handleQuickStatusUpdate = async (issueId: string, status: string) => {
    setError('')
    setSuccess('')
    
    try {
      await mockIssueService.updateIssue(issueId, {
        status: status as any
      })
      
      await loadIssues()
      setSuccess(`Issue status updated to ${status.replace('_', ' ')}`)
    } catch (error) {
      console.error('Failed to update issue:', error)
      setError('Failed to update issue. Please try again.')
    }
  }

  const handleDeleteIssue = async (issueId: string) => {
    if (confirm('Are you sure you want to delete this issue?')) {
      setError('')
      setSuccess('')
      
      try {
        await mockIssueService.deleteIssue(issueId)
        await loadIssues()
        setSuccess('Issue deleted successfully!')
      } catch (error) {
        console.error('Failed to delete issue:', error)
        setError('Failed to delete issue. Please try again.')
      }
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

  // Filter issues based on search and status
  const filteredIssues = issues.filter(issue => {
    const matchesSearch = issue.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         issue.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || issue.status === statusFilter
    return matchesSearch && matchesStatus
  })

  // Statistics
  const stats = {
    total: issues.length,
    open: issues.filter(i => i.status === 'open').length,
    inProgress: issues.filter(i => i.status === 'in_progress').length,
    resolved: issues.filter(i => i.status === 'resolved').length,
    closed: issues.filter(i => i.status === 'closed').length
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-gray-600">Loading admin dashboard...</p>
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
                <h1 className="text-xl font-bold text-gray-900">Admin Dashboard</h1>
                <p className="text-sm text-gray-500">Manage community issues</p>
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
                  <Badge variant="secondary" className="bg-blue-100 text-blue-800 text-xs">
                    Admin
                  </Badge>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-8">
          <Card className="bg-gradient-to-r from-blue-50 to-blue-100 border-blue-200">
            <CardContent className="pt-6">
              <div className="flex items-center space-x-2">
                <TrendingUp className="w-5 h-5 text-blue-600" />
                <div>
                  <p className="text-2xl font-bold text-blue-900">{stats.total}</p>
                  <p className="text-sm text-blue-700">Total Issues</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-to-r from-red-50 to-red-100 border-red-200">
            <CardContent className="pt-6">
              <div className="flex items-center space-x-2">
                <AlertCircle className="w-5 h-5 text-red-600" />
                <div>
                  <p className="text-2xl font-bold text-red-900">{stats.open}</p>
                  <p className="text-sm text-red-700">Open</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-to-r from-yellow-50 to-yellow-100 border-yellow-200">
            <CardContent className="pt-6">
              <div className="flex items-center space-x-2">
                <Clock className="w-5 h-5 text-yellow-600" />
                <div>
                  <p className="text-2xl font-bold text-yellow-900">{stats.inProgress}</p>
                  <p className="text-sm text-yellow-700">In Progress</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-to-r from-green-50 to-green-100 border-green-200">
            <CardContent className="pt-6">
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <div>
                  <p className="text-2xl font-bold text-green-900">{stats.resolved}</p>
                  <p className="text-sm text-green-700">Resolved</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-to-r from-gray-50 to-gray-100 border-gray-200">
            <CardContent className="pt-6">
              <div className="flex items-center space-x-2">
                <XCircle className="w-5 h-5 text-gray-600" />
                <div>
                  <p className="text-2xl font-bold text-gray-900">{stats.closed}</p>
                  <p className="text-sm text-gray-700">Closed</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Controls */}
        <Card className="mb-6">
          <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search issues..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <div className="flex gap-2">
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-40">
                    <Filter className="w-4 h-4 mr-2" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="open">Open</SelectItem>
                    <SelectItem value="in_progress">In Progress</SelectItem>
                    <SelectItem value="resolved">Resolved</SelectItem>
                    <SelectItem value="closed">Closed</SelectItem>
                  </SelectContent>
                </Select>
                <Button
                  variant="outline"
                  onClick={loadIssues}
                  className="flex items-center space-x-2"
                >
                  <RefreshCw className="w-4 h-4" />
                  <span>Refresh</span>
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Alerts */}
        {error && (
          <Alert variant="destructive" className="mb-6">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {success && (
          <Alert className="mb-6 border-green-200 bg-green-50">
            <CheckCircle className="h-4 w-4 text-green-600" />
            <AlertDescription className="text-green-800">{success}</AlertDescription>
          </Alert>
        )}

        {/* Issues List */}
        {filteredIssues.length === 0 ? (
          <Card className="text-center py-12">
            <CardContent>
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <AlertCircle className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No Issues Found</h3>
              <p className="text-gray-600">
                {searchTerm || statusFilter !== 'all' 
                  ? 'No issues match your current filters.' 
                  : 'No issues have been reported yet.'
                }
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {filteredIssues.map((issue) => (
              <Card key={issue.id} className="hover:shadow-md transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="text-lg font-semibold text-gray-900">{issue.title}</h3>
                        <Badge className={getStatusColor(issue.status)}>
                          <div className="flex items-center space-x-1">
                            {getStatusIcon(issue.status)}
                            <span className="capitalize">{issue.status.replace('_', ' ')}</span>
                          </div>
                        </Badge>
                      </div>
                      <p className="text-gray-600 mb-3">{issue.description}</p>
                      
                      {/* Issue Details */}
                      <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-3">
                        {issue.location_lat && issue.location_lng && (
                          <div className="flex items-center space-x-1">
                            <MapPin className="w-4 h-4" />
                            <span>{issue.location_lat.toFixed(4)}, {issue.location_lng.toFixed(4)}</span>
                          </div>
                        )}
                        <div className="flex items-center space-x-1">
                          <Calendar className="w-4 h-4" />
                          <span>{new Date(issue.created_at).toLocaleDateString()}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <UserIcon className="w-4 h-4" />
                          <span>ID: {issue.id}</span>
                        </div>
                      </div>

                      {/* Image */}
                      {issue.image_url && (
                        <div className="mb-3">
                          <img
                            src={issue.image_url}
                            alt="Issue"
                            className="w-full max-w-md h-32 object-cover rounded-lg"
                          />
                        </div>
                      )}

                      {/* Progress Report */}
                      {issue.progress_report && (
                        <div className="bg-blue-50 p-3 rounded-lg border border-blue-200 mb-3">
                          <h4 className="font-medium text-blue-900 mb-1 text-sm">Progress Update</h4>
                          <p className="text-blue-800 text-sm">{issue.progress_report}</p>
                        </div>
                      )}
                    </div>
                  </div>

                  <Separator className="my-4" />

                  {/* Action Buttons */}
                  <div className="flex flex-wrap gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        setSelectedIssue(issue)
                        setUpdateForm({
                          status: issue.status,
                          progress_report: issue.progress_report || ''
                        })
                      }}
                      className="flex items-center space-x-1"
                    >
                      <Edit className="w-3 h-3" />
                      <span>Edit</span>
                    </Button>
                    
                    {issue.status !== 'in_progress' && (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleQuickStatusUpdate(issue.id, 'in_progress')}
                        className="flex items-center space-x-1 border-yellow-300 text-yellow-700 hover:bg-yellow-50"
                      >
                        <Clock className="w-3 h-3" />
                        <span>Start</span>
                      </Button>
                    )}
                    
                    {issue.status !== 'resolved' && (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleQuickStatusUpdate(issue.id, 'resolved')}
                        className="flex items-center space-x-1 border-green-300 text-green-700 hover:bg-green-50"
                      >
                        <CheckCircle className="w-3 h-3" />
                        <span>Resolve</span>
                      </Button>
                    )}
                    
                    {issue.status !== 'closed' && (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleQuickStatusUpdate(issue.id, 'closed')}
                        className="flex items-center space-x-1 border-gray-300 text-gray-700 hover:bg-gray-50"
                      >
                        <XCircle className="w-3 h-3" />
                        <span>Close</span>
                      </Button>
                    )}
                    
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => handleDeleteIssue(issue.id)}
                      className="flex items-center space-x-1"
                    >
                      <Trash2 className="w-3 h-3" />
                      <span>Delete</span>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Update Modal */}
      {selectedIssue && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle>Update Issue</CardTitle>
              <CardDescription>
                Update the status and progress for: {selectedIssue.title}
              </CardDescription>
            </CardHeader>
            
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Status</Label>
                <Select value={updateForm.status} onValueChange={(value) => setUpdateForm(prev => ({ ...prev, status: value }))}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="open">Open</SelectItem>
                    <SelectItem value="in_progress">In Progress</SelectItem>
                    <SelectItem value="resolved">Resolved</SelectItem>
                    <SelectItem value="closed">Closed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label>Progress Report</Label>
                <Textarea
                  value={updateForm.progress_report}
                  onChange={(e) => setUpdateForm(prev => ({ ...prev, progress_report: e.target.value }))}
                  rows={3}
                  placeholder="Update on progress..."
                />
              </div>
              
              <div className="flex justify-end space-x-3">
                <Button
                  variant="outline"
                  onClick={() => setSelectedIssue(null)}
                >
                  Cancel
                </Button>
                <Button
                  onClick={() => handleUpdateIssue(selectedIssue.id)}
                  className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700"
                >
                  Update
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}