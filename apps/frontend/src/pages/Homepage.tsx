import React from 'react'
import { 
  ResizableNavbar, 
  HeroSection, 
  Button 
} from '@solosuite/ui'
import { Features } from '../components/Features'
import { Comparison } from '../components/Comparison'
import { Pricing } from '../components/Pricing'
import { CTA } from '../components/CTA'
import { Footer } from '../components/Footer'
import { navigation, features, competitors, pricing } from '../constants'

export const Homepage: React.FC = () => {
  const logo = (
    <div className="text-2xl font-bold text-white">
      SoloSuite
    </div>
  )

  const ctaButton = (
    <Button 
      variant="default"
      className="bg-white text-black hover:bg-gray-100"
    >
      Get Started Free
    </Button>
  )

  const primaryCTA = (
    <Button 
      size="lg"
      className="bg-white text-black hover:bg-gray-100 px-8 py-3 text-lg font-medium"
    >
      Start Free Trial
    </Button>
  )

  const secondaryCTA = (
    <Button 
      variant="outline" 
      size="lg"
      className="border-white/20 text-white hover:bg-white/10 px-8 py-3 text-lg"
    >
      Watch Demo
    </Button>
  )

  return (
    <div className="min-h-screen bg-black">
      <ResizableNavbar 
        logo={logo}
        navItems={navigation}
        ctaButton={ctaButton}
      />
      
      <HeroSection 
        title="Automate Your Freelance Admin"
        subtitle="🚀 All-in-One SaaS Platform"
        description="Stop juggling multiple tools. SoloSuite brings together invoicing, payments, scheduling, follow-ups, proposals, and CRM—so you can focus on your work, not your workflow."
        primaryCTA={primaryCTA}
        secondaryCTA={secondaryCTA}
      />

      <Features features={features} />
      
      <Comparison competitors={competitors} />
      
      <Pricing pricing={pricing} />
      
      <CTA />
      
      <Footer />
    </div>
  )
}
