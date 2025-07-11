import React from "react"
import { cn } from "../../utils"

interface GlowingEffectProps {
  children: React.ReactNode
  className?: string
  glowColor?: string
}

export const GlowingEffect: React.FC<GlowingEffectProps> = ({ 
  children, 
  className,
  glowColor = "white"
}) => {
  return (
    <div className={cn("relative group", className)}>
      <div 
        className={cn(
          "absolute -inset-0.5 rounded-lg opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-tilt",
          glowColor === "white" ? "bg-gradient-to-r from-white to-gray-300" : `bg-gradient-to-r from-${glowColor}-400 to-${glowColor}-600`
        )}
        style={{
          filter: "blur(1px)",
        }}
      />
      <div className="relative">
        {children}
      </div>
    </div>
  )
}
