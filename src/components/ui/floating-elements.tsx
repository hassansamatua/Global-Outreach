'use client'

import { useEffect, useState } from 'react'
import { Sparkles, Globe, Heart } from 'lucide-react'

interface FloatingElement {
  id: number
  icon: React.ReactNode
  x: number
  y: number
  size: number
  duration: number
  delay: number
}

export function FloatingElements() {
  const [elements, setElements] = useState<FloatingElement[]>([])

  useEffect(() => {
    const icons = [
      <Sparkles className="w-full h-full text-blue-400/30" />,
      <Globe className="w-full h-full text-purple-400/30" />,
      <Heart className="w-full h-full text-pink-400/30" />
    ]

    const newElements: FloatingElement[] = Array.from({ length: 12 }, (_, i) => ({
      id: i,
      icon: icons[i % icons.length],
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 20 + 10,
      duration: Math.random() * 20 + 10,
      delay: Math.random() * 5
    }))

    setElements(newElements)
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {elements.map((element) => (
        <div
          key={element.id}
          className="absolute animate-float"
          style={{
            left: `${element.x}%`,
            top: `${element.y}%`,
            width: `${element.size}px`,
            height: `${element.size}px`,
            animation: `float ${element.duration}s ease-in-out ${element.delay}s infinite`,
          }}
        >
          {element.icon}
        </div>
      ))}
      
      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
            opacity: 0.3;
          }
          25% {
            transform: translateY(-20px) rotate(90deg);
            opacity: 0.6;
          }
          50% {
            transform: translateY(0px) rotate(180deg);
            opacity: 0.3;
          }
          75% {
            transform: translateY(20px) rotate(270deg);
            opacity: 0.6;
          }
        }
      `}</style>
    </div>
  )
}
