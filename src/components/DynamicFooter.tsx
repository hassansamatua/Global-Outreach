'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin } from 'lucide-react'
import { supabase } from '@/lib/supabase'

interface FooterContent {
  id: string
  content_type: 'section' | 'link' | 'contact_info' | 'social_link'
  section_title?: string
  title: string
  url?: string
  description?: string
  icon?: string
  sort_order: number
  is_active: boolean
}

export function DynamicFooter() {
  const [footerContent, setFooterContent] = useState<FooterContent[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchFooterContent()
  }, [])

  const fetchFooterContent = async () => {
    try {
      const { data, error } = await supabase
        .from('footer_content')
        .select('*')
        .eq('is_active', true)
        .order('sort_order')

      if (error) {
        console.error('Error fetching footer content:', error)
      } else {
        setFooterContent(data || [])
      }
    } catch (error) {
      console.error('Error fetching footer content:', error)
    } finally {
      setLoading(false)
    }
  }

  const getSocialIcon = (iconName: string) => {
    switch (iconName) {
      case 'Facebook':
        return <Facebook className="w-5 h-5" />
      case 'Twitter':
        return <Twitter className="w-5 h-5" />
      case 'Instagram':
        return <Instagram className="w-5 h-5" />
      default:
        return <Facebook className="w-5 h-5" />
    }
  }

  const getContactIcon = (title: string) => {
    switch (title.toLowerCase()) {
      case 'email':
        return <Mail className="w-5 h-5" />
      case 'phone':
        return <Phone className="w-5 h-5" />
      case 'address':
        return <MapPin className="w-5 h-5" />
      default:
        return <Mail className="w-5 h-5" />
    }
  }

  if (loading) {
    return (
      <footer className="bg-gray-900 text-white">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="space-y-4">
                <div className="animate-pulse bg-gray-700 h-6 w-24 rounded"></div>
                <div className="space-y-2">
                  {[1, 2, 3].map((j) => (
                    <div key={j} className="animate-pulse bg-gray-700 h-4 w-32 rounded"></div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </footer>
    )
  }

  const sections = footerContent.filter(item => item.content_type === 'section')
  const links = footerContent.filter(item => item.content_type === 'link')
  const contactInfo = footerContent.filter(item => item.content_type === 'contact_info')
  const socialLinks = footerContent.filter(item => item.content_type === 'social_link')

  const getLinksBySection = (sectionTitle: string) => {
    return links.filter(link => link.section_title === sectionTitle)
  }

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {getLinksBySection('Quick Links').map((link) => (
                <li key={link.id}>
                  <Link
                    href={link.url || '/'}
                    className="text-gray-300 hover:text-white transition-colors duration-200"
                  >
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Contact</h3>
            <div className="space-y-4">
              {contactInfo.map((info) => (
                <div key={info.id} className="flex items-start space-x-3">
                  <div className="text-blue-400 mt-1">
                    {getContactIcon(info.title)}
                  </div>
                  <div>
                    <p className="text-gray-300">{info.title}</p>
                    <p className="text-white font-medium">{info.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Additional Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Resources</h3>
            <ul className="space-y-3">
              {getLinksBySection('Contact').map((link) => (
                <li key={link.id}>
                  <Link
                    href={link.url || '/'}
                    className="text-gray-300 hover:text-white transition-colors duration-200"
                  >
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Follow Us</h3>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <Link
                  key={social.id}
                  href={social.url || '#'}
                  className="bg-gray-800 hover:bg-blue-600 text-white p-3 rounded-lg transition-colors duration-200"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {getSocialIcon(social.icon || 'Facebook')}
                </Link>
              ))}
            </div>
            <div className="mt-6">
              <p className="text-gray-400 text-sm">
                Subscribe to our newsletter for updates
              </p>
              <div className="mt-2 flex">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-2 bg-gray-800 border border-gray-700 rounded-l-lg focus:outline-none focus:border-blue-500 text-white"
                />
                <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-r-lg transition-colors duration-200">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2024 Global Outreach International. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link href="/privacy" className="text-gray-400 hover:text-white text-sm transition-colors duration-200">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-gray-400 hover:text-white text-sm transition-colors duration-200">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
