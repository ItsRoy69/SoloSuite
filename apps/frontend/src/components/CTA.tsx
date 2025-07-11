import React from 'react'
import { Button, GlowingEffect } from '@solosuite/ui'

export const CTA: React.FC = () => {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-black">
      <div className="max-w-4xl mx-auto">
        <GlowingEffect className="text-center">
          <div className="bg-gradient-to-b from-white/10 to-white/5 border border-white/20 rounded-2xl p-12">
            <h2 className="text-3xl sm:text-5xl font-bold text-white mb-6">
              Ready to streamline your 
              <span className="bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent">
                {" "}freelance workflow?
              </span>
            </h2>
            
            <p className="text-lg text-white/70 mb-8 max-w-2xl mx-auto">
              Join thousands of freelancers who've simplified their admin work with SoloSuite. 
              Start your free trial today and see the difference.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button 
                size="lg"
                className="bg-white text-black hover:bg-gray-100 px-8 py-3 text-lg font-medium"
              >
                Start Free Trial
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                className="border-white/20 text-white hover:bg-white/10 px-8 py-3 text-lg"
              >
                Schedule Demo
              </Button>
            </div>

            <div className="mt-8 text-center">
              <p className="text-white/50 text-sm">
                14-day free trial • No credit card required • Cancel anytime
              </p>
            </div>
          </div>
        </GlowingEffect>
      </div>
    </section>
  )
}
