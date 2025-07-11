import React from 'react'
import { Button, GlowingEffect } from '@solosuite/ui'

interface FeatureCardProps {
  icon: React.ElementType
  title: string
  description: string
  color: string
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon: Icon, title, description, color }) => {
  return (
    <GlowingEffect className="h-full">
      <div className="bg-gray-900 border border-white/10 rounded-xl p-6 h-full hover:border-white/20 transition-all duration-300">
        <div className={`w-12 h-12 rounded-lg bg-gradient-to-br from-white/10 to-white/5 flex items-center justify-center mb-4`}>
          <Icon className={`w-6 h-6 ${color}`} />
        </div>
        <h3 className="text-xl font-semibold text-white mb-3">{title}</h3>
        <p className="text-white/70 leading-relaxed">{description}</p>
      </div>
    </GlowingEffect>
  )
}

interface FeaturesProps {
  features: Array<{
    icon: React.ElementType
    title: string
    description: string
    color: string
  }>
}

export const Features: React.FC<FeaturesProps> = ({ features }) => {
  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-5xl font-bold text-white mb-6">
            Everything you need to run your 
            <span className="bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent">
              {" "}freelance business
            </span>
          </h2>
          <p className="text-lg text-white/70 max-w-2xl mx-auto">
            Stop juggling multiple tools. SoloSuite brings together all the essential features 
            freelancers need in one streamlined platform.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <FeatureCard key={index} {...feature} />
          ))}
        </div>

        <div className="text-center mt-16">
          <Button 
            variant="default" 
            size="lg"
            className="bg-white text-black hover:bg-gray-100 px-8 py-3 text-lg font-medium"
          >
            See All Features
          </Button>
        </div>
      </div>
    </section>
  )
}
