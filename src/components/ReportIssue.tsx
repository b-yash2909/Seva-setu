import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Label } from './ui/label'
import { Textarea } from './ui/textarea'
import { Badge } from './ui/badge'
import { Alert, AlertDescription } from './ui/alert'
import { 
  ArrowLeft, 
  MapPin, 
  Camera, 
  Upload, 
  CheckCircle,
  AlertCircle,
  X
} from 'lucide-react'
import { mockIssueService, type User } from '../services/mockService'

interface ReportIssueProps {
  user: User
}

export default function ReportIssue({ user }: ReportIssueProps) {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    location_lat: '',
    location_lng: '',
  })
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setSuccess('')
    
    // Basic validation
    if (!formData.title.trim() || !formData.description.trim()) {
      setError('Please fill in all required fields')
      setLoading(false)
      return
    }
    
    if (formData.title.length < 5) {
      setError('Title must be at least 5 characters long')
      setLoading(false)
      return
    }
    
    if (formData.description.length < 10) {
      setError('Description must be at least 10 characters long')
      setLoading(false)
      return
    }

    try {
      const newIssue = await mockIssueService.createIssue({
        title: formData.title,
        description: formData.description,
        location: formData.location_lat && formData.location_lng ? {
          lat: parseFloat(formData.location_lat),
          lng: parseFloat(formData.location_lng)
        } : undefined,
        imageFile: imageFile || undefined
      })
      
      setSuccess(`Issue reported successfully! Issue ID: ${newIssue.id}`)
      
      // Reset form
      setFormData({
        title: '',
        description: '',
        location_lat: '',
        location_lng: '',
      })
      setImageFile(null)
      setImagePreview(null)
      
      // Navigate back after a short delay
      setTimeout(() => {
        navigate('/')
      }, 2000)
      
    } catch (error) {
      console.error('Failed to create issue:', error)
      setError('Failed to create issue. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setImageFile(file)
      const reader = new FileReader()
      reader.onload = (e) => {
        setImagePreview(e.target?.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const removeImage = () => {
    setImageFile(null)
    setImagePreview(null)
  }

  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by this browser')
      return
    }

    setError('')
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setFormData(prev => ({
          ...prev,
          location_lat: position.coords.latitude.toString(),
          location_lng: position.coords.longitude.toString()
        }))
        setSuccess('Location detected and filled in!')
      },
      (error) => {
        setError('Unable to get your location. Please enter coordinates manually.')
        console.error('Geolocation error:', error)
      }
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center h-16 space-x-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate('/')}
              className="flex items-center space-x-2"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </Button>
            <div>
              <h1 className="text-xl font-bold text-gray-900">Report New Issue</h1>
              <p className="text-sm text-gray-500">Help improve your community</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <AlertCircle className="w-6 h-6 text-blue-600" />
              <span>Issue Details</span>
            </CardTitle>
            <CardDescription>
              Provide detailed information about the issue you've encountered. The more information you provide, the better we can help resolve it.
            </CardDescription>
          </CardHeader>
          
          <CardContent>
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

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Title */}
              <div className="space-y-2">
                <Label htmlFor="title" className="text-sm font-medium">
                  Issue Title *
                </Label>
                <Input
                  id="title"
                  name="title"
                  placeholder="Brief description of the issue"
                  value={formData.title}
                  onChange={handleInputChange}
                  className="h-11"
                  required
                />
                <p className="text-xs text-gray-500">
                  Be specific and concise. Example: "Broken streetlight on Main Street"
                </p>
              </div>

              {/* Description */}
              <div className="space-y-2">
                <Label htmlFor="description" className="text-sm font-medium">
                  Description *
                </Label>
                <Textarea
                  id="description"
                  name="description"
                  rows={4}
                  placeholder="Provide detailed information about the issue..."
                  value={formData.description}
                  onChange={handleInputChange}
                  className="resize-none"
                  required
                />
                <p className="text-xs text-gray-500">
                  Include details like when you noticed it, how it affects the community, etc.
                </p>
              </div>

              {/* Location */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label className="text-sm font-medium">Location (Optional)</Label>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={getCurrentLocation}
                    className="flex items-center space-x-2"
                  >
                    <MapPin className="w-4 h-4" />
                    <span>Get Current Location</span>
                  </Button>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="location_lat" className="text-xs text-gray-500">
                      Latitude
                    </Label>
                    <Input
                      id="location_lat"
                      name="location_lat"
                      type="number"
                      step="any"
                      placeholder="40.7128"
                      value={formData.location_lat}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="location_lng" className="text-xs text-gray-500">
                      Longitude
                    </Label>
                    <Input
                      id="location_lng"
                      name="location_lng"
                      type="number"
                      step="any"
                      placeholder="-74.0060"
                      value={formData.location_lng}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>
              </div>

              {/* Image Upload */}
              <div className="space-y-4">
                <Label className="text-sm font-medium">Photo Evidence (Optional)</Label>
                
                {!imagePreview ? (
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-gray-400 transition-colors">
                    <div className="space-y-2">
                      <Camera className="w-8 h-8 text-gray-400 mx-auto" />
                      <div>
                        <Label htmlFor="image" className="cursor-pointer">
                          <span className="text-sm font-medium text-blue-600 hover:text-blue-500">
                            Click to upload
                          </span>
                          <span className="text-sm text-gray-500"> or drag and drop</span>
                        </Label>
                        <Input
                          id="image"
                          name="image"
                          type="file"
                          accept="image/*"
                          onChange={handleImageChange}
                          className="hidden"
                        />
                      </div>
                      <p className="text-xs text-gray-500">
                        PNG, JPG, GIF up to 10MB
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="relative">
                    <img
                      src={imagePreview}
                      alt="Preview"
                      className="w-full h-48 object-cover rounded-lg"
                    />
                    <Button
                      type="button"
                      variant="destructive"
                      size="sm"
                      onClick={removeImage}
                      className="absolute top-2 right-2"
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                )}
              </div>

              {/* Submit Buttons */}
              <div className="flex justify-end space-x-3 pt-6 border-t">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => navigate('/')}
                  disabled={loading}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={loading}
                  className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700"
                >
                  {loading ? (
                    <div className="flex items-center space-x-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Submitting...</span>
                    </div>
                  ) : (
                    <div className="flex items-center space-x-2">
                      <Upload className="w-4 h-4" />
                      <span>Submit Issue</span>
                    </div>
                  )}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Tips Card */}
        <Card className="mt-6 bg-blue-50 border-blue-200">
          <CardContent className="pt-6">
            <h3 className="font-semibold text-blue-900 mb-3">Tips for Better Reports</h3>
            <div className="grid md:grid-cols-2 gap-4 text-sm text-blue-800">
              <div className="space-y-2">
                <p>• Be specific about the location</p>
                <p>• Include photos when possible</p>
                <p>• Describe the impact on the community</p>
              </div>
              <div className="space-y-2">
                <p>• Mention when you first noticed the issue</p>
                <p>• Provide contact information if needed</p>
                <p>• Check back for updates on your report</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}