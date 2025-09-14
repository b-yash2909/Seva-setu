import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'
import { corsHeaders } from '../_shared/cors.ts'

const supabaseUrl = Deno.env.get('SUPABASE_URL')!
const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!

const supabase = createClient(supabaseUrl, supabaseServiceKey)

// Auth middleware
async function verifyAuth(request) {
  const authHeader = request.headers.get('Authorization')
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return { error: 'No token provided', status: 401 }
  }

  const token = authHeader.split('Bearer ')[1]
  
  try {
    const { data: { user }, error } = await supabase.auth.getUser(token)
    if (error || !user) {
      return { error: 'Invalid token', status: 401 }
    }
    return { user }
  } catch (error) {
    return { error: 'Token verification failed', status: 401 }
  }
}

// Admin check middleware
async function requireAdmin(userId) {
  const { data, error } = await supabase
    .from('admins')
    .select('id')
    .eq('user_id', userId)
    .single()

  if (error || !data) {
    return { error: 'Admin access required', status: 403 }
  }
  return { isAdmin: true }
}

// Upload image to Supabase Storage
async function uploadImage(file, userId, issueId) {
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

  return { path: data.path, url: publicUrl }
}

serve(async (req) => {
  // Handle CORS
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  const url = new URL(req.url)
  const path = url.pathname
  const method = req.method

  try {
    // Health check
    if (path === '/health' && method === 'GET') {
      return new Response(
        JSON.stringify({ status: 'OK', timestamp: new Date().toISOString() }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    // Sign up endpoint
    if (path === '/signup' && method === 'POST') {
      const { email, password } = await req.json()
      
      if (!email || !password) {
        return new Response(
          JSON.stringify({ error: 'Email and password are required' }),
          { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
      }

      const { data, error } = await supabase.auth.signUp({
        email,
        password,
      })

      if (error) {
        return new Response(
          JSON.stringify({ error: error.message }),
          { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
      }

      return new Response(
        JSON.stringify({ 
          message: 'User created successfully',
          user: data.user 
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    // Sign in endpoint
    if (path === '/signin' && method === 'POST') {
      const { email, password } = await req.json()
      
      if (!email || !password) {
        return new Response(
          JSON.stringify({ error: 'Email and password are required' }),
          { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
      }

      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      })

      if (error) {
        return new Response(
          JSON.stringify({ error: error.message }),
          { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
      }

      return new Response(
        JSON.stringify({ 
          user: data.user,
          session: data.session 
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    // Create issue endpoint
    if (path === '/api/issues' && method === 'POST') {
      const authResult = await verifyAuth(req)
      if (authResult.error) {
        return new Response(
          JSON.stringify({ error: authResult.error }),
          { status: authResult.status, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
      }

      const formData = await req.formData()
      const title = formData.get('title')
      const description = formData.get('description')
      const locationLat = formData.get('location_lat')
      const locationLng = formData.get('location_lng')
      const imageFile = formData.get('image')

      if (!title || !description) {
        return new Response(
          JSON.stringify({ error: 'Title and description are required' }),
          { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
      }

      const issueData = {
        title,
        description,
        location_lat: locationLat ? parseFloat(locationLat) : null,
        location_lng: locationLng ? parseFloat(locationLng) : null,
        author_id: authResult.user.id,
        status: 'open'
      }

      // Upload image if provided
      if (imageFile && imageFile.size > 0) {
        try {
          const uploadResult = await uploadImage(imageFile, authResult.user.id, 'temp')
          issueData.image_path = uploadResult.path
          issueData.image_url = uploadResult.url
        } catch (error) {
          return new Response(
            JSON.stringify({ error: 'Failed to upload image' }),
            { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
          )
        }
      }

      const { data, error } = await supabase
        .from('issues')
        .insert(issueData)
        .select()
        .single()

      if (error) {
        return new Response(
          JSON.stringify({ error: error.message }),
          { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
      }

      return new Response(
        JSON.stringify(data),
        { status: 201, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    // Get issues endpoint
    if (path === '/api/issues' && method === 'GET') {
      const authResult = await verifyAuth(req)
      if (authResult.error) {
        return new Response(
          JSON.stringify({ error: authResult.error }),
          { status: authResult.status, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
      }

      const url = new URL(req.url)
      const pageSize = parseInt(url.searchParams.get('pageSize')) || 20
      const offset = parseInt(url.searchParams.get('offset')) || 0

      // Check if user is admin
      const adminCheck = await requireAdmin(authResult.user.id)
      let query = supabase.from('issues').select('*')

      if (adminCheck.error) {
        // Regular user - only their own issues
        query = query.eq('author_id', authResult.user.id)
      }

      const { data, error } = await query
        .order('created_at', { ascending: false })
        .range(offset, offset + pageSize - 1)

      if (error) {
        return new Response(
          JSON.stringify({ error: error.message }),
          { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
      }

      return new Response(
        JSON.stringify(data),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    // Get single issue endpoint
    if (path.startsWith('/api/issues/') && method === 'GET') {
      const authResult = await verifyAuth(req)
      if (authResult.error) {
        return new Response(
          JSON.stringify({ error: authResult.error }),
          { status: authResult.status, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
      }

      const issueId = path.split('/')[3]
      
      const { data, error } = await supabase
        .from('issues')
        .select('*')
        .eq('id', issueId)
        .single()

      if (error) {
        return new Response(
          JSON.stringify({ error: 'Issue not found' }),
          { status: 404, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
      }

      // Check access permissions
      const adminCheck = await requireAdmin(authResult.user.id)
      if (adminCheck.error && data.author_id !== authResult.user.id) {
        return new Response(
          JSON.stringify({ error: 'Access denied' }),
          { status: 403, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
      }

      return new Response(
        JSON.stringify(data),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    // Update issue endpoint (admin only)
    if (path.startsWith('/api/issues/') && method === 'PATCH') {
      const authResult = await verifyAuth(req)
      if (authResult.error) {
        return new Response(
          JSON.stringify({ error: authResult.error }),
          { status: authResult.status, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
      }

      const adminCheck = await requireAdmin(authResult.user.id)
      if (adminCheck.error) {
        return new Response(
          JSON.stringify({ error: adminCheck.error }),
          { status: adminCheck.status, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
      }

      const issueId = path.split('/')[3]
      const { status, progress_report } = await req.json()

      const updateData = {}
      if (status) updateData.status = status
      if (progress_report !== undefined) updateData.progress_report = progress_report

      const { data, error } = await supabase
        .from('issues')
        .update(updateData)
        .eq('id', issueId)
        .select()
        .single()

      if (error) {
        return new Response(
          JSON.stringify({ error: error.message }),
          { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
      }

      return new Response(
        JSON.stringify(data),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    // Delete issue endpoint (admin only)
    if (path.startsWith('/api/issues/') && method === 'DELETE') {
      const authResult = await verifyAuth(req)
      if (authResult.error) {
        return new Response(
          JSON.stringify({ error: authResult.error }),
          { status: authResult.status, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
      }

      const adminCheck = await requireAdmin(authResult.user.id)
      if (adminCheck.error) {
        return new Response(
          JSON.stringify({ error: adminCheck.error }),
          { status: adminCheck.status, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
      }

      const issueId = path.split('/')[3]

      // Get issue to check for image
      const { data: issue, error: fetchError } = await supabase
        .from('issues')
        .select('image_path')
        .eq('id', issueId)
        .single()

      if (fetchError) {
        return new Response(
          JSON.stringify({ error: 'Issue not found' }),
          { status: 404, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
      }

      // Delete image from storage if exists
      if (issue.image_path) {
        await supabase.storage
          .from('issue-images')
          .remove([issue.image_path])
      }

      // Delete issue
      const { error } = await supabase
        .from('issues')
        .delete()
        .eq('id', issueId)

      if (error) {
        return new Response(
          JSON.stringify({ error: error.message }),
          { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
      }

      return new Response(
        JSON.stringify({ message: 'Issue deleted successfully' }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    // 404 for unmatched routes
    return new Response(
      JSON.stringify({ error: 'Not found' }),
      { status: 404, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )

  } catch (error) {
    console.error('Function error:', error)
    return new Response(
      JSON.stringify({ error: 'Internal server error' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  }
})