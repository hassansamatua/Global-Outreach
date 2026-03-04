import { Hero } from '@/components/Hero'
import { Stats } from '@/components/Stats'
import { About } from '@/components/About'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { FloatingElements } from '@/components/ui/floating-elements'
import { ParticleBackground } from '@/components/ui/particle-background'

export default function Home() {
  return (
    <div className="min-h-screen relative bg-gradient-to-br from-white via-blue-50/30 to-purple-50/30">
      <ParticleBackground />
      <FloatingElements />
      <div className="relative z-10">
        <Header />
        <main>
          <Hero />
          <Stats />
          <About />
        </main>
        <Footer />
      </div>
    </div>
  )
}
