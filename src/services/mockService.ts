// Mock service for presentation purposes
export interface Issue {
  id: string
  title: string
  description: string
  location_lat?: number
  location_lng?: number
  image_url?: string
  author_id: string
  status: 'open' | 'in_progress' | 'resolved' | 'closed'
  progress_report?: string
  created_at: string
  updated_at: string
}

export interface User {
  id: string
  email: string
  isAdmin?: boolean
}

// Mock data
const mockIssues: Issue[] = [
  {
    id: '1',
    title: 'Broken Streetlight on Main St',
    description: 'Streetlight has been out for 3 days, making the area unsafe at night',
    location_lat: 40.7128,
    location_lng: -74.0060,
    image_url: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400',
    author_id: 'user1',
    status: 'open',
    created_at: '2024-01-15T10:30:00Z',
    updated_at: '2024-01-15T10:30:00Z'
  },
  {
    id: '2',
    title: 'Pothole on Oak Avenue',
    description: 'Large pothole causing damage to vehicles',
    location_lat: 40.7589,
    location_lng: -73.9851,
    image_url: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400',
    author_id: 'user2',
    status: 'in_progress',
    progress_report: 'Work order created, contractor assigned',
    created_at: '2024-01-14T14:20:00Z',
    updated_at: '2024-01-16T09:15:00Z'
  },
  {
    id: '3',
    title: 'Garbage Collection Missed',
    description: 'Garbage wasn\'t collected on scheduled day',
    location_lat: 40.7505,
    location_lng: -73.9934,
    author_id: 'user1',
    status: 'resolved',
    progress_report: 'Garbage collected, schedule updated',
    created_at: '2024-01-13T08:00:00Z',
    updated_at: '2024-01-15T16:45:00Z'
  }
]

const mockUsers: User[] = [
  { id: 'user1', email: 'john@example.com', isAdmin: false },
  { id: 'user2', email: 'jane@example.com', isAdmin: false },
  { id: 'admin1', email: 'admin@city.gov', isAdmin: true }
]

// Mock current user (for demo)
let currentUser: User | null = null

export const mockAuthService = {
  async signup(email: string, password: string) {
    // Check if user already exists
    const existingUser = mockUsers.find(u => u.email === email)
    if (existingUser) {
      throw new Error('User already exists')
    }
    
    const newUser: User = {
      id: `user${Date.now()}`,
      email,
      isAdmin: false
    }
    mockUsers.push(newUser)
    currentUser = newUser
    return { user: newUser, session: { access_token: 'mock-token' } }
  },

  async signin(email: string, password: string) {
    // For demo purposes, accept any password for existing users
    const user = mockUsers.find(u => u.email === email)
    if (!user) {
      throw new Error('User not found. Try: admin@city.gov or john@example.com')
    }
    
    // Simple password check for demo
    if (password !== 'password123' && password !== 'admin123') {
      throw new Error('Invalid password. Try: password123')
    }
    
    currentUser = user
    return { user, session: { access_token: 'mock-token' } }
  },

  async signout() {
    currentUser = null
  },

  getCurrentUser() {
    return currentUser
  },

  async isAdmin(userId: string): Promise<boolean> {
    const user = mockUsers.find(u => u.id === userId)
    return user?.isAdmin || false
  }
}

export const mockIssueService = {
  async createIssue(issueData: {
    title: string
    description: string
    location?: { lat: number; lng: number }
    imageFile?: File
  }): Promise<Issue> {
    if (!currentUser) throw new Error('Not authenticated')

    const newIssue: Issue = {
      id: `issue${Date.now()}`,
      title: issueData.title,
      description: issueData.description,
      location_lat: issueData.location?.lat,
      location_lng: issueData.location?.lng,
      image_url: issueData.imageFile ? 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400' : undefined,
      author_id: currentUser.id,
      status: 'open',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    }

    mockIssues.unshift(newIssue)
    return newIssue
  },

  async listIssues(): Promise<Issue[]> {
    if (!currentUser) throw new Error('Not authenticated')

    // If admin, return all issues; otherwise return user's issues
    const isAdmin = await mockAuthService.isAdmin(currentUser.id)
    if (isAdmin) {
      return mockIssues
    }
    return mockIssues.filter(issue => issue.author_id === currentUser!.id)
  },

  async getIssue(id: string): Promise<Issue> {
    const issue = mockIssues.find(i => i.id === id)
    if (!issue) throw new Error('Issue not found')
    return issue
  },

  async updateIssue(id: string, updateData: {
    status?: 'open' | 'in_progress' | 'resolved' | 'closed'
    progress_report?: string
  }): Promise<Issue> {
    if (!currentUser) throw new Error('Not authenticated')
    
    const isAdmin = await mockAuthService.isAdmin(currentUser.id)
    if (!isAdmin) throw new Error('Admin access required')

    const issueIndex = mockIssues.findIndex(i => i.id === id)
    if (issueIndex === -1) throw new Error('Issue not found')

    mockIssues[issueIndex] = {
      ...mockIssues[issueIndex],
      ...updateData,
      updated_at: new Date().toISOString()
    }

    return mockIssues[issueIndex]
  },

  async deleteIssue(id: string): Promise<void> {
    if (!currentUser) throw new Error('Not authenticated')
    
    const isAdmin = await mockAuthService.isAdmin(currentUser.id)
    if (!isAdmin) throw new Error('Admin access required')

    const issueIndex = mockIssues.findIndex(i => i.id === id)
    if (issueIndex === -1) throw new Error('Issue not found')

    mockIssues.splice(issueIndex, 1)
  }
}

// Export default service
export default {
  auth: mockAuthService,
  issues: mockIssueService
}
