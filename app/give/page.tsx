import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { Card, CardContent } from '@/components/ui/card'
import { GradientText } from '@/components/ui/gradient-text'
import { ScrollReveal } from '@/components/ui/scroll-reveal'
import { Button } from '@/components/ui/button'
import { Heart, Globe, Users, Target, ArrowRight, CreditCard, Banknote, Repeat } from 'lucide-react'
import Image from 'next/image'

export default function GivePage() {
  const givingOptions = [
    {
      icon: CreditCard,
      title: "One-Time Gift",
      description: "Make a single donation to support our missionaries and projects.",
      features: ["Secure online payment", "Tax-deductible", "Immediate impact"],
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: Repeat,
      title: "Monthly Partnership",
      description: "Become a monthly partner and provide consistent support for missionaries.",
      features: ["Sustainable support", "Easy to manage", "Greater impact"],
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: Target,
      title: "Project Support",
      description: "Give directly to specific projects that interest you most.",
      features: ["Track progress", "Targeted impact", "Project updates"],
      color: "from-green-500 to-emerald-500"
    }
  ]

  const impactAreas = [
    {
      title: "Church Planting",
      description: "Support the establishment of new churches in unreached areas.",
      amount: "$25,000",
      goal: "$50,000",
      image: "/images/impact/church-planting.jpg"
    },
    {
      title: "Medical Missions",
      description: "Provide healthcare and medical supplies to underserved communities.",
      amount: "$35,000",
      goal: "$40,000",
      image: "/images/impact/medical-missions.jpg"
    },
    {
      title: "Education",
      description: "Fund schools and educational programs for children in need.",
      amount: "$15,000",
      goal: "$30,000",
      image: "/images/impact/education.jpg"
    },
    {
      title: "Clean Water",
      description: "Bring clean drinking water to villages without access.",
      amount: "$20,000",
      goal: "$25,000",
      image: "/images/impact/clean-water.jpg"
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-blue-50/30 to-purple-50/30">
      <Header />
      
      <main>
        {/* Hero Section */}
        <section className="py-20">
          <div className="container mx-auto px-4 text-center">
            <ScrollReveal direction="up">
              <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-green-100 to-blue-100 rounded-full mb-6">
                <Heart className="w-4 h-4 mr-2 text-green-600" />
                <span className="text-sm font-medium text-green-700">Make a Difference Today</span>
              </div>
              
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                <GradientText from="from-green-600" to="to-blue-600">
                  Give to Global Outreach
                </GradientText>
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed mb-8">
                Your generosity enables missionaries to serve effectively and brings 
                hope to communities around the world.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white px-8 py-4 text-lg rounded-full shadow-lg hover:shadow-green-500/25 transform hover:scale-105 transition-all duration-300">
                  Give Now
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
                <Button size="lg" variant="outline" className="border-2 border-gray-300 text-gray-700 hover:border-gray-400 hover:bg-gray-50 px-8 py-4 text-lg rounded-full">
                  Become a Partner
                </Button>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Giving Options */}
        <section className="py-20 bg-white/50 backdrop-blur-sm">
          <div className="container mx-auto px-4">
            <ScrollReveal direction="up" className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Ways to Give</h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Choose the giving option that works best for you.
              </p>
            </ScrollReveal>

            <div className="grid md:grid-cols-3 gap-8">
              {givingOptions.map((option, index) => (
                <ScrollReveal key={index} direction="up" delay={index * 100}>
                  <Card className="hover:shadow-2xl transition-all duration-500 border-0 bg-white/70 backdrop-blur-sm hover:scale-105">
                    <CardContent className="p-8">
                      <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-r ${option.color} shadow-lg mb-6`}>
                        <option.icon className="w-6 h-6 text-white" />
                      </div>
                      
                      <h3 className="text-xl font-bold text-gray-900 mb-4">
                        {option.title}
                      </h3>
                      
                      <p className="text-gray-600 mb-6 leading-relaxed">
                        {option.description}
                      </p>
                      
                      <ul className="space-y-2 mb-6">
                        {option.features.map((feature, idx) => (
                          <li key={idx} className="flex items-center text-sm text-gray-600">
                            <div className="w-1.5 h-1.5 bg-green-500 rounded-full mr-2" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                      
                      <Button className="w-full">
                        Choose This Option
                      </Button>
                    </CardContent>
                  </Card>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Current Impact */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <ScrollReveal direction="up" className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Current Impact Areas</h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                See how your giving is making a difference right now.
              </p>
            </ScrollReveal>

            <div className="grid md:grid-cols-2 gap-8">
              {impactAreas.map((area, index) => (
                <ScrollReveal key={index} direction="up" delay={index * 100}>
                  <Card className="hover:shadow-2xl transition-all duration-500 border-0 bg-white/70 backdrop-blur-sm hover:scale-105">
                    <CardContent className="p-0">
                      <div className="relative h-48">
                        <Image
                          src={area.image}
                          alt={area.title}
                          fill
                          className="object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                        <div className="absolute bottom-4 left-4 right-4">
                          <div className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded inline-block mb-2">
                            Active
                          </div>
                        </div>
                      </div>
                      
                      <div className="p-6">
                        <h3 className="text-xl font-bold text-gray-900 mb-2">
                          {area.title}
                        </h3>
                        
                        <p className="text-gray-600 leading-relaxed mb-6">
                          {area.description}
                        </p>
                        
                        <div className="mb-6">
                          <div className="flex justify-between text-sm text-gray-600 mb-2">
                            <span>Progress</span>
                            <span>
                              {area.amount} / {area.goal}
                            </span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div
                              className="bg-green-600 h-2 rounded-full"
                              style={{
                                width: `${Math.min((parseInt(area.amount.replace(/[^0-9]/g, '')) / parseInt(area.goal.replace(/[^0-9]/g, ''))) * 100, 100)}%`
                              }}
                            />
                          </div>
                        </div>
                        
                        <Button className="w-full">
                          Support This Area
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Why Give Section */}
        <section className="py-20 bg-white/50 backdrop-blur-sm">
          <div className="container mx-auto px-4">
            <ScrollReveal direction="up" className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Why Your Giving Matters</h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Every gift makes an eternal difference in someone's life.
              </p>
            </ScrollReveal>

            <div className="grid md:grid-cols-3 gap-8 text-center">
              <ScrollReveal direction="up" delay={100}>
                <div className="p-6">
                  <div className="text-4xl font-bold text-blue-600 mb-4">100%</div>
                  <p className="text-gray-600">
                    Of every dollar goes directly to missionary support and projects
                  </p>
                </div>
              </ScrollReveal>
              <ScrollReveal direction="up" delay={200}>
                <div className="p-6">
                  <div className="text-4xl font-bold text-purple-600 mb-4">25,000+</div>
                  <p className="text-gray-600">
                    Lives impacted annually through our missionary work
                  </p>
                </div>
              </ScrollReveal>
              <ScrollReveal direction="up" delay={300}>
                <div className="p-6">
                  <div className="text-4xl font-bold text-green-600 mb-4">68</div>
                  <p className="text-gray-600">
                    Countries reached with the gospel through our partners
                  </p>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20">
          <div className="container mx-auto px-4 text-center">
            <ScrollReveal direction="up">
              <Card className="bg-gradient-to-r from-green-600 to-blue-600 text-white border-0 max-w-4xl mx-auto">
                <CardContent className="p-12">
                  <h2 className="text-3xl md:text-4xl font-bold mb-6">
                    Ready to Make an Impact?
                  </h2>
                  <p className="text-xl mb-8 opacity-90">
                    Join us in our mission to reach the world with God's love.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button size="lg" className="bg-white text-green-600 hover:bg-gray-100 px-8 py-4 text-lg rounded-full">
                      Give Your First Gift
                    </Button>
                    <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-green-600 px-8 py-4 text-lg rounded-full">
                      Learn More
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </ScrollReveal>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  )
}
