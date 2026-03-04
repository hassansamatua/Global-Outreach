'use client'

import { useEffect, useRef } from 'react'

interface AnimatedGradientBgProps {
  children: React.ReactNode
  className?: string
}

export function AnimatedGradientBg({ children, className }: AnimatedGradientBgProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animationId: number
    let time = 0

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    const animate = () => {
      if (!ctx || !canvas) return

      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Create animated gradient orbs
      const orbs = [
        { x: Math.sin(time * 0.001) * 200 + canvas.width * 0.2, y: Math.cos(time * 0.001) * 200 + canvas.height * 0.3, r: 300, color: 'rgba(59, 130, 246, 0.1)' },
        { x: Math.sin(time * 0.001 + 2) * 200 + canvas.width * 0.8, y: Math.cos(time * 0.001 + 2) * 200 + canvas.height * 0.7, r: 250, color: 'rgba(147, 51, 234, 0.1)' },
        { x: Math.sin(time * 0.001 + 4) * 150 + canvas.width * 0.5, y: Math.cos(time * 0.001 + 4) * 150 + canvas.height * 0.5, r: 200, color: 'rgba(236, 72, 153, 0.1)' }
      ]

      orbs.forEach(orb => {
        const gradient = ctx.createRadialGradient(orb.x, orb.y, 0, orb.x, orb.y, orb.r)
        gradient.addColorStop(0, orb.color)
        gradient.addColorStop(1, 'transparent')
        ctx.fillStyle = gradient
        ctx.fillRect(0, 0, canvas.width, canvas.height)
      })

      time += 16
      animationId = requestAnimationFrame(animate)
    }

    resize()
    animate()

    window.addEventListener('resize', resize)

    return () => {
      window.removeEventListener('resize', resize)
      cancelAnimationFrame(animationId)
    }
  }, [])

  return (
    <div className={`relative ${className}`}>
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        style={{ zIndex: -1 }}
      />
      {children}
    </div>
  )
}
