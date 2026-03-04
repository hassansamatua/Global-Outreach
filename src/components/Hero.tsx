'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { Button } from './ui/button'
import { GradientText } from './ui/gradient-text'
import { GlassEffect } from './ui/glass-effect'
import { ArrowRight, Play, Globe } from 'lucide-react'
import { supabase } from '@/lib/supabase'

export function Hero() {
  const [heroData, setHeroData] = useState({
    hero_title: 'Sending the Workers.',
    hero_subtitle: 'Supporting the Harvest.',
    hero_image_url: '/images/hero-bg-new.jpg'
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchHeroData()
  }, [])

  const fetchHeroData = async () => {
    try {
      const { data, error } = await supabase
        .from('home_page')
        .select('hero_title, hero_subtitle, hero_image_url')
        .single()

      if (data && !error) {
        setHeroData(data)
      }
    } catch (error) {
      console.error('Error fetching hero data:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 via-purple-900/80 to-indigo-900/90" />
        <div className="relative z-10 text-center text-white">
          <div className="text-2xl">Loading...</div>
        </div>
      </section>
    )
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background with gradient overlay */}
      <div className="absolute inset-0">
        <Image
          src={heroData.hero_image_url || '/images/hero-bg-new.jpg'}
          alt="Missionaries serving globally"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 via-purple-900/80 to-indigo-900/90" />
      </div>
      
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-indigo-500/20 rounded-full blur-3xl animate-pulse delay-500" />
      </div>
      
      {/* Content */}
      <div className="relative z-10 text-center text-white max-w-5xl mx-auto px-4">
        <div className="mb-8">
          <GlassEffect className="inline-flex items-center px-4 py-2 rounded-full mb-6">
            <Globe className="w-4 h-4 mr-2" />
            <span className="text-sm font-medium">Serving in 68 Countries Worldwide</span>
          </GlassEffect>
        </div>
        
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight">
          <GradientText from="from-blue-400" to="to-purple-400">
            {heroData.hero_title}
          </GradientText>
          <br />
          <GradientText from="from-purple-400" to="to-pink-400">
            {heroData.hero_subtitle}
          </GradientText>
        </h1>
        
        <p className="text-xl md:text-2xl lg:text-3xl mb-12 font-light max-w-4xl mx-auto leading-relaxed text-blue-100">
          Global Outreach International <span className="font-semibold text-white">assists, strengthens, and equips</span> those who are called to serve around the world.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
          <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 text-lg rounded-full shadow-2xl hover:shadow-blue-500/25 transform hover:scale-105 transition-all duration-300">
            Become a Missionary
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
          <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-gray-900 px-8 py-4 text-lg rounded-full shadow-2xl hover:shadow-white/25 transform hover:scale-105 transition-all duration-300">
            <Play className="w-5 h-5 mr-2" />
            Watch Our Story
          </Button>
        </div>
        
        {/* Stats preview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <GlassEffect className="p-6 rounded-2xl text-center">
            <div className="text-4xl font-bold text-white mb-2">368</div>
            <div className="text-blue-200">Missionaries Serving</div>
          </GlassEffect>
          <GlassEffect className="p-6 rounded-2xl text-center">
            <div className="text-4xl font-bold text-white mb-2">120+</div>
            <div className="text-purple-200">Teams Sent Yearly</div>
          </GlassEffect>
          <GlassEffect className="p-6 rounded-2xl text-center">
            <div className="text-4xl font-bold text-white mb-2">68</div>
            <div className="text-indigo-200">Countries Reached</div>
          </GlassEffect>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  )
}
