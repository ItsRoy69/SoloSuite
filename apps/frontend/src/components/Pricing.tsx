import React from 'react'
import { Button, GlowingEffect } from '@solosuite/ui'
import { Check } from 'lucide-react'

interface PricingTier {
  name: string
  price: string
  period: string
  features: string[]
  cta: string
  popular: boolean
}

interface PricingProps {
  pricing: {
    free: PricingTier
    pro: PricingTier
    enterprise: PricingTier
  }
}

const PricingCard: React.FC<{ tier: PricingTier }> = ({ tier }) => {
  return (
    <div className={`relative ${tier.popular ? 'order-first lg:order-none' : ''}`}>
      {tier.popular && (
        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
          <span className="bg-white text-black px-4 py-2 rounded-full text-sm font-medium">
            Most Popular
          </span>
        </div>
      )}
      
      <GlowingEffect>
        <div className={`bg-gray-900 border rounded-xl p-8 h-full ${
          tier.popular 
            ? 'border-white/30 bg-gradient-to-b from-white/5 to-gray-900' 
            : 'border-white/10'
        }`}>
          <div className="text-center mb-8">
            <h3 className="text-xl font-bold text-white mb-4">{tier.name}</h3>
            <div className="mb-2">
              <span className="text-4xl font-bold text-white">{tier.price}</span>
              <span className="text-white/70 ml-1">/{tier.period}</span>
            </div>
          </div>

          <ul className="space-y-4 mb-8">
            {tier.features.map((feature, index) => (
              <li key={index} className="flex items-start">
                <Check className="w-5 h-5 text-green-400 mr-3 mt-0.5 flex-shrink-0" />
                <span className="text-white/80">{feature}</span>
              </li>
            ))}
          </ul>

          <Button 
            variant={tier.popular ? "default" : "outline"}
            className={`w-full ${
              tier.popular 
                ? 'bg-white text-black hover:bg-gray-100' 
                : 'border-white/20 text-white hover:bg-white/10'
            }`}
          >
            {tier.cta}
          </Button>
        </div>
      </GlowingEffect>
    </div>
  )
}

export const Pricing: React.FC<PricingProps> = ({ pricing }) => {
  return (
    <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8 bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-5xl font-bold text-white mb-6">
            Simple, transparent 
            <span className="bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent">
              {" "}pricing
            </span>
          </h2>
          <p className="text-lg text-white/70 max-w-2xl mx-auto">
            Choose the plan that fits your freelance business. Start free, 
            upgrade when you're ready to scale.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <PricingCard tier={pricing.free} />
          <PricingCard tier={pricing.pro} />
          <PricingCard tier={pricing.enterprise} />
        </div>

        <div className="text-center mt-12">
          <p className="text-white/60 text-sm">
            All plans include a 14-day free trial. No credit card required.
          </p>
        </div>
      </div>
    </section>
  )
}
