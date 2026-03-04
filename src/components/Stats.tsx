'use client'

import { useState, useEffect } from 'react'
import { Users, Globe, MapPin, TrendingUp, Heart, Award } from 'lucide-react'
import { Card, CardContent } from './ui/card'
import { GradientText } from './ui/gradient-text'
import { ScrollReveal } from './ui/scroll-reveal'
import { supabase } from '@/lib/supabase'

export function Stats() {
  const [stats, setStats] = useState({
    stats_missionaries: 368,
    stats_teams: 120,
    stats_countries: 68,
    stats_annual_support: 2500000,
    stats_lives_impacted: 25000,
    stats_missionary_retention_rate: 98
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchStats()
  }, [])

  const fetchStats = async () => {
    try {
      const { data, error } = await supabase
        .from('home_page')
        .select('stats_missionaries, stats_teams, stats_countries, stats_annual_support, stats_lives_impacted, stats_missionary_retention_rate')
        .single()

      if (data && !error) {
        setStats(data)
      }
    } catch (error) {
      console.error('Error fetching stats:', error)
    } finally {
      setLoading(false)
    }
  }

  const statsData = [
    {
      icon: Users,
      value: stats.stats_missionaries.toString(),
      label: "Missionaries Serving Globally",
      trend: "+12% this year",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: MapPin,
      value: stats.stats_teams.toString() + "+",
      label: "Mission Teams Sent Per Year",
      trend: "+8% growth",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: Globe,
      value: stats.stats_countries.toString(),
      label: "Countries Being Served",
      trend: "+3 new countries",
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: Heart,
      value: "$" + (stats.stats_annual_support / 1000000).toString() + "M",
      label: "Annual Support Raised",
      trend: "+15% increase",
      color: "from-red-500 to-orange-500"
    },
    {
      icon: Award,
      value: stats.stats_lives_impacted.toString() + "+",
      label: "Lives Impacted",
      trend: "+5,000 this year",
      color: "from-yellow-500 to-amber-500"
    },
    {
      icon: TrendingUp,
      value: "98%",
      label: "Missionary Retention Rate",
      trend: "Industry leading",
      color: "from-indigo-500 to-purple-500"
    }
  ]

  return (
    <section className="py-24 bg-gradient-to-br from-gray-50 via-white to-blue-50/30">
      <div className="container mx-auto px-4">
        <ScrollReveal direction="up" className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <GradientText from="from-blue-600" to="to-purple-600">
              Impact by the Numbers
            </GradientText>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Together, we're making a measurable difference in communities around the world through dedicated missionary work and strategic partnerships.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {statsData.map((stat, index) => (
            <ScrollReveal 
              key={index} 
              direction="up" 
              delay={index * 100}
              className="group"
            >
              <Card className="hover:shadow-2xl transition-all duration-500 border-0 bg-white/80 backdrop-blur-sm hover:scale-105">
                <CardContent className="p-8">
                  <div className="flex items-center justify-between mb-6">
                    <div className={`p-3 rounded-xl bg-gradient-to-r ${stat.color} shadow-lg`}>
                      <stat.icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex items-center text-green-600 text-sm font-medium">
                      <TrendingUp className="w-4 h-4 mr-1" />
                      {stat.trend}
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r bg-clip-text text-transparent" 
                         style={{ backgroundImage: `linear-gradient(to right, ${stat.color.replace('from-', '').replace(' to-', ' to ')})` }}>
                      {stat.value}
                    </div>
                    <div className="text-gray-700 font-medium text-lg">
                      {stat.label}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal direction="up" delay={600} className="mt-16 text-center">
          <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full">
            <span className="text-gray-700 font-medium mr-2">Join our mission and help us grow these numbers</span>
            <span className="text-blue-600 font-bold">→</span>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
