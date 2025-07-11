import React from "react"
import { cn } from "../../utils"

interface HeroSectionProps {
  title: string
  subtitle: string
  description: string
  primaryCTA: React.ReactNode
  secondaryCTA?: React.ReactNode
  backgroundGlow?: boolean
  className?: string
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  title,
  subtitle,
  description,
  primaryCTA,
  secondaryCTA,
  backgroundGlow = true,
  className
}) => {
  return (
    <section className={cn(
      "relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8",
      "bg-black text-white overflow-hidden",
      className
    )}>
      {/* Background Glow Effect */}
      {backgroundGlow && (
        <>
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
        </>
      )}

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Subtitle */}
        <div className="mb-6">
          <span className="inline-block px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium text-white/80 border border-white/20">
            {subtitle}
          </span>
        </div>

        {/* Main Title */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-b from-white to-white/60 bg-clip-text text-transparent leading-tight">
          {title}
        </h1>

        {/* Description */}
        <p className="text-lg sm:text-xl text-white/70 mb-8 max-w-2xl mx-auto leading-relaxed">
          {description}
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          {primaryCTA}
          {secondaryCTA}
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/50 rounded-full mt-2 animate-bounce" />
        </div>
      </div>
    </section>
  )
}
