'use client'

import { useState, useEffect } from 'react'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { Card, CardContent } from '@/components/ui/card'
import { GradientText } from '@/components/ui/gradient-text'
import { ScrollReveal } from '@/components/ui/scroll-reveal'
import { Heart, Users, Target, Sparkles, Globe, Award, TrendingUp } from 'lucide-react'
import { supabase } from '@/lib/supabase'

export default function AboutPage() {
  const [aboutData, setAboutData] = useState({
    countries_reached: 50,
    years_of_service: 25,
    our_values: [
      {
        icon: Heart,
        title: "God-Centered Mission",
        description: "We believe in the power of God's love to transform lives and communities through dedicated service.",
        color: "from-red-500 to-pink-500"
      },
      {
        icon: Users,
        title: "Partnership Approach",
        description: "We work alongside local churches and leaders to create sustainable, culturally relevant ministries.",
        color: "from-blue-500 to-cyan-500"
      },
      {
        icon: Target,
        title: "Strategic Impact",
        description: "Every missionary and project is carefully selected to maximize spiritual and community impact.",
        color: "from-purple-500 to-indigo-500"
      },
      {
        icon: Sparkles,
        title: "Excellence in Service",
        description: "We maintain high standards in training, support, and accountability for all our missionaries.",
        color: "from-green-500 to-emerald-500"
      }
    ],
    leadership_team: [
      {
        name: "Dr. Michael Thompson",
        title: "Executive Director",
        bio: "With over 20 years in missions leadership, Dr. Thompson guides our vision and strategic direction.",
        color: "from-blue-500 to-purple-500"
      },
      {
        name: "Sarah Martinez",
        title: "Director of Missionary Care",
        bio: "Sarah ensures our missionaries receive the support, training, and resources they need to thrive.",
        color: "from-purple-500 to-pink-500"
      },
      {
        name: "Rev. James Chen",
        title: "Director of International Partnerships",
        bio: "James develops and maintains relationships with our global partners and field offices.",
        color: "from-green-500 to-teal-500"
      }
    ],
    history: [
      {
        year: "1974",
        title: "Global Outreach International Founded",
        description: "Founded with a vision to support missionaries serving in remote areas."
      },
      {
        year: "1985",
        title: "Expanded to 15 Countries",
        description: "Established our first missionary training center and expanded to 15 countries."
      },
      {
        year: "2000",
        title: "Launched Digital Ministries",
        description: "Launched our digital ministry initiatives and reached 50 countries worldwide."
      },
      {
        year: "Today",
        title: "Global Impact",
        description: "368 missionaries serving in 68 countries, touching thousands of lives annually."
      }
    ]
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchAboutData()
  }, [])

  const fetchAboutData = async () => {
    try {
      const [homePageRes, aboutContentRes] = await Promise.all([
        supabase
          .from('home_page')
          .select('countries_reached, years_of_service, about_text')
          .single(),
        supabase
          .from('about_content')
          .select('*')
          .order('sort_order')
      ])

      if (homePageRes.data && !homePageRes.error) {
        setAboutData(prev => ({
          ...prev,
          ...homePageRes.data
        }))
      }

      if (aboutContentRes.data && !aboutContentRes.error) {
        const values = aboutContentRes.data.filter(item => item.content_type === 'value')
        const leaders = aboutContentRes.data.filter(item => item.content_type === 'leader')
        const history = aboutContentRes.data.filter(item => item.content_type === 'history_milestone')

        setAboutData(prev => ({
          ...prev,
          our_values: values,
          leadership_team: leaders,
          history: history
        }))
      }
    } catch (error) {
      console.error('Error fetching about data:', error)
    } finally {
      setLoading(false)
    }
  }

  const getIconComponent = (iconName: string) => {
    switch (iconName) {
      case 'Heart':
        return <Heart className="w-6 h-6 text-white" />
      case 'Users':
        return <Users className="w-6 h-6 text-white" />
      case 'Target':
        return <Target className="w-6 h-6 text-white" />
      case 'Sparkles':
        return <Sparkles className="w-6 h-6 text-white" />
      default:
        return <Heart className="w-6 h-6 text-white" />
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-blue-50/30 to-purple-50/30">
      <Header />
      
      <main>
        {/* Hero Section */}
        <section className="py-20">
          <div className="container mx-auto px-4 text-center">
            <ScrollReveal direction="up">
              <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full mb-6">
                <Globe className="w-4 h-4 mr-2 text-blue-600" />
                <span className="text-sm font-medium text-blue-700">Our Mission & Vision</span>
              </div>
              
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                <GradientText from="from-blue-600" to="to-purple-600">
                  About Global Outreach
                </GradientText>
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                Learn more about our mission, values, leadership, and history.
                For over 50 years, Global Outreach International has been dedicated to 
                <span className="font-semibold text-gray-900"> assisting, strengthening, and equipping</span> 
                those called to serve around the world.
              </p>
            </ScrollReveal>
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-20 bg-white/50 backdrop-blur-sm">
          <div className="container mx-auto px-4">
            <ScrollReveal direction="up" className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Mission</h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                To send the workers and support the harvest by empowering missionaries 
                to effectively show and share God's love across cultures.
              </p>
            </ScrollReveal>

            <div className="grid md:grid-cols-3 gap-8 text-center">
              <ScrollReveal direction="up" delay={100}>
                <div className="p-6">
                  <div className="text-4xl font-bold text-blue-600 mb-2">368</div>
                  <div className="text-gray-600">Missionaries Serving</div>
                </div>
              </ScrollReveal>
              <ScrollReveal direction="up" delay={200}>
                <div className="p-6">
                  <div className="text-4xl font-bold text-purple-600 mb-2">68</div>
                  <div className="text-gray-600">Countries Reached</div>
                </div>
              </ScrollReveal>
              <ScrollReveal direction="up" delay={300}>
                <div className="p-6">
                  <div className="text-4xl font-bold text-green-600 mb-2">50+</div>
                  <div className="text-gray-600">Years of Service</div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <ScrollReveal direction="up" className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Values</h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                The core principles that guide everything we do.
              </p>
            </ScrollReveal>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {aboutData.our_values.map((value, index) => (
                <ScrollReveal key={index} direction="up" delay={index * 100}>
                  <Card className="hover:shadow-2xl transition-all duration-500 border-0 bg-white/70 backdrop-blur-sm hover:scale-105">
                    <CardContent className="p-6 text-center">
                      <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-r ${value.color} shadow-lg mb-6`}>
                        {getIconComponent(value.icon)}
                      </div>
                      
                      <h3 className="text-xl font-bold text-gray-900 mb-4">
                        {value.title}
                      </h3>
                      
                      <p className="text-gray-600 leading-relaxed">
                        {value.description}
                      </p>
                    </CardContent>
                  </Card>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Leadership Section */}
        <section className="py-20 bg-white/50 backdrop-blur-sm">
          <div className="container mx-auto px-4">
            <ScrollReveal direction="up" className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Leadership Team</h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Meet the dedicated leaders guiding our mission.
              </p>
            </ScrollReveal>

            <div className="grid md:grid-cols-3 gap-8">
              {aboutData.leadership_team.map((leader, index) => (
                <ScrollReveal key={index} direction="up" delay={index * 100}>
                  <Card className="hover:shadow-2xl transition-all duration-500 border-0 bg-white/70 backdrop-blur-sm">
                    <CardContent className="p-6 text-center">
                      <div className={`inline-flex p-3 rounded-xl bg-gradient-to-r ${leader.color} shadow-lg mb-4`}>
                        <Award className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">
                        {leader.name}
                      </h3>
                      <div className="text-sm text-gray-500 mb-3">
                        {leader.title}
                      </div>
                      <p className="text-gray-600 leading-relaxed">
                        {leader.bio}
                      </p>
                    </CardContent>
                  </Card>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* History Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <ScrollReveal direction="up" className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Our History</h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                From humble beginnings to global impact.
              </p>
            </ScrollReveal>

            <div className="max-w-4xl mx-auto">
              <Card className="bg-white/70 backdrop-blur-sm">
                <CardContent className="p-8">
                  <div className="space-y-8">
                    <div className="border-l-4 border-blue-600 pl-6">
                      <div className="text-blue-600 font-bold mb-2">1974</div>
                      <p className="text-gray-700">Global Outreach International was founded with a vision to support missionaries serving in remote areas.</p>
                    </div>
                    <div className="border-l-4 border-purple-600 pl-6">
                      <div className="text-purple-600 font-bold mb-2">1985</div>
                      <p className="text-gray-700">Expanded to 15 countries and established our first missionary training center.</p>
                    </div>
                    <div className="border-l-4 border-green-600 pl-6">
                      <div className="text-green-600 font-bold mb-2">2000</div>
                      <p className="text-gray-700">Launched our digital ministry initiatives and reached 50 countries worldwide.</p>
                    </div>
                    <div className="border-l-4 border-orange-600 pl-6">
                      <div className="text-orange-600 font-bold mb-2">Today</div>
                      <p className="text-gray-700">368 missionaries serving in 68 countries, touching thousands of lives annually.</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  )
}
