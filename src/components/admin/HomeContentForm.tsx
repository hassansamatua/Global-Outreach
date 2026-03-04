'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { X, Upload, Edit, Save, Eye, EyeOff } from 'lucide-react'

interface HomeContentFormProps {
  homeContent?: any
  onSave: (content: any) => void
  onCancel: () => void
}

export function HomeContentForm({ homeContent, onSave, onCancel }: HomeContentFormProps) {
  const [formData, setFormData] = useState({
    hero_title: homeContent?.hero_title || '',
    hero_subtitle: homeContent?.hero_subtitle || '',
    about_description: homeContent?.about_text || '',
    stats_missionaries: homeContent?.stats_missionaries || 0,
    stats_teams: homeContent?.stats_teams || 0,
    stats_countries: homeContent?.stats_countries || 0,
    countries_reached: homeContent?.countries_reached || 50,
    years_of_service: homeContent?.years_of_service || 25,
    ...homeContent
  })

  const [previewMode, setPreviewMode] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('=== FORM SUBMISSION START ===')
    console.log('Form submitted with data:', formData)
    console.log('Event:', e)
    
    // Test if onSave function exists
    console.log('onSave function:', typeof onSave)
    
    // Map about_description to about_text for database compatibility
    const dataToSave = {
      hero_title: formData.hero_title,
      hero_subtitle: formData.hero_subtitle,
      about_text: formData.about_description,
      stats_missionaries: formData.stats_missionaries,
      stats_teams: formData.stats_teams,
      stats_countries: formData.stats_countries,
      countries_reached: formData.countries_reached,
      years_of_service: formData.years_of_service
    }
    
    console.log('Data to save:', dataToSave)
    
    try {
      console.log('Calling onSave function...')
      const result = onSave(dataToSave)
      console.log('onSave result:', result)
    } catch (error) {
      console.error('Error calling onSave:', error)
    }
  }

  return (
    <Card className="w-full max-w-6xl mx-auto">
      <CardHeader>
        <div className="flex justify-between items-center">
          <CardTitle>
            {homeContent ? 'Edit Home Page Content' : 'Create Home Page Content'}
          </CardTitle>
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setPreviewMode(!previewMode)}
            >
              {previewMode ? (
                <>
                  <EyeOff className="w-4 h-4" />
                  Edit Mode
                </>
              ) : (
                <>
                  <Eye className="w-4 h-4" />
                  Preview Mode
                </>
              )}
            </Button>
            <Button variant="ghost" size="sm" onClick={onCancel}>
              <X className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Hero Section */}
          <div className="border-b pb-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-6 flex items-center">
              <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full mr-2">
                Hero Section
              </span>
            </h3>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Hero Title
                </label>
                <input
                  type="text"
                  value={formData.hero_title}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData((prev: any) => ({ ...prev, hero_title: e.target.value }))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Welcome to Global Outreach"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Hero Subtitle
                </label>
                <input
                  type="text"
                  value={formData.hero_subtitle}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData((prev: any) => ({ ...prev, hero_subtitle: e.target.value }))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Serving communities around the world"
                />
              </div>
            </div>
          </div>

          {/* About Section */}
          <div className="border-b pb-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-6 flex items-center">
              <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full mr-2">
                About Section
              </span>
            </h3>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                About Description
              </label>
              <textarea
                rows={4}
                value={formData.about_description}
                onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setFormData((prev: { [key: string]: any }) => ({ ...prev, about_description: e.target.value }))}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Learn more about our mission and impact..."
              />
            </div>
            </div>

          {/* About Page Stats Section */}
          <div className="border-b pb-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-6 flex items-center">
              <span className="bg-orange-100 text-orange-800 text-xs px-2 py-1 rounded-full mr-2">
                About Page Stats
              </span>
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Countries Reached
                </label>
                <input
                  type="number"
                  value={formData.countries_reached}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData((prev: any) => ({ ...prev, countries_reached: parseInt(e.target.value) || 0 }))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  min="0"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Years of Service
                </label>
                <input
                  type="number"
                  value={formData.years_of_service}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData((prev: any) => ({ ...prev, years_of_service: parseInt(e.target.value) || 0 }))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  min="0"
                />
              </div>
            </div>
          </div>

          {/* Stats Section */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-6 flex items-center">
              <span className="bg-purple-100 text-purple-800 text-xs px-2 py-1 rounded-full mr-2">
                Statistics
              </span>
            </h3>
            
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Number of Missionaries
                </label>
                <input
                  type="number"
                  value={formData.stats_missionaries}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData((prev: any) => ({ ...prev, stats_missionaries: parseInt(e.target.value) || 0 }))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  min="0"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Number of Teams
                </label>
                <input
                  type="number"
                  value={formData.stats_teams}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData((prev: any) => ({ ...prev, stats_teams: parseInt(e.target.value) || 0 }))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  min="0"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Number of Countries
                </label>
                <input
                  type="number"
                  value={formData.stats_countries}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData((prev: any) => ({ ...prev, stats_countries: parseInt(e.target.value) || 0 }))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  min="0"
                />
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end space-x-4 pt-8 border-t">
            <Button 
              type="button" 
              variant="outline" 
              onClick={() => {
                console.log('Cancel button clicked')
                onCancel()
              }}
            >
              Cancel
            </Button>
            <Button 
              type="submit"
              onClick={() => {
                console.log('Save button clicked (before submit)')
              }}
            >
              <Save className="w-4 h-4 mr-2" />
              {homeContent ? 'Update Home Page' : 'Save Home Page'}
            </Button>
            {/* Test button */}
            <Button 
              type="button"
              variant="destructive"
              onClick={() => {
                console.log('Test button clicked')
                alert('Test button works!')
              }}
            >
              Test
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
