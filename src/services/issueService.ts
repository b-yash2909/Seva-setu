import { supabase, type CreateIssueData, type UpdateIssueData, type PaginationParams, type AuthResponse, type Issue } from '../supabaseClient'

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:54321/functions/v1'

// Auth service functions
export const authService = {
  async signup(email: string, password: string): Promise<AuthResponse> {
    const response = await fetch(`${API_BASE_URL}/signup`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password }),
    })

    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.error || 'Signup failed')
    }

    return response.json()
  },

  async signin(email: string, password: string): Promise<AuthResponse> {
    const response = await fetch(`${API_BASE_URL}/signin`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password }),
    })

    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.error || 'Signin failed')
    }

    const data = await response.json()
    
    // Set session in Supabase client
    if (data.session) {
      await supabase.auth.setSession(data.session)
    }

    return data
  },

  async signout(): Promise<void> {
    await supabase.auth.signOut()
  },

  async getCurrentUser() {
    const { data: { user } } = await supabase.auth.getUser()
    return user
  },

  async getCurrentSession() {
    const { data: { session } } = await supabase.auth.getSession()
    return session
  },

  async isAdmin(userId: string): Promise<boolean> {
    const { data, error } = await supabase
      .from('admins')
      .select('id')
      .eq('user_id', userId)
      .single()

    return !error && !!data
  }
}

// Issue service functions
export const issueService = {
  async createIssue(issueData: CreateIssueData): Promise<Issue> {
    const session = await supabase.auth.getSession()
    if (!session.data.session) {
      throw new Error('Not authenticated')
    }

    const formData = new FormData()
    formData.append('title', issueData.title)
    formData.append('description', issueData.description)
    
    if (issueData.location) {
      formData.append('location_lat', issueData.location.lat.toString())
      formData.append('location_lng', issueData.location.lng.toString())
    }
    
    if (issueData.imageFile) {
      formData.append('image', issueData.imageFile)
    }

    const response = await fetch(`${API_BASE_URL}/api/issues`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${session.data.session.access_token}`,
      },
      body: formData,
    })

    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.error || 'Failed to create issue')
    }

    return response.json()
  },

  async listIssues(params: PaginationParams = {}): Promise<Issue[]> {
    const session = await supabase.auth.getSession()
    if (!session.data.session) {
      throw new Error('Not authenticated')
    }

    const searchParams = new URLSearchParams()
    if (params.pageSize) searchParams.append('pageSize', params.pageSize.toString())
    if (params.offset) searchParams.append('offset', params.offset.toString())

    const response = await fetch(`${API_BASE_URL}/api/issues?${searchParams}`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${session.data.session.access_token}`,
        'Content-Type': 'application/json',
      },
    })

    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.error || 'Failed to fetch issues')
    }

    return response.json()
  },

  async getIssue(id: string): Promise<Issue> {
    const session = await supabase.auth.getSession()
    if (!session.data.session) {
      throw new Error('Not authenticated')
    }

    const response = await fetch(`${API_BASE_URL}/api/issues/${id}`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${session.data.session.access_token}`,
        'Content-Type': 'application/json',
      },
    })

    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.error || 'Failed to fetch issue')
    }

    return response.json()
  },

  async updateIssue(id: string, updateData: UpdateIssueData): Promise<Issue> {
    const session = await supabase.auth.getSession()
    if (!session.data.session) {
      throw new Error('Not authenticated')
    }

    const response = await fetch(`${API_BASE_URL}/api/issues/${id}`, {
      method: 'PATCH',
      headers: {
        'Authorization': `Bearer ${session.data.session.access_token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(updateData),
    })

    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.error || 'Failed to update issue')
    }

    return response.json()
  },

  async deleteIssue(id: string): Promise<void> {
    const session = await supabase.auth.getSession()
    if (!session.data.session) {
      throw new Error('Not authenticated')
    }

    const response = await fetch(`${API_BASE_URL}/api/issues/${id}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${session.data.session.access_token}`,
        'Content-Type': 'application/json',
      },
    })

    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.error || 'Failed to delete issue')
    }
  },

  // Direct Supabase queries for real-time updates
  async subscribeToIssues(callback: (issues: Issue[]) => void) {
    const session = await supabase.auth.getSession()
    if (!session.data.session) {
      throw new Error('Not authenticated')
    }

    const userId = session.data.session.user.id
    const isAdmin = await authService.isAdmin(userId)

    let query = supabase
      .from('issues')
      .select('*')
      .order('created_at', { ascending: false })

    if (!isAdmin) {
      query = query.eq('author_id', userId)
    }

    return query.on('*', (payload) => {
      // Fetch fresh data when changes occur
      this.listIssues().then(callback).catch(console.error)
    }).subscribe()
  },

  async uploadImage(file: File, userId: string, issueId: string): Promise<string> {
    const fileName = `${userId}/${issueId}/${Date.now()}_${file.name}`
    
    const { data, error } = await supabase.storage
      .from('issue-images')
      .upload(fileName, file)

    if (error) {
      throw new Error(`Upload failed: ${error.message}`)
    }

    const { data: { publicUrl } } = supabase.storage
      .from('issue-images')
      .getPublicUrl(fileName)

    return publicUrl
  },

  async deleteImage(imagePath: string): Promise<void> {
    const { error } = await supabase.storage
      .from('issue-images')
      .remove([imagePath])

    if (error) {
      throw new Error(`Delete failed: ${error.message}`)
    }
  }
}

// Admin service functions
export const adminService = {
  async addAdmin(userId: string): Promise<void> {
    const { error } = await supabase
      .from('admins')
      .insert({ user_id: userId })

    if (error) {
      throw new Error(`Failed to add admin: ${error.message}`)
    }
  },

  async removeAdmin(userId: string): Promise<void> {
    const { error } = await supabase
      .from('admins')
      .delete()
      .eq('user_id', userId)

    if (error) {
      throw new Error(`Failed to remove admin: ${error.message}`)
    }
  },

  async listAdmins(): Promise<any[]> {
    const { data, error } = await supabase
      .from('admins')
      .select(`
        id,
        user_id,
        created_at,
        users:user_id (
          id,
          email,
          created_at
        )
      `)

    if (error) {
      throw new Error(`Failed to fetch admins: ${error.message}`)
    }

    return data || []
  }
}

// Export all services
export default {
  auth: authService,
  issues: issueService,
  admin: adminService
}
