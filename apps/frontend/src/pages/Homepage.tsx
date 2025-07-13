import React from 'react'
import { Link } from 'react-router-dom'
import {
    Button,
    GlowingEffect
} from '@solosuite/ui'
import { navigation, features } from '../constants'
import { ResizableNavbar } from '@solosuite/ui/components/aceternity/resizable-navbar'

export const Homepage: React.FC = () => {
    const logo = (
        <div className="text-2xl font-bold text-white">
            SoloSuite
        </div>
    )

    const ctaButton = (
        <Link to="/signup">
            <Button
                variant="default"
                className="bg-white text-black hover:bg-gray-100"
            >
                Get Started Free
            </Button>
        </Link>
    )   

    return (
        <div className="min-h-screen bg-black">
            <ResizableNavbar
                logo={logo}
                navItems={navigation}
                ctaButton={ctaButton}
            />



            {/* Hero Section */}
            <section className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-24">
                {/* Background Glow Effects */}
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl" />

                <div className="relative z-10 max-w-4xl mx-auto text-center">
                    {/* Subtitle */}
                    <div className="mb-6">
                        <span className="inline-block px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium text-white/80 border border-white/20">
                            🚀 All-in-One SaaS Platform
                        </span>
                    </div>

                    {/* Main Title */}
                    <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-b from-white to-white/60 bg-clip-text text-transparent leading-tight">
                        Automate Your 
                        <br />
                        <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                            Freelance Business
                        </span>
                    </h1>

                    {/* Description */}
                    <p className="text-lg sm:text-xl text-white/70 mb-8 max-w-2xl mx-auto leading-relaxed">
                        Stop juggling multiple tools. SoloSuite brings together invoicing, payments, scheduling, follow-ups, proposals, and CRM—so you can focus on your work, not your workflow.
                    </p>

                    {/* CTA Buttons with Glowing Effect */}
                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
                        <GlowingEffect disabled={false} className="inline-block">
                            <Link to="/signup" className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white px-8 py-4 text-lg font-medium rounded-lg transition-all duration-200 inline-block shadow-lg">
                                Start Free Trial
                            </Link>
                        </GlowingEffect>

                        <Link to="/login" className="border border-white/20 text-white hover:bg-white/10 px-8 py-4 text-lg rounded-lg transition-all duration-200 inline-block backdrop-blur-sm">
                            Sign In
                        </Link>
                    </div>

                    {/* Trust Indicators */}
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-white/60 text-sm">
                        <div className="flex items-center gap-2">
                            <svg className="w-4 h-4 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                            No credit card required
                        </div>
                        <div className="flex items-center gap-2">
                            <svg className="w-4 h-4 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                            14-day free trial
                        </div>
                        <div className="flex items-center gap-2">
                            <svg className="w-4 h-4 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                            Cancel anytime
                        </div>
                    </div>
                </div>

                {/* Scroll Indicator */}
                <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
                    <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
                        <div className="w-1 h-3 bg-white/50 rounded-full mt-2 animate-bounce" />
                    </div>
                </div>
            </section>

            {/* Features Section with Glowing Cards */}
            <section id="features" className="py-20 px-4 sm:px-6 lg:px-8">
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
                        {/* Feature Card 1 */}
                        <GlowingEffect disabled={false} proximity={100} spread={30}>
                            <div className="bg-gray-900 border border-white/10 rounded-xl p-6 h-full hover:border-white/20 transition-all duration-300">
                                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-400/20 to-blue-600/20 flex items-center justify-center mb-4">
                                    <div className="w-6 h-6 bg-blue-400 rounded" />
                                </div>
                                <h3 className="text-xl font-semibold text-white mb-3">Invoice & Payments</h3>
                                <p className="text-white/70 leading-relaxed">Create professional invoices with Stripe integration for seamless payments</p>
                            </div>
                        </GlowingEffect>

                        {/* Feature Card 2 */}
                        <GlowingEffect disabled={false} proximity={100} spread={30}>
                            <div className="bg-gray-900 border border-white/10 rounded-xl p-6 h-full hover:border-white/20 transition-all duration-300">
                                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-green-400/20 to-green-600/20 flex items-center justify-center mb-4">
                                    <div className="w-6 h-6 bg-green-400 rounded" />
                                </div>
                                <h3 className="text-xl font-semibold text-white mb-3">Smart Scheduling</h3>
                                <p className="text-white/70 leading-relaxed">Calendar integration with Google Calendar sync and public booking links</p>
                            </div>
                        </GlowingEffect>

                        {/* Feature Card 3 */}
                        <GlowingEffect disabled={false} proximity={100} spread={30}>
                            <div className="bg-gray-900 border border-white/10 rounded-xl p-6 h-full hover:border-white/20 transition-all duration-300">
                                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-purple-400/20 to-purple-600/20 flex items-center justify-center mb-4">
                                    <div className="w-6 h-6 bg-purple-400 rounded" />
                                </div>
                                <h3 className="text-xl font-semibold text-white mb-3">Automated Follow-ups</h3>
                                <p className="text-white/70 leading-relaxed">Never miss a follow-up with automated email sequences and tracking</p>
                            </div>
                        </GlowingEffect>

                        {/* Feature Card 4 */}
                        <GlowingEffect disabled={false} proximity={100} spread={30}>
                            <div className="bg-gray-900 border border-white/10 rounded-xl p-6 h-full hover:border-white/20 transition-all duration-300">
                                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-orange-400/20 to-orange-600/20 flex items-center justify-center mb-4">
                                    <div className="w-6 h-6 bg-orange-400 rounded" />
                                </div>
                                <h3 className="text-xl font-semibold text-white mb-3">Proposals & Contracts</h3>
                                <p className="text-white/70 leading-relaxed">Ready-to-use templates for proposals and contracts to close deals faster</p>
                            </div>
                        </GlowingEffect>

                        {/* Feature Card 5 */}
                        <GlowingEffect disabled={false} proximity={100} spread={30}>
                            <div className="bg-gray-900 border border-white/10 rounded-xl p-6 h-full hover:border-white/20 transition-all duration-300">
                                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-pink-400/20 to-pink-600/20 flex items-center justify-center mb-4">
                                    <div className="w-6 h-6 bg-pink-400 rounded" />
                                </div>
                                <h3 className="text-xl font-semibold text-white mb-3">Client CRM</h3>
                                <p className="text-white/70 leading-relaxed">Keep track of client details, project status, and communication history</p>
                            </div>
                        </GlowingEffect>

                        {/* Feature Card 6 */}
                        <GlowingEffect disabled={false} proximity={100} spread={30}>
                            <div className="bg-gray-900 border border-white/10 rounded-xl p-6 h-full hover:border-white/20 transition-all duration-300">
                                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-yellow-400/20 to-yellow-600/20 flex items-center justify-center mb-4">
                                    <div className="w-6 h-6 bg-yellow-400 rounded" />
                                </div>
                                <h3 className="text-xl font-semibold text-white mb-3">Analytics Dashboard</h3>
                                <p className="text-white/70 leading-relaxed">Track payments, meetings, and business growth with detailed analytics</p>
                            </div>
                        </GlowingEffect>
                    </div>

                    <div className="text-center mt-16">
                        <GlowingEffect disabled={false}>
                            <Link to="/signup" className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white px-8 py-3 text-lg font-medium rounded-lg transition-all duration-200 inline-block">
                                Get Started Free
                            </Link>
                        </GlowingEffect>
                    </div>
                </div>
            </section>

            {/* Testimonials Section */}
            <section className="py-20 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl sm:text-5xl font-bold text-white mb-6">
                            Loved by <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">freelancers</span> worldwide
                        </h2>
                        <p className="text-lg text-white/70 max-w-2xl mx-auto">
                            See what our users have to say about streamlining their freelance business with SoloSuite.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <GlowingEffect disabled={false} proximity={100} spread={30}>
                            <div className="bg-gray-900 border border-white/10 rounded-xl p-6 h-full">
                                <div className="flex items-center mb-4">
                                    <div className="w-10 h-10 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full flex items-center justify-center text-white font-bold">
                                        S
                                    </div>
                                    <div className="ml-3">
                                        <p className="text-white font-medium">Sarah Johnson</p>
                                        <p className="text-white/60 text-sm">Web Designer</p>
                                    </div>
                                </div>
                                <p className="text-white/70 leading-relaxed">
                                    "SoloSuite has completely transformed how I manage my freelance business. The automated follow-ups alone have increased my conversion rate by 40%."
                                </p>
                                <div className="flex text-yellow-400 mt-4">
                                    ★★★★★
                                </div>
                            </div>
                        </GlowingEffect>

                        <GlowingEffect disabled={false} proximity={100} spread={30}>
                            <div className="bg-gray-900 border border-white/10 rounded-xl p-6 h-full">
                                <div className="flex items-center mb-4">
                                    <div className="w-10 h-10 bg-gradient-to-r from-green-400 to-blue-400 rounded-full flex items-center justify-center text-white font-bold">
                                        M
                                    </div>
                                    <div className="ml-3">
                                        <p className="text-white font-medium">Mike Chen</p>
                                        <p className="text-white/60 text-sm">Marketing Consultant</p>
                                    </div>
                                </div>
                                <p className="text-white/70 leading-relaxed">
                                    "I love how everything is in one place. From invoicing to scheduling meetings, SoloSuite has saved me hours each week that I can spend on actual client work."
                                </p>
                                <div className="flex text-yellow-400 mt-4">
                                    ★★★★★
                                </div>
                            </div>
                        </GlowingEffect>

                        <GlowingEffect disabled={false} proximity={100} spread={30}>
                            <div className="bg-gray-900 border border-white/10 rounded-xl p-6 h-full">
                                <div className="flex items-center mb-4">
                                    <div className="w-10 h-10 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full flex items-center justify-center text-white font-bold">
                                        A
                                    </div>
                                    <div className="ml-3">
                                        <p className="text-white font-medium">Anna Rodriguez</p>
                                        <p className="text-white/60 text-sm">Content Writer</p>
                                    </div>
                                </div>
                                <p className="text-white/70 leading-relaxed">
                                    "The proposal templates and client CRM features are game-changers. I'm closing deals faster and keeping better track of all my client relationships."
                                </p>
                                <div className="flex text-yellow-400 mt-4">
                                    ★★★★★
                                </div>
                            </div>
                        </GlowingEffect>
                    </div>
                </div>
            </section>

            {/* Pricing Section */}
            <section className="py-20 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl sm:text-5xl font-bold text-white mb-6">
                            Simple, transparent <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">pricing</span>
                        </h2>
                        <p className="text-lg text-white/70 max-w-2xl mx-auto">
                            Choose the plan that works best for your freelance business. Start free, upgrade when you're ready.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                        {/* Free Plan */}
                        <GlowingEffect disabled={false} proximity={100} spread={30}>
                            <div className="bg-gray-900 border border-white/10 rounded-xl p-8 h-full">
                                <h3 className="text-xl font-bold text-white mb-2">Starter</h3>
                                <p className="text-white/60 mb-6">Perfect for getting started</p>
                                <div className="mb-6">
                                    <span className="text-4xl font-bold text-white">$0</span>
                                    <span className="text-white/60">/month</span>
                                </div>
                                <ul className="space-y-3 mb-8 text-white/70">
                                    <li className="flex items-center">
                                        <svg className="w-4 h-4 text-green-400 mr-3" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                        </svg>
                                        Up to 5 invoices/month
                                    </li>
                                    <li className="flex items-center">
                                        <svg className="w-4 h-4 text-green-400 mr-3" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                        </svg>
                                        Basic scheduling
                                    </li>
                                    <li className="flex items-center">
                                        <svg className="w-4 h-4 text-green-400 mr-3" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                        </svg>
                                        Email support
                                    </li>
                                </ul>
                                <Link to="/signup" className="w-full bg-white/10 hover:bg-white/20 text-white border border-white/20 px-6 py-3 rounded-lg transition-all duration-200 text-center block">
                                    Get Started
                                </Link>
                            </div>
                        </GlowingEffect>

                        {/* Pro Plan - Popular */}
                        <GlowingEffect disabled={false} proximity={100} spread={30}>
                            <div className="bg-gradient-to-b from-blue-500/10 to-purple-500/10 border border-blue-500/30 rounded-xl p-8 h-full relative">
                                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                                    <span className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-4 py-1 rounded-full text-sm font-medium">
                                        Most Popular
                                    </span>
                                </div>
                                <h3 className="text-xl font-bold text-white mb-2">Professional</h3>
                                <p className="text-white/60 mb-6">For growing freelancers</p>
                                <div className="mb-6">
                                    <span className="text-4xl font-bold text-white">$19</span>
                                    <span className="text-white/60">/month</span>
                                </div>
                                <ul className="space-y-3 mb-8 text-white/70">
                                    <li className="flex items-center">
                                        <svg className="w-4 h-4 text-green-400 mr-3" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                        </svg>
                                        Unlimited invoices
                                    </li>
                                    <li className="flex items-center">
                                        <svg className="w-4 h-4 text-green-400 mr-3" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                        </svg>
                                        Advanced scheduling
                                    </li>
                                    <li className="flex items-center">
                                        <svg className="w-4 h-4 text-green-400 mr-3" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                        </svg>
                                        Automated follow-ups
                                    </li>
                                    <li className="flex items-center">
                                        <svg className="w-4 h-4 text-green-400 mr-3" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                        </svg>
                                        Client CRM
                                    </li>
                                </ul>
                                <Link to="/signup" className="w-full bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white px-6 py-3 rounded-lg transition-all duration-200 text-center block">
                                    Start Free Trial
                                </Link>
                            </div>
                        </GlowingEffect>

                        {/* Enterprise Plan */}
                        <GlowingEffect disabled={false} proximity={100} spread={30}>
                            <div className="bg-gray-900 border border-white/10 rounded-xl p-8 h-full">
                                <h3 className="text-xl font-bold text-white mb-2">Enterprise</h3>
                                <p className="text-white/60 mb-6">For established businesses</p>
                                <div className="mb-6">
                                    <span className="text-4xl font-bold text-white">$49</span>
                                    <span className="text-white/60">/month</span>
                                </div>
                                <ul className="space-y-3 mb-8 text-white/70">
                                    <li className="flex items-center">
                                        <svg className="w-4 h-4 text-green-400 mr-3" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                        </svg>
                                        Everything in Pro
                                    </li>
                                    <li className="flex items-center">
                                        <svg className="w-4 h-4 text-green-400 mr-3" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                        </svg>
                                        White-label branding
                                    </li>
                                    <li className="flex items-center">
                                        <svg className="w-4 h-4 text-green-400 mr-3" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                        </svg>
                                        Priority support
                                    </li>
                                    <li className="flex items-center">
                                        <svg className="w-4 h-4 text-green-400 mr-3" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                        </svg>
                                        Custom integrations
                                    </li>
                                </ul>
                                <Link to="/signup" className="w-full bg-white/10 hover:bg-white/20 text-white border border-white/20 px-6 py-3 rounded-lg transition-all duration-200 text-center block">
                                    Contact Sales
                                </Link>
                            </div>
                        </GlowingEffect>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 px-4 sm:px-6 lg:px-8">
                <div className="max-w-4xl mx-auto">
                    <GlowingEffect disabled={false} className="text-center">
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
                                <GlowingEffect disabled={false}>
                                    <button className="bg-white text-black hover:bg-gray-100 px-8 py-3 text-lg font-medium rounded-md transition-all duration-200">
                                        Start Free Trial
                                    </button>
                                </GlowingEffect>

                                <button className="border border-white/20 text-white hover:bg-white/10 px-8 py-3 text-lg rounded-md transition-all duration-200">
                                    Schedule Demo
                                </button>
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

            {/* Simple Footer */}
            <footer className="bg-black border-t border-white/10 py-16 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto text-center">
                    <div className="text-2xl font-bold text-white mb-4">SoloSuite</div>
                    <p className="text-white/70 mb-6">
                        The all-in-one platform that automates and streamlines admin tasks for freelancers.
                    </p>
                    <p className="text-white/50 text-sm">
                        © 2025 SoloSuite. All rights reserved.
                    </p>
                </div>
            </footer>
        </div>
    )
}
