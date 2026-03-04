'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Menu, X, ChevronDown } from 'lucide-react'
import { supabase } from '@/lib/supabase'

interface HeaderContent {
  id: string
  content_type: 'nav_item' | 'hero_title' | 'hero_subtitle' | 'hero_cta_text' | 'hero_cta_link'
  title: string
  url?: string
  sort_order: number
  is_active: boolean
}

export function DynamicHeader() {
  const [headerContent, setHeaderContent] = useState<HeaderContent[]>([])
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchHeaderContent()
  }, [])

  const fetchHeaderContent = async () => {
    try {
      const { data, error } = await supabase
        .from('header_content')
        .select('*')
        .eq('is_active', true)
        .order('sort_order')

      if (error) {
        console.error('Error fetching header content:', error)
      } else {
        setHeaderContent(data || [])
      }
    } catch (error) {
      console.error('Error fetching header content:', error)
    } finally {
      setLoading(false)
    }
  }

  const navItems = headerContent.filter(item => item.content_type === 'nav_item')
  const heroTitle = headerContent.find(item => item.content_type === 'hero_title')?.title || 'Global Outreach International'
  const heroSubtitle = headerContent.find(item => item.content_type === 'hero_subtitle')?.title || 'Serving communities around the world'
  const heroCtaText = headerContent.find(item => item.content_type === 'hero_cta_text')?.title || 'Get Involved'
  const heroCtaLink = headerContent.find(item => item.content_type === 'hero_cta_link')?.title || '/get-involved'

  if (loading) {
    return (
      <header className="fixed top-0 w-full bg-white/95 backdrop-blur-md shadow-sm z-50">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center h-16">
            <div className="animate-pulse bg-gray-200 h-8 w-48 rounded"></div>
            <div className="animate-pulse bg-gray-200 h-8 w-32 rounded"></div>
          </div>
        </div>
      </header>
    )
  }

  return (
    <>
      <header className="fixed top-0 w-full bg-white/95 backdrop-blur-md shadow-sm z-50">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">GO</span>
              </div>
              <span className="font-bold text-xl text-gray-900">Global Outreach</span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              {navItems.map((item) => (
                <Link
                  key={item.id}
                  href={item.url || '/'}
                  className="text-gray-600 hover:text-blue-600 font-medium transition-colors duration-200"
                >
                  {item.title}
                </Link>
              ))}
              <Button asChild>
                <Link href={heroCtaLink}>
                  {heroCtaText}
                </Link>
              </Button>
            </nav>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="container mx-auto px-4 py-4 space-y-4">
              {navItems.map((item) => (
                <Link
                  key={item.id}
                  href={item.url || '/'}
                  className="block text-gray-600 hover:text-blue-600 font-medium transition-colors duration-200 py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.title}
                </Link>
              ))}
              <Button asChild className="w-full">
                <Link href={heroCtaLink} onClick={() => setMobileMenuOpen(false)}>
                  {heroCtaText}
                </Link>
              </Button>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="pt-16 bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <div className="container mx-auto px-4 py-20">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                {heroTitle}
              </span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              {heroSubtitle}
            </p>
            <Button size="lg" asChild>
              <Link href={heroCtaLink}>
                {heroCtaText}
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
