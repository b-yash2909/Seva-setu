import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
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
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    // Basic validation
    if (!formData.title.trim() || !formData.description.trim()) {
      alert('Please fill in all required fields')
      return
    }
    
    if (formData.title.length < 5) {
      alert('Title must be at least 5 characters long')
      return
    }
    
    if (formData.description.length < 10) {
      alert('Description must be at least 10 characters long')
      return
    }
    
    setLoading(true)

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
      
      alert(`Issue reported successfully! Issue ID: ${newIssue.id}`)
      navigate('/')
    } catch (error) {
      console.error('Failed to create issue:', error)
      alert('Failed to create issue. Please try again.')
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
    }
  }

  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      alert('Geolocation is not supported by this browser')
      return
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setFormData(prev => ({
          ...prev,
          location_lat: position.coords.latitude.toString(),
          location_lng: position.coords.longitude.toString()
        }))
        alert('Location detected and filled in!')
      },
      (error) => {
        alert('Unable to get your location. Please enter coordinates manually.')
        console.error('Geolocation error:', error)
      }
    )
  }

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <button
          onClick={() => navigate('/')}
          className="text-indigo-600 hover:text-indigo-500 mb-4"
        >
          ← Back to Home
        </button>
        <h1 className="text-3xl font-bold text-gray-900">Report New Issue</h1>
        <p className="text-gray-600 mt-2">Help improve your community by reporting civic issues</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="title" className="block text-sm font-medium text-gray-700">
            Issue Title *
          </label>
          <input
            type="text"
            id="title"
            name="title"
            required
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            placeholder="Brief description of the issue"
            value={formData.title}
            onChange={handleInputChange}
          />
        </div>

        <div>
          <label htmlFor="description" className="block text-sm font-medium text-gray-700">
            Description *
          </label>
          <textarea
            id="description"
            name="description"
            required
            rows={4}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            placeholder="Detailed description of the issue"
            value={formData.description}
            onChange={handleInputChange}
          />
        </div>

        <div>
          <div className="flex justify-between items-center mb-2">
            <label className="block text-sm font-medium text-gray-700">
              Location (Optional)
            </label>
            <button
              type="button"
              onClick={getCurrentLocation}
              className="text-sm bg-blue-100 text-blue-700 px-3 py-1 rounded hover:bg-blue-200"
            >
              📍 Get Current Location
            </button>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="location_lat" className="block text-xs text-gray-500">
                Latitude
              </label>
              <input
                type="number"
                id="location_lat"
                name="location_lat"
                step="any"
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                placeholder="40.7128"
                value={formData.location_lat}
                onChange={handleInputChange}
              />
            </div>
            <div>
              <label htmlFor="location_lng" className="block text-xs text-gray-500">
                Longitude
              </label>
              <input
                type="number"
                id="location_lng"
                name="location_lng"
                step="any"
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                placeholder="-74.0060"
                value={formData.location_lng}
                onChange={handleInputChange}
              />
            </div>
          </div>
        </div>

        <div>
          <label htmlFor="image" className="block text-sm font-medium text-gray-700">
            Image (Optional)
          </label>
          <input
            type="file"
            id="image"
            name="image"
            accept="image/*"
            className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
            onChange={handleImageChange}
          />
          {imageFile && (
            <p className="mt-2 text-sm text-gray-600">Selected: {imageFile.name}</p>
          )}
        </div>

        <div className="flex justify-end space-x-3">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 disabled:opacity-50"
          >
            {loading ? 'Submitting...' : 'Submit Issue'}
          </button>
        </div>
      </form>
    </div>
  )
}
