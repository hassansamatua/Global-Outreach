import { cn } from "@/lib/utils"

interface GlassEffectProps {
  children: React.ReactNode
  className?: string
  blur?: "sm" | "md" | "lg" | "xl"
  opacity?: number
}

export function GlassEffect({ 
  children, 
  className, 
  blur = "md",
  opacity = 0.1 
}: GlassEffectProps) {
  const blurClasses = {
    sm: "backdrop-blur-sm",
    md: "backdrop-blur-md", 
    lg: "backdrop-blur-lg",
    xl: "backdrop-blur-xl"
  }

  return (
    <div 
      className={cn(
        "bg-white/10 border border-white/20",
        blurClasses[blur],
        className
      )}
      style={{ backgroundColor: `rgba(255, 255, 255, ${opacity})` }}
    >
      {children}
    </div>
  )
}
