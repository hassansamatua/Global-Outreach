'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import { Missionary, Project } from '@/lib/types'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Users, FolderOpen, Home, Plus, Edit, Trash2, LogOut, User, Book } from 'lucide-react'
import { MissionaryForm } from '@/components/admin/MissionaryForm'
import { ProjectForm } from '@/components/admin/ProjectForm'
import { HomeContentForm } from '@/components/admin/HomeContentForm'
import { AboutContentForm } from '@/components/admin/AboutContentForm'
import { HeaderFooterForm } from '@/components/admin/HeaderFooterForm'
import { TestButton } from '@/components/admin/TestButton'

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState<'missionaries' | 'projects' | 'home' | 'about' | 'header-footer' | 'add-missionary' | 'add-project' | 'edit-home'>('missionaries')
  const [missionaries, setMissionaries] = useState<Missionary[]>([])
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [user, setUser] = useState<any>(null)
  const [editingMissionary, setEditingMissionary] = useState<any>(null)
  const [editingProject, setEditingProject] = useState<any>(null)
  const [editingHomeContent, setEditingHomeContent] = useState<any>(null)
  const router = useRouter()

  useEffect(() => {
    checkAuth()
    fetchData()
  }, [])

  const checkAuth = async () => {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      router.push('/admin/login')
      return
    }
    
    // Check if admin
    const adminEmails = process.env.NEXT_PUBLIC_ADMIN_EMAILS?.split(',') || []
    const isAdmin = adminEmails.includes(user.email || '') || user.user_metadata?.role === 'admin'
    
    if (!isAdmin) {
      router.push('/admin/login')
      return
    }
    
    setUser(user)
  }

  const fetchData = async () => {
    setLoading(true)
    
    try {
      const [missionariesRes, projectsRes, homeContentRes] = await Promise.all([
        supabase.from('missionaries').select('*').order('created_at', { ascending: false }),
        supabase.from('projects').select('*').order('created_at', { ascending: false }),
        supabase.from('home_page').select('*').single()
      ])

      if (missionariesRes.data) setMissionaries(missionariesRes.data)
      if (projectsRes.data) setProjects(projectsRes.data)
      
      // Only set home content if it exists and has an ID
      if (homeContentRes.data && homeContentRes.data.id) {
        // Map about_text to about_description for form compatibility
        const mappedData = {
          ...homeContentRes.data,
          about_description: homeContentRes.data.about_text
        }
        setEditingHomeContent(mappedData)
        setActiveTab('edit-home')
      }
    } catch (error) {
      console.error('Error fetching data:', error)
      // Don't set editingHomeContent if there's an error (like no data found)
    } finally {
      setLoading(false)
    }
  }

  const handleSignOut = async () => {
    await supabase.auth.signOut()
    router.push('/admin/login')
  }

  const handleDelete = async (type: 'missionary' | 'project', id: string) => {
    const confirmDelete = window.confirm(`Are you sure you want to delete this ${type}?`)
    if (!confirmDelete) return

    try {
      const { error } = await supabase
        .from(type === 'missionary' ? 'missionaries' : 'projects')
        .delete()
        .eq('id', id)

      if (error) {
        alert('Error deleting item: ' + error.message)
      } else {
        await fetchData()
      }
    } catch (error) {
      alert('Error deleting item')
    }
  }

  const handleSaveMissionary = async (missionary: any) => {
    try {
      if (editingMissionary && editingMissionary.id) {
        // Update existing missionary
        const { error } = await supabase
          .from('missionaries')
          .update(missionary)
          .eq('id', editingMissionary.id)

        if (error) {
          alert('Error updating missionary: ' + error.message)
        } else {
          setEditingMissionary(null)
          setActiveTab('missionaries')
          await fetchData()
        }
      } else {
        // Add new missionary
        const { error } = await supabase
          .from('missionaries')
          .insert(missionary)

        if (error) {
          alert('Error adding missionary: ' + error.message)
        } else {
          setEditingMissionary(null)
          setActiveTab('missionaries')
          await fetchData()
        }
      }
    } catch (error) {
      alert('Error saving missionary')
    }
  }

  const handleSaveProject = async (project: any) => {
    console.log('=== SAVE PROJECT START ===')
    console.log('Project data:', project)
    console.log('Editing project ID:', editingProject?.id)
    
    try {
      if (editingProject && editingProject.id) {
        console.log('Updating existing project with ID:', editingProject.id)
        // Update existing project
        const { error } = await supabase
          .from('projects')
          .update(project)
          .eq('id', editingProject.id)

        console.log('Update result:', { error })

        if (error) {
          console.error('Update error:', error)
          alert('Error updating project: ' + error.message)
        } else {
          console.log('Update successful!')
          setEditingProject(null)
          setActiveTab('projects')
          await fetchData()
        }
      } else {
        console.log('Creating new project')
        // Add new project
        const { error } = await supabase
          .from('projects')
          .insert(project)

        console.log('Insert result:', { error })

        if (error) {
          console.error('Insert error:', error)
          alert('Error adding project: ' + error.message)
        } else {
          console.log('Insert successful!')
          setEditingProject(null)
          setActiveTab('projects')
          await fetchData()
        }
      }
    } catch (error) {
      console.error('Save error:', error)
      alert('Error saving project')
    }
  }

  const handleSaveHomeContent = async (homeContent: any) => {
    console.log('Saving home content:', homeContent)
    
    try {
      // Map about_description to about_text for database compatibility
      const dataToSave = {
        hero_title: homeContent.hero_title,
        hero_subtitle: homeContent.hero_subtitle,
        about_text: homeContent.about_description,
        stats_missionaries: homeContent.stats_missionaries,
        stats_teams: homeContent.stats_teams,
        stats_countries: homeContent.stats_countries,
        countries_reached: homeContent.countries_reached,
        years_of_service: homeContent.years_of_service
      }

      console.log('Data to save:', dataToSave)

      if (editingHomeContent && editingHomeContent.id) {
        console.log('Updating existing home content with ID:', editingHomeContent.id)
        // Update existing home content
        const { error } = await supabase
          .from('home_page')
          .update(dataToSave)
          .eq('id', editingHomeContent.id)

        console.log('Update result:', { error })

        if (error) {
          console.error('Update error:', error)
          alert('Error updating home content: ' + error.message)
        } else {
          console.log('Update successful!')
          setEditingHomeContent(null)
          setActiveTab('home')
          await fetchData()
        }
      } else {
        console.log('Creating new home content')
        // Add new home content
        const { error } = await supabase
          .from('home_page')
          .insert(dataToSave)

        console.log('Insert result:', { error })

        if (error) {
          console.error('Insert error:', error)
          alert('Error adding home content: ' + error.message)
        } else {
          console.log('Insert successful!')
          setEditingHomeContent(null)
          setActiveTab('home')
          await fetchData()
        }
      }
    } catch (error) {
      console.error('Save error:', error)
      alert('Error saving home content')
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <main className="container mx-auto px-4 py-12">
          <div className="text-center">Loading...</div>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="container mx-auto px-4 py-12">
        {/* Admin Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Admin Panel</h1>
            <p className="text-gray-600">Manage website content and data</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-gray-600">
              <User className="w-5 h-5" />
              <span>{user?.email}</span>
            </div>
            <Button 
              onClick={handleSignOut}
              variant="outline"
              className="flex items-center space-x-2"
            >
              <LogOut className="w-4 h-4" />
              <span>Sign Out</span>
            </Button>
          </div>
        </div>

        <Card className="shadow-lg">
          <CardHeader>
            <div className="border-b border-gray-200">
              <nav className="flex -mb-px">
                <button
                  onClick={() => setActiveTab('missionaries')}
                  className={`py-4 px-6 border-b-2 font-medium text-sm ${
                    activeTab === 'missionaries'
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <Users className="inline-block w-4 h-4 mr-2" />
                  Missionaries ({missionaries.length})
                </button>
                <button
                  onClick={() => setActiveTab('projects')}
                  className={`py-4 px-6 border-b-2 font-medium text-sm ${
                    activeTab === 'projects'
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <FolderOpen className="inline-block w-4 h-4 mr-2" />
                  Projects ({projects.length})
                </button>
                <button
                  onClick={() => setActiveTab('home')}
                  className={`py-4 px-6 border-b-2 font-medium text-sm ${
                    activeTab === 'home'
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <Home className="inline-block w-4 h-4 mr-2" />
                  Home Page
                </button>
                <button
                  onClick={() => setActiveTab('about')}
                  className={`py-4 px-6 border-b-2 font-medium text-sm ${
                    activeTab === 'about'
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <Book className="inline-block w-4 h-4 mr-2" />
                  About Page
                </button>
                <button
                  onClick={() => setActiveTab('header-footer')}
                  className={`py-4 px-6 border-b-2 font-medium text-sm ${
                    activeTab === 'header-footer'
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <Edit className="inline-block w-4 h-4 mr-2" />
                  Header & Footer
                </button>
              </nav>
            </div>
          </CardHeader>

          <CardContent className="p-6">
            {activeTab === 'missionaries' && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-semibold text-gray-900">Missionaries</h2>
                  <Button onClick={() => setEditingMissionary({})}>
                    <Plus className="w-4 h-4 mr-2" />
                    Add Missionary
                  </Button>
                </div>
                
                {missionaries.length === 0 ? (
                  <div className="text-center py-8">
                    <p className="text-gray-500">No missionaries found</p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Name
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Country
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Ministry Focus
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Support Progress
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Actions
                          </th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {missionaries.map((missionary) => (
                          <tr key={missionary.id}>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                              {missionary.name}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                              {missionary.country}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                              {missionary.ministry_focus}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                              ${missionary.current_support.toLocaleString()} / ${missionary.support_goal.toLocaleString()}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                              <Button variant="ghost" size="sm" className="mr-2" onClick={() => setEditingMissionary(missionary)}>
                                <Edit className="w-4 h-4" />
                              </Button>
                              <Button 
                                variant="ghost" 
                                size="sm"
                                onClick={() => handleDelete('missionary', missionary.id)}
                                className="text-red-600 hover:text-red-700"
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'projects' && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-semibold text-gray-900">Projects</h2>
                  <Button onClick={() => setEditingProject({})}>
                    <Plus className="w-4 h-4 mr-2" />
                    Add Project
                  </Button>
                </div>
                
                {projects.length === 0 ? (
                  <div className="text-center py-8">
                    <p className="text-gray-500">No projects found</p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Title
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Country
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Category
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Funding Progress
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Actions
                          </th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {projects.map((project) => (
                          <tr key={project.id}>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                              {project.title}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                              {project.country}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                              {project.category}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                              ${project.current_funding.toLocaleString()} / ${project.funding_goal.toLocaleString()}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                              <Button variant="ghost" size="sm" className="mr-2" onClick={() => setEditingProject(project)}>
                                <Edit className="w-4 h-4" />
                              </Button>
                              <Button 
                                variant="ghost" 
                                size="sm"
                                onClick={() => handleDelete('project', project.id)}
                                className="text-red-600 hover:text-red-700"
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'home' && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-semibold text-gray-900">Home Page Content</h2>
                  <Button onClick={() => setEditingHomeContent({})}>
                    <Plus className="w-4 h-4 mr-2" />
                    Edit Home Content
                  </Button>
                </div>
                
                {/* Test Button */}
                <div className="mb-6">
                  <TestButton />
                </div>
                
                <HomeContentForm
                  homeContent={editingHomeContent}
                  onSave={handleSaveHomeContent}
                  onCancel={() => {
                    setEditingHomeContent(null)
                    setActiveTab('home')
                  }}
                />
              </div>
            )}

            {activeTab === 'edit-home' && (
              <HomeContentForm
                homeContent={editingHomeContent}
                onSave={handleSaveHomeContent}
                onCancel={() => {
                  setEditingHomeContent(null)
                  setActiveTab('home')
                }}
              />
            )}

            {activeTab === 'about' && (
              <AboutContentForm
                onSave={() => {
                  // About content is saved directly in the component
                  alert('About page content saved successfully!')
                }}
                onCancel={() => {
                  setActiveTab('home')
                }}
              />
            )}

            {activeTab === 'header-footer' && (
              <HeaderFooterForm />
            )}

            {activeTab === 'add-missionary' && (
              <MissionaryForm
                missionary={editingMissionary}
                onSave={handleSaveMissionary}
                onCancel={() => {
                  setEditingMissionary(null)
                  setActiveTab('missionaries')
                }}
              />
            )}

            {activeTab === 'add-project' && (
              <ProjectForm
                project={editingProject}
                onSave={handleSaveProject}
                onCancel={() => {
                  setEditingProject(null)
                  setActiveTab('projects')
                }}
              />
            )}
          </CardContent>
        </Card>
      </main>
      <Footer />
    </div>
  )
}
