'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Plus, Edit, Trash2, Save, X, Menu, Globe, Mail, Phone, MapPin, Facebook, Twitter, Instagram } from 'lucide-react'
import { supabase } from '@/lib/supabase'

interface HeaderContent {
  id?: string
  content_type: 'nav_item' | 'hero_title' | 'hero_subtitle' | 'hero_cta_text' | 'hero_cta_link'
  title: string
  url?: string
  description?: string
  sort_order: number
  is_active: boolean
}

interface FooterContent {
  id?: string
  content_type: 'section' | 'link' | 'contact_info' | 'social_link'
  section_title?: string
  title: string
  url?: string
  description?: string
  icon?: string
  sort_order: number
  is_active: boolean
}

export function HeaderFooterForm() {
  const [activeTab, setActiveTab] = useState<'header' | 'footer'>('header')
  const [headerContent, setHeaderContent] = useState<HeaderContent[]>([])
  const [footerContent, setFooterContent] = useState<FooterContent[]>([])
  const [editingItem, setEditingItem] = useState<HeaderContent | FooterContent | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchContent()
  }, [])

  const fetchContent = async () => {
    try {
      const [headerRes, footerRes] = await Promise.all([
        supabase.from('header_content').select('*').order('sort_order'),
        supabase.from('footer_content').select('*').order('sort_order')
      ])

      if (headerRes.data) setHeaderContent(headerRes.data)
      if (footerRes.data) setFooterContent(footerRes.data)
    } catch (error) {
      console.error('Error fetching content:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSaveItem = async (item: HeaderContent | FooterContent) => {
    try {
      let error: any
      
      if (item.id) {
        // Update existing item
        const tableName = activeTab === 'header' ? 'header_content' : 'footer_content'
        const result = await supabase
          .from(tableName)
          .update(item)
          .eq('id', item.id)
        error = result.error
      } else {
        // Create new item
        const tableName = activeTab === 'header' ? 'header_content' : 'footer_content'
        const result = await supabase
          .from(tableName)
          .insert(item)
        error = result.error
      }

      if (!error) {
        setEditingItem(null)
        fetchContent()
      }
    } catch (err) {
      console.error('Error saving item:', err)
    }
  }

  const handleDeleteItem = async (id: string) => {
    if (!confirm('Are you sure you want to delete this item?')) return

    try {
      const tableName = activeTab === 'header' ? 'header_content' : 'footer_content'
      const { error } = await supabase.from(tableName).delete().eq('id', id)
      
      if (!error) {
        fetchContent()
      }
    } catch (error) {
      console.error('Error deleting item:', error)
    }
  }

  const renderEditForm = () => {
    if (!editingItem) return null

    const isHeader = activeTab === 'header'
    const isNavItem = isHeader && editingItem.content_type === 'nav_item'
    const isHeroContent = isHeader && !isNavItem
    const isFooterSection = !isHeader && editingItem.content_type === 'section'
    const isFooterLink = !isHeader && editingItem.content_type === 'link'
    const isContactInfo = !isHeader && editingItem.content_type === 'contact_info'
    const isSocialLink = !isHeader && editingItem.content_type === 'social_link'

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
              {/* Content Type */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Content Type
                </label>
                <select
                  value={editingItem.content_type}
                  onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setEditingItem({ ...editingItem, content_type: e.target.value as any })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white text-gray-900"
                >
                  {isHeader ? (
                    <>
                      <option value="nav_item">Navigation Item</option>
                      <option value="hero_title">Hero Title</option>
                      <option value="hero_subtitle">Hero Subtitle</option>
                      <option value="hero_cta_text">Hero CTA Text</option>
                      <option value="hero_cta_link">Hero CTA Link</option>
                    </>
                  ) : (
                    <>
                      <option value="section">Footer Section</option>
                      <option value="link">Footer Link</option>
                      <option value="contact_info">Contact Info</option>
                      <option value="social_link">Social Link</option>
                    </>
                  )}
                </select>
              </div>

              {/* Title */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {isHeroContent ? 'Content' : isContactInfo ? 'Label' : 'Title'}
                </label>
                <input
                  type="text"
                  value={editingItem.title}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEditingItem({ ...editingItem, title: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white text-gray-900"
                  placeholder={isHeroContent ? 'Enter hero content' : isContactInfo ? 'Email/Phone/Address' : 'Enter title'}
                />
              </div>

              {/* URL/Description */}
              {(isNavItem || isFooterLink || isSocialLink) && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    URL
                  </label>
                  <input
                    type="text"
                    value={editingItem.url || ''}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEditingItem({ ...editingItem, url: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white text-gray-900"
                    placeholder="https://example.com"
                  />
                </div>
              )}

              {/* Section Title for Footer */}
              {isFooterLink && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Section
                  </label>
                  <select
                    value={editingItem.section_title || ''}
                    onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setEditingItem({ ...editingItem, section_title: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white text-gray-900"
                  >
                    <option value="">Select section</option>
                    <option value="Quick Links">Quick Links</option>
                    <option value="Contact">Contact</option>
                    <option value="Follow Us">Follow Us</option>
                  </select>
                </div>
              )}

              {/* Icon for Social Links */}
              {isSocialLink && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Icon
                  </label>
                  <select
                    value={editingItem.icon || ''}
                    onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setEditingItem({ ...editingItem, icon: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white text-gray-900"
                  >
                    <option value="">Select icon</option>
                    <option value="Facebook">Facebook</option>
                    <option value="Twitter">Twitter</option>
                    <option value="Instagram">Instagram</option>
                  </select>
                </div>
              )}

              {/* Sort Order */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Sort Order
                </label>
                <input
                  type="number"
                  value={editingItem.sort_order}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEditingItem({ ...editingItem, sort_order: parseInt(e.target.value) || 0 })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white text-gray-900"
                  min="0"
                />
              </div>

              {/* Actions */}
              <div className="flex justify-end space-x-4 pt-6 border-t">
                <Button type="button" variant="outline" onClick={() => setEditingItem(null)}>
                  Cancel
                </Button>
                <Button onClick={() => handleSaveItem(editingItem)}>
                  <Save className="w-4 h-4 mr-2" />
                  {editingItem.id ? 'Update' : 'Save'}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  const renderHeaderContent = () => {
    const navItems = headerContent.filter(item => item.content_type === 'nav_item')
    const heroContent = headerContent.filter(item => item.content_type !== 'nav_item')

    return (
      <div className="space-y-8">
        {/* Navigation Items */}
        <div>
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-semibold text-gray-900 flex items-center">
              <Menu className="w-5 h-5 mr-2" />
              Navigation Items
            </h3>
            <Button onClick={() => setEditingItem({ content_type: 'nav_item', title: '', url: '', sort_order: navItems.length + 1, is_active: true } as HeaderContent)}>
              <Plus className="w-4 h-4 mr-2" />
              Add Nav Item
            </Button>
          </div>
          <div className="grid gap-4">
            {navItems.map((item) => (
              <Card key={item.id} className="p-4">
                <div className="flex justify-between items-center">
                  <div>
                    <h4 className="font-medium text-gray-900">{item.title}</h4>
                    <p className="text-sm text-gray-500">{item.url}</p>
                  </div>
                  <div className="flex space-x-2">
                    <Button size="sm" variant="outline" onClick={() => setEditingItem(item)}>
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => handleDeleteItem(item.id!)}>
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Hero Content */}
        <div>
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-semibold text-gray-900 flex items-center">
              <Globe className="w-5 h-5 mr-2" />
              Hero Content
            </h3>
            <Button onClick={() => setEditingItem({ content_type: 'hero_title', title: '', sort_order: 1, is_active: true } as HeaderContent)}>
              <Plus className="w-4 h-4 mr-2" />
              Add Hero Content
            </Button>
          </div>
          <div className="grid gap-4">
            {heroContent.map((item) => (
              <Card key={item.id} className="p-4">
                <div className="flex justify-between items-center">
                  <div>
                    <span className="inline-block px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full mb-2">
                      {item.content_type.replace('_', ' ')}
                    </span>
                    <h4 className="font-medium text-gray-900">{item.title}</h4>
                  </div>
                  <div className="flex space-x-2">
                    <Button size="sm" variant="outline" onClick={() => setEditingItem(item)}>
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => handleDeleteItem(item.id!)}>
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    )
  }

  const renderFooterContent = () => {
    const sections = footerContent.filter(item => item.content_type === 'section')
    const links = footerContent.filter(item => item.content_type === 'link')
    const contactInfo = footerContent.filter(item => item.content_type === 'contact_info')
    const socialLinks = footerContent.filter(item => item.content_type === 'social_link')

    return (
      <div className="space-y-8">
        {/* Footer Links */}
        <div>
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-semibold text-gray-900">Footer Links</h3>
            <Button onClick={() => setEditingItem({ content_type: 'link', title: '', url: '', section_title: 'Quick Links', sort_order: links.length + 1, is_active: true } as FooterContent)}>
              <Plus className="w-4 h-4 mr-2" />
              Add Footer Link
            </Button>
          </div>
          <div className="grid gap-4">
            {links.map((item) => (
              <Card key={item.id} className="p-4">
                <div className="flex justify-between items-center">
                  <div>
                    <span className="inline-block px-2 py-1 text-xs font-medium bg-gray-100 text-gray-800 rounded-full mb-2">
                      {item.section_title}
                    </span>
                    <h4 className="font-medium text-gray-900">{item.title}</h4>
                    <p className="text-sm text-gray-500">{item.url}</p>
                  </div>
                  <div className="flex space-x-2">
                    <Button size="sm" variant="outline" onClick={() => setEditingItem(item)}>
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => handleDeleteItem(item.id!)}>
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Contact Info */}
        <div>
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-semibold text-gray-900 flex items-center">
              <Mail className="w-5 h-5 mr-2" />
              Contact Information
            </h3>
            <Button onClick={() => setEditingItem({ content_type: 'contact_info', title: '', description: '', sort_order: contactInfo.length + 1, is_active: true } as FooterContent)}>
              <Plus className="w-4 h-4 mr-2" />
              Add Contact Info
            </Button>
          </div>
          <div className="grid gap-4">
            {contactInfo.map((item) => (
              <Card key={item.id} className="p-4">
                <div className="flex justify-between items-center">
                  <div>
                    <h4 className="font-medium text-gray-900">{item.title}</h4>
                    <p className="text-sm text-gray-500">{item.description}</p>
                  </div>
                  <div className="flex space-x-2">
                    <Button size="sm" variant="outline" onClick={() => setEditingItem(item)}>
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => handleDeleteItem(item.id!)}>
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Social Links */}
        <div>
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-semibold text-gray-900 flex items-center">
              <Twitter className="w-5 h-5 mr-2" />
              Social Links
            </h3>
            <Button onClick={() => setEditingItem({ content_type: 'social_link', title: '', url: '', icon: 'Facebook', sort_order: socialLinks.length + 1, is_active: true } as FooterContent)}>
              <Plus className="w-4 h-4 mr-2" />
              Add Social Link
            </Button>
          </div>
          <div className="grid gap-4">
            {socialLinks.map((item) => (
              <Card key={item.id} className="p-4">
                <div className="flex justify-between items-center">
                  <div>
                    <span className="inline-block px-2 py-1 text-xs font-medium bg-purple-100 text-purple-800 rounded-full mb-2">
                      {item.icon}
                    </span>
                    <h4 className="font-medium text-gray-900">{item.title}</h4>
                    <p className="text-sm text-gray-500">{item.url}</p>
                  </div>
                  <div className="flex space-x-2">
                    <Button size="sm" variant="outline" onClick={() => setEditingItem(item)}>
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => handleDeleteItem(item.id!)}>
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Tab Navigation */}
      <div className="flex space-x-4 border-b">
        <button
          onClick={() => setActiveTab('header')}
          className={`pb-4 px-1 border-b-2 font-medium text-sm ${
            activeTab === 'header'
              ? 'border-blue-500 text-blue-600'
              : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
          }`}
        >
          Header Content
        </button>
        <button
          onClick={() => setActiveTab('footer')}
          className={`pb-4 px-1 border-b-2 font-medium text-sm ${
            activeTab === 'footer'
              ? 'border-blue-500 text-blue-600'
              : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
          }`}
        >
          Footer Content
        </button>
      </div>

      {/* Content */}
      {activeTab === 'header' ? renderHeaderContent() : renderFooterContent()}
      
      {/* Edit Modal */}
      {renderEditForm()}
    </div>
  )
}
