import { Button } from './ui/button'
import { Card, CardContent } from './ui/card'
import { GradientText } from './ui/gradient-text'
import { Heart, Users, Target, Sparkles, ArrowRight, CheckCircle } from 'lucide-react'

export function About() {
  const benefits = [
    {
      icon: Heart,
      title: "Our 100% Promise",
      description: "Every dollar donated to your ministry goes directly to your ministry - no administrative fees taken from support.",
      color: "from-red-500 to-pink-500"
    },
    {
      icon: Target,
      title: "Choose Your Assignment",
      description: "Select the ministry and location where you feel called to serve, with guidance and support every step of the way.",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: Users,
      title: "Personal Support Team",
      description: "Dedicated staff who walk alongside you from preparation through deployment and beyond.",
      color: "from-purple-500 to-indigo-500"
    },
    {
      icon: Sparkles,
      title: "Comprehensive Training",
      description: "Cross-cultural preparation, language acquisition, and ministry skills development.",
      color: "from-yellow-500 to-orange-500"
    }
  ]

  return (
    <section className="py-24 bg-gradient-to-br from-white via-blue-50/30 to-purple-50/30">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full mb-6">
            <Sparkles className="w-4 h-4 mr-2 text-purple-600" />
            <span className="text-sm font-medium text-purple-700">Your Mission Journey Starts Here</span>
          </div>
          
          <h2 className="text-4xl md:text-6xl font-bold mb-8 leading-tight">
            <GradientText from="from-blue-600" to="to-purple-600">
              What Does It Look Like
            </GradientText>
            <br />
            <GradientText from="from-purple-600" to="to-pink-600">
              To Become a Missionary?
            </GradientText>
          </h2>
          
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed mb-12">
            The Lord is using people like you to accomplish His work around the world. 
            Being a missionary means using your God-given skills and experiences to 
            <span className="font-semibold text-gray-900"> show and share God's love</span> 
            across cultures and communities.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {benefits.map((benefit, index) => (
            <Card key={index} className="group hover:shadow-2xl transition-all duration-500 border-0 bg-white/70 backdrop-blur-sm hover:scale-105">
              <CardContent className="p-8 text-center">
                <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-r ${benefit.color} shadow-lg mb-6`}>
                  <benefit.icon className="w-8 h-8 text-white" />
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  {benefit.title}
                </h3>
                
                <p className="text-gray-600 leading-relaxed">
                  {benefit.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main CTA Section */}
        <div className="relative mb-20">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl transform rotate-1" />
          <Card className="relative bg-white border-0 shadow-2xl rounded-3xl overflow-hidden">
            <CardContent className="p-12 lg:p-16">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div>
                  <h3 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                    Let Us Come Alongside You
                  </h3>
                  
                  <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                    As you prepare for cross-cultural ministry, we provide comprehensive support, 
                    training, and resources to help you succeed in your calling. 
                    From initial inquiry to long-term success, we're with you every step.
                  </p>

                  <div className="space-y-4 mb-8">
                    <div className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                      <span className="text-gray-700">Personalized ministry placement</span>
                    </div>
                    <div className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                      <span className="text-gray-700">Comprehensive pre-field training</span>
                    </div>
                    <div className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                      <span className="text-gray-700">Ongoing field support and development</span>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4">
                    <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 text-lg rounded-full shadow-lg hover:shadow-blue-500/25 transform hover:scale-105 transition-all duration-300">
                      Become a Missionary
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </Button>
                    <Button size="lg" variant="outline" className="border-2 border-gray-300 text-gray-700 hover:border-gray-400 hover:bg-gray-50 px-8 py-4 text-lg rounded-full">
                      Get Started
                    </Button>
                  </div>
                </div>
                
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-100 to-purple-100 rounded-2xl transform rotate-3" />
                  <div className="relative bg-white rounded-2xl p-8 shadow-lg">
                    <div className="text-center">
                      <div className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
                        50+
                      </div>
                      <div className="text-gray-600 mb-6">Years of Experience</div>
                      <div className="text-3xl font-bold text-gray-900 mb-2">
                        1000+
                      </div>
                      <div className="text-gray-600">
                        Missionaries Trained & Deployed
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Final CTA */}
        <div className="text-center">
          <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-green-100 to-blue-100 rounded-full">
            <span className="text-gray-700 font-medium mr-2">Ready to answer the call?</span>
            <span className="text-green-600 font-bold">Start Your Journey →</span>
          </div>
        </div>
      </div>
    </section>
  )
}
