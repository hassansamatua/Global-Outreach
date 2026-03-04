'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Plus, Edit, Trash2, Save, X } from 'lucide-react'
import { supabase } from '@/lib/supabase'

interface AboutContentItem {
  id?: string
  content_type: 'value' | 'leader' | 'history_milestone'
  title: string
  description: string
  icon?: string
  color?: string
  year?: string
  sort_order: number
}

interface AboutContentFormProps {
  onSave: (content: AboutContentItem[]) => void
  onCancel: () => void
}

export function AboutContentForm({ onSave, onCancel }: AboutContentFormProps) {
  const [values, setValues] = useState<AboutContentItem[]>([])
  const [leaders, setLeaders] = useState<AboutContentItem[]>([])
  const [history, setHistory] = useState<AboutContentItem[]>([])
  const [loading, setLoading] = useState(true)
  const [editingItem, setEditingItem] = useState<AboutContentItem | null>(null)
  const [activeSection, setActiveSection] = useState<'values' | 'leaders' | 'history'>('values')

  useEffect(() => {
    fetchAboutContent()
  }, [])

  const fetchAboutContent = async () => {
    try {
      const { data, error } = await supabase
        .from('about_content')
        .select('*')
        .order('sort_order')

      if (data && !error) {
        setValues(data.filter(item => item.content_type === 'value'))
        setLeaders(data.filter(item => item.content_type === 'leader'))
        setHistory(data.filter(item => item.content_type === 'history_milestone'))
      }
    } catch (error) {
      console.error('Error fetching about content:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSave = async () => {
    const allContent = [...values, ...leaders, ...history]
    onSave(allContent)
  }

  const handleAddItem = (type: 'value' | 'leader' | 'history_milestone') => {
    const newItem: AboutContentItem = {
      content_type: type,
      title: '',
      description: '',
      icon: type === 'value' ? 'Heart' : 'Award',
      color: 'from-blue-500 to-purple-500',
      sort_order: type === 'value' ? values.length : type === 'leader' ? leaders.length : history.length
    }
    setEditingItem(newItem)
  }

  const handleEditItem = (item: AboutContentItem) => {
    setEditingItem({ ...item })
  }

  const handleDeleteItem = async (id: string) => {
    try {
      const { error } = await supabase
        .from('about_content')
        .delete()
        .eq('id', id)

      if (!error) {
        fetchAboutContent()
      }
    } catch (error) {
      console.error('Error deleting item:', error)
    }
  }

  const handleSaveItem = async (item: AboutContentItem) => {
    try {
      let error: any
      
      if (item.id) {
        // Update existing item
        const result = await supabase
          .from('about_content')
          .update(item)
          .eq('id', item.id)
        error = result.error
      } else {
        // Create new item
        const result = await supabase
          .from('about_content')
          .insert(item)
        error = result.error
      }

      if (!error) {
        setEditingItem(null)
        fetchAboutContent()
      }
    } catch (err) {
      console.error('Error saving item:', err)
    }
  }

  const renderEditForm = () => {
    if (!editingItem) return null

    return (
      <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
        <Card className="w-full max-w-2xl mx-4 bg-white shadow-2xl border-0">
          <CardHeader className="bg-white border-b">
            <div className="flex justify-between items-center">
              <CardTitle className="text-gray-900">
                {editingItem.id ? 'Edit Item' : 'Add New Item'}
              </CardTitle>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setEditingItem(null)}
                className="text-gray-500 hover:text-gray-700"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="bg-white">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {editingItem.content_type === 'history_milestone' ? 'Year' : 'Title'}
                </label>
                <input
                  type="text"
                  value={editingItem.title}
                  onChange={(e) => setEditingItem({ ...editingItem, title: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white text-gray-900"
                  placeholder={editingItem.content_type === 'history_milestone' ? '1974' : 'Enter title'}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  rows={4}
                  value={editingItem.description}
                  onChange={(e) => setEditingItem({ ...editingItem, description: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white text-gray-900"
                  placeholder="Enter description"
                />
              </div>

              {editingItem.content_type === 'value' && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Icon
                    </label>
                    <select
                      value={editingItem.icon}
                      onChange={(e) => setEditingItem({ ...editingItem, icon: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white text-gray-900"
                    >
                      <option value="Heart">Heart</option>
                      <option value="Users">Users</option>
                      <option value="Target">Target</option>
                      <option value="Sparkles">Sparkles</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Color
                    </label>
                    <select
                      value={editingItem.color}
                      onChange={(e) => setEditingItem({ ...editingItem, color: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white text-gray-900"
                    >
                      <option value="from-red-500 to-pink-500">Red to Pink</option>
                      <option value="from-blue-500 to-cyan-500">Blue to Cyan</option>
                      <option value="from-purple-500 to-indigo-500">Purple to Indigo</option>
                      <option value="from-green-500 to-emerald-500">Green to Emerald</option>
                    </select>
                  </div>
                </>
              )}

              <div className="flex justify-end space-x-4 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setEditingItem(null)}
                >
                  Cancel
                </Button>
                <Button onClick={() => handleSaveItem(editingItem)}>
                  <Save className="w-4 h-4 mr-2" />
                  Save
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  const renderSection = (items: AboutContentItem[], type: 'value' | 'leader' | 'history_milestone', title: string) => {
    return (
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
          <Button
            onClick={() => handleAddItem(type)}
            size="sm"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add {type === 'value' ? 'Value' : type === 'leader' ? 'Leader' : 'Milestone'}
          </Button>
        </div>

        <div className="space-y-2">
          {items.map((item) => (
            <Card key={item.id} className="p-4">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <h4 className="font-medium text-gray-900">{item.title}</h4>
                  <p className="text-sm text-gray-600 mt-1">{item.description}</p>
                </div>
                <div className="flex space-x-2 ml-4">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleEditItem(item)}
                  >
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDeleteItem(item.id!)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    )
  }

  if (loading) {
    return <div className="text-center py-8">Loading...</div>
  }

  return (
    <div className="space-y-8">
      {editingItem && renderEditForm()}

      {/* Navigation Tabs */}
      <div className="flex space-x-4 border-b">
        <Button
          variant={activeSection === 'values' ? 'default' : 'ghost'}
          onClick={() => setActiveSection('values')}
        >
          Our Values
        </Button>
        <Button
          variant={activeSection === 'leaders' ? 'default' : 'ghost'}
          onClick={() => setActiveSection('leaders')}
        >
          Leadership Team
        </Button>
        <Button
          variant={activeSection === 'history' ? 'default' : 'ghost'}
          onClick={() => setActiveSection('history')}
        >
          Our History
        </Button>
      </div>

      {/* Content Sections */}
      {activeSection === 'values' && renderSection(values, 'value', 'Our Values')}
      {activeSection === 'leaders' && renderSection(leaders, 'leader', 'Leadership Team')}
      {activeSection === 'history' && renderSection(history, 'history_milestone', 'Our History')}

      {/* Actions */}
      <div className="flex justify-end space-x-4 pt-8 border-t">
        <Button variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button onClick={handleSave}>
          <Save className="w-4 h-4 mr-2" />
          Save All Changes
        </Button>
      </div>
    </div>
  )
}
