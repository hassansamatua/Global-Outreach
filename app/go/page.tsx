import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { Card, CardContent } from '@/components/ui/card'
import { GradientText } from '@/components/ui/gradient-text'
import { ScrollReveal } from '@/components/ui/scroll-reveal'
import { Button } from '@/components/ui/button'
import { Plane, MapPin, Calendar, Users, Heart, ArrowRight, Globe, Compass, Target } from 'lucide-react'

export default function GoPage() {
  const opportunities = [
    {
      icon: Users,
      title: "Mission Trips",
      description: "Join short-term mission teams serving in various countries around the world.",
      duration: "1-3 weeks",
      locations: "Kenya, Philippines, Brazil, Thailand",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: Heart,
      title: "Volunteer Programs",
      description: "Serve locally or internationally through our structured volunteer programs.",
      duration: "3-12 months",
      locations: "Multiple locations",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: Target,
      title: "Internships",
      description: "Gain hands-on experience in missions work through our internship programs.",
      duration: "Summer or semester",
      locations: "Field offices worldwide",
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: Globe,
      title: "Long-Term Service",
      description: "Answer the call to long-term missionary service in cross-cultural settings.",
      duration: "2+ years",
      locations: "68 countries",
      color: "from-orange-500 to-red-500"
    }
  ]

  const upcomingTrips = [
    {
      title: "Kenya Church Planting",
      date: "July 15-30, 2024",
      location: "Nairobi, Kenya",
      teamSize: "12 people",
      focus: "Church planting and community outreach",
      status: "Open"
    },
    {
      title: "Philippines Medical Mission",
      date: "August 5-20, 2024",
      location: "Manila, Philippines",
      teamSize: "8 people",
      focus: "Medical clinics and health education",
      status: "Open"
    },
    {
      title: "Brazil Youth Camp",
      date: "September 10-17, 2024",
      location: "São Paulo, Brazil",
      teamSize: "15 people",
      focus: "Youth ministry and leadership training",
      status: "Limited"
    },
    {
      title: "Thailand Children's Ministry",
      date: "October 1-14, 2024",
      location: "Chiang Mai, Thailand",
      teamSize: "10 people",
      focus: "Children's programs and education",
      status: "Open"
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
              <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full mb-6">
                <Compass className="w-4 h-4 mr-2 text-blue-600" />
                <span className="text-sm font-medium text-blue-700">Go and Make Disciples</span>
              </div>
              
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                <GradientText from="from-blue-600" to="to-purple-600">
                  Go Global
                </GradientText>
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed mb-8">
                Answer the call to serve. Whether you're called to short-term missions 
                or long-term service, we have opportunities for you to make a global impact.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 text-lg rounded-full shadow-lg hover:shadow-blue-500/25 transform hover:scale-105 transition-all duration-300">
                  Explore Opportunities
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
                <Button size="lg" variant="outline" className="border-2 border-gray-300 text-gray-700 hover:border-gray-400 hover:bg-gray-50 px-8 py-4 text-lg rounded-full">
                  Apply Now
                </Button>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Opportunities Section */}
        <section className="py-20 bg-white/50 backdrop-blur-sm">
          <div className="container mx-auto px-4">
            <ScrollReveal direction="up" className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Ways to Go</h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Find the perfect opportunity that matches your calling and availability.
              </p>
            </ScrollReveal>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {opportunities.map((opportunity, index) => (
                <ScrollReveal key={index} direction="up" delay={index * 100}>
                  <Card className="hover:shadow-2xl transition-all duration-500 border-0 bg-white/70 backdrop-blur-sm hover:scale-105">
                    <CardContent className="p-6">
                      <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-r ${opportunity.color} shadow-lg mb-6`}>
                        <opportunity.icon className="w-6 h-6 text-white" />
                      </div>
                      
                      <h3 className="text-xl font-bold text-gray-900 mb-4">
                        {opportunity.title}
                      </h3>
                      
                      <p className="text-gray-600 mb-6 leading-relaxed">
                        {opportunity.description}
                      </p>
                      
                      <div className="space-y-3 text-sm">
                        <div className="flex items-center text-gray-600">
                          <Calendar className="w-4 h-4 mr-2 text-blue-500" />
                          {opportunity.duration}
                        </div>
                        <div className="flex items-center text-gray-600">
                          <MapPin className="w-4 h-4 mr-2 text-purple-500" />
                          {opportunity.locations}
                        </div>
                      </div>
                      
                      <Button className="w-full mt-6">
                        Learn More
                      </Button>
                    </CardContent>
                  </Card>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Upcoming Trips Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <ScrollReveal direction="up" className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Upcoming Mission Trips</h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Join one of our upcoming mission trips and experience cross-cultural service.
              </p>
            </ScrollReveal>

            <div className="grid md:grid-cols-2 gap-8">
              {upcomingTrips.map((trip, index) => (
                <ScrollReveal key={index} direction="up" delay={index * 100}>
                  <Card className="hover:shadow-2xl transition-all duration-500 border-0 bg-white/70 backdrop-blur-sm">
                    <CardContent className="p-8">
                      <div className="flex justify-between items-start mb-6">
                        <div>
                          <h3 className="text-xl font-bold text-gray-900 mb-2">
                            {trip.title}
                          </h3>
                          <p className="text-gray-600 leading-relaxed">
                            {trip.focus}
                          </p>
                        </div>
                        <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                          trip.status === 'Open' 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-yellow-100 text-yellow-800'
                        }`}>
                          {trip.status}
                        </div>
                      </div>
                      
                      <div className="space-y-3 mb-6">
                        <div className="flex items-center text-gray-600">
                          <Calendar className="w-4 h-4 mr-2" />
                          {trip.date}
                        </div>
                        <div className="flex items-center text-gray-600">
                          <MapPin className="w-4 h-4 mr-2" />
                          {trip.location}
                        </div>
                        <div className="flex items-center text-gray-600">
                          <Users className="w-4 h-4 mr-2" />
                          Team size: {trip.teamSize}
                        </div>
                      </div>
                      
                      <div className="flex gap-3">
                        <Button className="flex-1">
                          Apply Now
                        </Button>
                        <Button variant="outline" className="flex-1">
                          Learn More
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="py-20 bg-white/50 backdrop-blur-sm">
          <div className="container mx-auto px-4">
            <ScrollReveal direction="up" className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">How to Get Started</h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Your journey to global service starts with these simple steps.
              </p>
            </ScrollReveal>

            <div className="grid md:grid-cols-4 gap-8">
              {[
                { step: "1", title: "Explore", description: "Discover opportunities that match your calling and gifts." },
                { step: "2", title: "Apply", description: "Complete our application process and background check." },
                { step: "3", title: "Prepare", description: "Attend training and orientation for your chosen program." },
                { step: "4", title: "Go", description: "Embark on your journey and make a global impact." }
              ].map((item, index) => (
                <ScrollReveal key={index} direction="up" delay={index * 100}>
                  <div className="text-center">
                    <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                      {item.step}
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20">
          <div className="container mx-auto px-4 text-center">
            <ScrollReveal direction="up">
              <Card className="bg-gradient-to-r from-blue-600 to-purple-600 text-white border-0 max-w-4xl mx-auto">
                <CardContent className="p-12">
                  <h2 className="text-3xl md:text-4xl font-bold mb-6">
                    Ready to Answer the Call?
                  </h2>
                  <p className="text-xl mb-8 opacity-90">
                    Take the first step toward your global mission journey today.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 text-lg rounded-full">
                      Start Your Application
                    </Button>
                    <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4 text-lg rounded-full">
                      Talk to a Advisor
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
