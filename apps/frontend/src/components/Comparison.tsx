import React from 'react'
import { Button, GlowingEffect } from '@solosuite/ui'
import { Check, X } from 'lucide-react'

interface Competitor {
  name: string
  pros: string[]
  cons: string[]
  pricing: string
  highlight?: boolean
}

interface ComparisonProps {
  competitors: Competitor[]
}

const ComparisonCard: React.FC<{ competitor: Competitor }> = ({ competitor }) => {
  return (
    <div className={`relative ${competitor.highlight ? 'order-first lg:order-none' : ''}`}>
      {competitor.highlight && (
        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
          <span className="bg-white text-black px-4 py-2 rounded-full text-sm font-medium">
            That's Us! 🚀
          </span>
        </div>
      )}
      
      <GlowingEffect>
        <div className={`bg-gray-900 border rounded-xl p-6 h-full ${
          competitor.highlight 
            ? 'border-white/30 bg-gradient-to-b from-white/5 to-gray-900' 
            : 'border-white/10'
        }`}>
          <div className="text-center mb-6">
            <h3 className="text-xl font-bold text-white mb-2">{competitor.name}</h3>
            <div className="text-2xl font-bold text-white">{competitor.pricing}</div>
          </div>

          <div className="space-y-4">
            <div>
              <h4 className="text-green-400 font-medium mb-2 flex items-center">
                <Check className="w-4 h-4 mr-2" />
                Pros
              </h4>
              <ul className="space-y-1">
                {competitor.pros.map((pro, index) => (
                  <li key={index} className="text-white/70 text-sm">• {pro}</li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-red-400 font-medium mb-2 flex items-center">
                <X className="w-4 h-4 mr-2" />
                Cons
              </h4>
              <ul className="space-y-1">
                {competitor.cons.map((con, index) => (
                  <li key={index} className="text-white/70 text-sm">• {con}</li>
                ))}
              </ul>
            </div>
          </div>

          {competitor.highlight && (
            <div className="mt-6 pt-6 border-t border-white/10">
              <Button 
                variant="default" 
                className="w-full bg-white text-black hover:bg-gray-100"
              >
                Get Started Free
              </Button>
            </div>
          )}
        </div>
      </GlowingEffect>
    </div>
  )
}

export const Comparison: React.FC<ComparisonProps> = ({ competitors }) => {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-5xl font-bold text-white mb-6">
            Why choose 
            <span className="bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent">
              {" "}SoloSuite?
            </span>
          </h2>
          <p className="text-lg text-white/70 max-w-2xl mx-auto">
            We've analyzed the competition so you don't have to. See how SoloSuite 
            compares to other freelancer tools.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {competitors.map((competitor, index) => (
            <ComparisonCard key={index} competitor={competitor} />
          ))}
        </div>
      </div>
    </section>
  )
}
