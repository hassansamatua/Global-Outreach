'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { X, Upload, Users, MapPin, DollarSign } from 'lucide-react'

interface MissionaryFormProps {
  missionary?: any
  onSave: (missionary: any) => void
  onCancel: () => void
}

export function MissionaryForm({ missionary, onSave, onCancel }: MissionaryFormProps) {
  const [formData, setFormData] = useState({
    name: missionary?.name || '',
    bio: missionary?.bio || '',
    photo_url: missionary?.photo_url || '',
    country: missionary?.country || '',
    ministry_focus: missionary?.ministry_focus || '',
    prayer_requests: missionary?.prayer_requests || [],
    support_goal: missionary?.support_goal || 0,
    current_support: missionary?.current_support || 0,
    ...missionary
  })

  const [newPrayerRequest, setNewPrayerRequest] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave(formData)
  }

  const addPrayerRequest = () => {
    if (newPrayerRequest.trim()) {
      setFormData((prev: any) => ({
        ...prev,
        prayer_requests: [...prev.prayer_requests, newPrayerRequest.trim()]
      }))
      setNewPrayerRequest('')
    }
  }

  const removePrayerRequest = (index: number) => {
    setFormData((prev: any) => ({
      ...prev,
      prayer_requests: prev.prayer_requests.filter((_: any, i: number) => i !== index)
    }))
  }

  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardHeader>
        <div className="flex justify-between items-center">
          <CardTitle>
            {missionary ? 'Edit Missionary' : 'Add New Missionary'}
          </CardTitle>
          <Button variant="ghost" size="sm" onClick={onCancel}>
            <X className="w-4 h-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            {/* Basic Info */}
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Country *
                </label>
                <input
                  type="text"
                  required
                  value={formData.country}
                  onChange={(e) => setFormData(prev => ({ ...prev, country: e.target.value }))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Ministry Focus *
                </label>
                <input
                  type="text"
                  required
                  value={formData.ministry_focus}
                  onChange={(e) => setFormData(prev => ({ ...prev, ministry_focus: e.target.value }))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Photo URL
                </label>
                <div className="flex items-center space-x-2">
                  <input
                    type="url"
                    value={formData.photo_url}
                    onChange={(e) => setFormData(prev => ({ ...prev, photo_url: e.target.value }))}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="https://example.com/photo.jpg"
                  />
                  <Button type="button" variant="outline" size="sm">
                    <Upload className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Bio */}
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Biography *
              </label>
              <textarea
                required
                rows={4}
                value={formData.bio}
                onChange={(e) => setFormData(prev => ({ ...prev, bio: e.target.value }))}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Tell us about this missionary's work and calling..."
              />
            </div>
          </div>

          {/* Support Goals */}
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Support Goal ($) *
              </label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                <input
                  type="number"
                  required
                  min="0"
                  step="0.01"
                  value={formData.support_goal}
                  onChange={(e) => setFormData(prev => ({ ...prev, support_goal: parseFloat(e.target.value) || 0 }))}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Current Support ($)
              </label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={formData.current_support}
                  onChange={(e) => setFormData(prev => ({ ...prev, current_support: parseFloat(e.target.value) || 0 }))}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>

          {/* Prayer Requests */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Prayer Requests
            </label>
            <div className="space-y-2 mb-4">
              {formData.prayer_requests.map((request, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <input
                    type="text"
                    value={request}
                    onChange={(e) => {
                      const updated = [...formData.prayer_requests]
                      updated[index] = e.target.value
                      setFormData(prev => ({ ...prev, prayer_requests: updated }))
                    }}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => removePrayerRequest(index)}
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>

            <div className="flex items-center space-x-2">
              <input
                type="text"
                value={newPrayerRequest}
                onChange={(e) => setNewPrayerRequest(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault()
                    addPrayerRequest()
                  }
                }}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Add a prayer request and press Enter"
              />
              <Button
                type="button"
                onClick={addPrayerRequest}
                variant="outline"
                size="sm"
              >
                Add
              </Button>
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end space-x-4 pt-6 border-t">
            <Button type="button" variant="outline" onClick={onCancel}>
              Cancel
            </Button>
            <Button type="submit">
              {missionary ? 'Update Missionary' : 'Add Missionary'}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
