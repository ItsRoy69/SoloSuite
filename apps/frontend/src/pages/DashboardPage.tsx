import React, { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { GlowingEffect } from '@solosuite/ui'

const DashboardPage: React.FC = () => {
  const { user, logout } = useAuth()
  const [activeTab, setActiveTab] = useState('overview')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const handleLogout = () => {
    logout()
    window.location.href = '/login'
  }

  const navigation = [
    { name: 'Overview', key: 'overview', icon: '📊' },
    { name: 'Invoices', key: 'invoices', icon: '📄' },
    { name: 'Clients', key: 'clients', icon: '👥' },
    { name: 'Calendar', key: 'calendar', icon: '📅' },
    { name: 'Proposals', key: 'proposals', icon: '📋' },
    { name: 'Finance', key: 'finance', icon: '💰' },
    { name: 'Settings', key: 'settings', icon: '⚙️' },
  ]

  return (
    <div className="min-h-screen bg-black flex relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-blue-400/10 to-purple-400/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-r from-green-400/8 to-blue-400/8 rounded-full blur-3xl animate-pulse delay-700" />
        <div className="absolute top-1/3 right-1/3 w-64 h-64 bg-gradient-to-r from-purple-400/6 to-pink-400/6 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:64px_64px]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,transparent_0%,rgba(0,0,0,0.3)_100%)]" />
      </div>

      {/* Sidebar */}
      <div className={`${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} fixed inset-y-0 left-0 z-50 w-64 bg-gray-900/80 backdrop-blur-xl border-r border-white/10 transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0`}>
        <div className="flex items-center justify-between h-16 px-6 border-b border-white/10">
          <GlowingEffect disabled={false} proximity={100} spread={30} className="inline-block">
            <h1 className="text-xl font-bold text-white bg-gradient-to-r from-white via-blue-200 to-purple-200 bg-clip-text text-transparent">
              SoloSuite
            </h1>
          </GlowingEffect>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-white/60 hover:text-white transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <nav className="mt-6 px-3">
          {navigation.map((item) => (
            <GlowingEffect key={item.key} disabled={false} proximity={80} spread={20} className="inline-block w-full mb-1">
              <button
                onClick={() => setActiveTab(item.key)}
                className={`w-full flex items-center px-3 py-3 text-sm font-medium rounded-lg transition-all duration-200 ${
                  activeTab === item.key
                    ? 'bg-gradient-to-r from-blue-500/20 to-purple-500/20 text-white border border-blue-500/30'
                    : 'text-white/70 hover:bg-white/10 hover:text-white border border-transparent'
                }`}
              >
                <span className="mr-3 text-lg">{item.icon}</span>
                {item.name}
              </button>
            </GlowingEffect>
          ))}
        </nav>
        
        <div className="absolute bottom-0 w-full p-4 border-t border-white/10">
          <GlowingEffect disabled={false} proximity={100} spread={30} className="inline-block w-full mb-4">
            <div className="flex items-center p-3 bg-white/5 rounded-lg border border-white/10">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-sm font-medium">
                {user?.name?.charAt(0).toUpperCase()}
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-white">{user?.name}</p>
                <p className="text-xs text-white/60">{user?.email}</p>
              </div>
            </div>
          </GlowingEffect>
          <GlowingEffect disabled={false} proximity={80} spread={20} className="inline-block w-full">
            <button
              onClick={handleLogout}
              className="w-full bg-red-500/20 hover:bg-red-500/30 text-red-400 border border-red-500/30 px-3 py-2 rounded-lg text-sm font-medium transition-colors"
            >
              Logout
            </button>
          </GlowingEffect>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 lg:ml-0 relative z-10">
        {/* Top Navigation */}
        <div className="bg-gray-900/80 backdrop-blur-xl border-b border-white/10">
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <button
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden text-white/60 hover:text-white transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
              
              <div className="flex items-center space-x-4">
                <GlowingEffect disabled={false} proximity={100} spread={30} className="inline-block">
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="Search..."
                      className="w-64 pl-10 pr-4 py-2 bg-white/5 border border-white/20 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-white placeholder-white/50 backdrop-blur-sm"
                    />
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center">
                      <svg className="w-5 h-5 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                      </svg>
                    </div>
                  </div>
                </GlowingEffect>
                
                <GlowingEffect disabled={false} proximity={80} spread={20} className="inline-block">
                  <button className="relative p-2 text-white/60 hover:text-white bg-white/5 rounded-lg border border-white/20 transition-colors">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-5-5 5-5h-5m-6 0h6l-5 5 5 5H9l5-5-5-5z" />
                    </svg>
                    <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-red-400 animate-pulse"></span>
                  </button>
                </GlowingEffect>
              </div>
            </div>
          </div>
        </div>

        {/* Dashboard Content */}
        <div className="p-6">
          {activeTab === 'overview' && (
            <div>
              <div className="mb-8">
                <GlowingEffect disabled={false} proximity={100} spread={40} className="inline-block">
                  <h2 className="text-3xl font-bold text-white mb-2 bg-gradient-to-r from-white via-blue-200 to-purple-200 bg-clip-text text-transparent">
                    Welcome back, {user?.name}! 👋
                  </h2>
                </GlowingEffect>
                <p className="text-white/70">Here's what's happening with your business today.</p>
              </div>

              {/* Stats Cards */}
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-8">
                <GlowingEffect disabled={false} proximity={100} spread={30}>
                  <div className="bg-gray-900/80 backdrop-blur-xl border border-white/10 rounded-xl p-6 hover:border-blue-500/30 transition-all duration-300">
                    <div className="flex items-center">
                      <div className="flex-shrink-0">
                        <div className="w-12 h-12 bg-gradient-to-r from-blue-500/20 to-blue-600/20 rounded-lg flex items-center justify-center border border-blue-500/30">
                          <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                        </div>
                      </div>
                      <div className="ml-4 flex-1">
                        <dt className="text-sm font-medium text-white/60 truncate">Total Invoices</dt>
                        <dd className="text-2xl font-bold text-white">12</dd>
                      </div>
                    </div>
                  </div>
                </GlowingEffect>

                <GlowingEffect disabled={false} proximity={100} spread={30}>
                  <div className="bg-gray-900/80 backdrop-blur-xl border border-white/10 rounded-xl p-6 hover:border-green-500/30 transition-all duration-300">
                    <div className="flex items-center">
                      <div className="flex-shrink-0">
                        <div className="w-12 h-12 bg-gradient-to-r from-green-500/20 to-green-600/20 rounded-lg flex items-center justify-center border border-green-500/30">
                          <svg className="w-6 h-6 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                          </svg>
                        </div>
                      </div>
                      <div className="ml-4 flex-1">
                        <dt className="text-sm font-medium text-white/60 truncate">Active Clients</dt>
                        <dd className="text-2xl font-bold text-white">8</dd>
                      </div>
                    </div>
                  </div>
                </GlowingEffect>

                <GlowingEffect disabled={false} proximity={100} spread={30}>
                  <div className="bg-gray-900/80 backdrop-blur-xl border border-white/10 rounded-xl p-6 hover:border-yellow-500/30 transition-all duration-300">
                    <div className="flex items-center">
                      <div className="flex-shrink-0">
                        <div className="w-12 h-12 bg-gradient-to-r from-yellow-500/20 to-yellow-600/20 rounded-lg flex items-center justify-center border border-yellow-500/30">
                          <svg className="w-6 h-6 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                          </svg>
                        </div>
                      </div>
                      <div className="ml-4 flex-1">
                        <dt className="text-sm font-medium text-white/60 truncate">Revenue (This Month)</dt>
                        <dd className="text-2xl font-bold text-white">$4,250</dd>
                      </div>
                    </div>
                  </div>
                </GlowingEffect>

                <GlowingEffect disabled={false} proximity={100} spread={30}>
                  <div className="bg-gray-900/80 backdrop-blur-xl border border-white/10 rounded-xl p-6 hover:border-purple-500/30 transition-all duration-300">
                    <div className="flex items-center">
                      <div className="flex-shrink-0">
                        <div className="w-12 h-12 bg-gradient-to-r from-purple-500/20 to-purple-600/20 rounded-lg flex items-center justify-center border border-purple-500/30">
                          <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                        </div>
                      </div>
                      <div className="ml-4 flex-1">
                        <dt className="text-sm font-medium text-white/60 truncate">Meetings This Week</dt>
                        <dd className="text-2xl font-bold text-white">5</dd>
                      </div>
                    </div>
                  </div>
                </GlowingEffect>
              </div>

              {/* Recent Activity & Quick Actions */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Recent Activity */}
                <GlowingEffect disabled={false} proximity={100} spread={30}>
                  <div className="bg-gray-900/80 backdrop-blur-xl border border-white/10 rounded-xl hover:border-white/20 transition-all duration-300">
                    <div className="px-6 py-4 border-b border-white/10">
                      <h3 className="text-lg font-medium text-white">Recent Activity</h3>
                    </div>
                    <div className="p-6">
                      <div className="space-y-4">
                        <div className="flex items-center space-x-3">
                          <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                          <div className="flex-1">
                            <p className="text-sm text-white">Invoice #001 sent to Acme Corp</p>
                            <p className="text-xs text-white/60">2 hours ago</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-3">
                          <div className="w-3 h-3 bg-blue-400 rounded-full animate-pulse delay-100"></div>
                          <div className="flex-1">
                            <p className="text-sm text-white">New client "Tech Startup" added</p>
                            <p className="text-xs text-white/60">1 day ago</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-3">
                          <div className="w-3 h-3 bg-yellow-400 rounded-full animate-pulse delay-200"></div>
                          <div className="flex-1">
                            <p className="text-sm text-white">Meeting scheduled for tomorrow</p>
                            <p className="text-xs text-white/60">2 days ago</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </GlowingEffect>

                {/* Quick Actions */}
                <GlowingEffect disabled={false} proximity={100} spread={30}>
                  <div className="bg-gray-900/80 backdrop-blur-xl border border-white/10 rounded-xl hover:border-white/20 transition-all duration-300">
                    <div className="px-6 py-4 border-b border-white/10">
                      <h3 className="text-lg font-medium text-white">Quick Actions</h3>
                    </div>
                    <div className="p-6">
                      <div className="grid grid-cols-2 gap-4">
                        <GlowingEffect disabled={false} proximity={80} spread={20}>
                          <button className="flex flex-col items-center p-4 bg-white/5 border border-white/20 rounded-lg hover:bg-white/10 hover:border-blue-500/30 transition-all duration-200 group">
                            <div className="w-10 h-10 bg-gradient-to-r from-blue-500/20 to-blue-600/20 rounded-lg flex items-center justify-center mb-3 border border-blue-500/30 group-hover:border-blue-400 transition-colors">
                              <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                              </svg>
                            </div>
                            <span className="text-sm font-medium text-white">New Invoice</span>
                          </button>
                        </GlowingEffect>
                        
                        <GlowingEffect disabled={false} proximity={80} spread={20}>
                          <button className="flex flex-col items-center p-4 bg-white/5 border border-white/20 rounded-lg hover:bg-white/10 hover:border-green-500/30 transition-all duration-200 group">
                            <div className="w-10 h-10 bg-gradient-to-r from-green-500/20 to-green-600/20 rounded-lg flex items-center justify-center mb-3 border border-green-500/30 group-hover:border-green-400 transition-colors">
                              <svg className="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                              </svg>
                            </div>
                            <span className="text-sm font-medium text-white">Add Client</span>
                          </button>
                        </GlowingEffect>
                        
                        <GlowingEffect disabled={false} proximity={80} spread={20}>
                          <button className="flex flex-col items-center p-4 bg-white/5 border border-white/20 rounded-lg hover:bg-white/10 hover:border-purple-500/30 transition-all duration-200 group">
                            <div className="w-10 h-10 bg-gradient-to-r from-purple-500/20 to-purple-600/20 rounded-lg flex items-center justify-center mb-3 border border-purple-500/30 group-hover:border-purple-400 transition-colors">
                              <svg className="w-5 h-5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                              </svg>
                            </div>
                            <span className="text-sm font-medium text-white">Schedule</span>
                          </button>
                        </GlowingEffect>
                        
                        <GlowingEffect disabled={false} proximity={80} spread={20}>
                          <button className="flex flex-col items-center p-4 bg-white/5 border border-white/20 rounded-lg hover:bg-white/10 hover:border-yellow-500/30 transition-all duration-200 group">
                            <div className="w-10 h-10 bg-gradient-to-r from-yellow-500/20 to-yellow-600/20 rounded-lg flex items-center justify-center mb-3 border border-yellow-500/30 group-hover:border-yellow-400 transition-colors">
                              <svg className="w-5 h-5 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                              </svg>
                            </div>
                            <span className="text-sm font-medium text-white">Proposal</span>
                          </button>
                        </GlowingEffect>
                      </div>
                    </div>
                  </div>
                </GlowingEffect>
              </div>
            </div>
          )}

          {activeTab === 'invoices' && (
            <div>
              <div className="flex justify-between items-center mb-8">
                <GlowingEffect disabled={false} proximity={100} spread={30} className="inline-block">
                  <h2 className="text-2xl font-bold text-white bg-gradient-to-r from-white via-blue-200 to-purple-200 bg-clip-text text-transparent">Invoices</h2>
                </GlowingEffect>
                <GlowingEffect disabled={false} proximity={80} spread={20} className="inline-block">
                  <button className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white px-6 py-3 rounded-lg text-sm font-medium transition-all duration-200 border border-blue-500/30">
                    Create Invoice
                  </button>
                </GlowingEffect>
              </div>
              <GlowingEffect disabled={false} proximity={100} spread={30}>
                <div className="bg-gray-900/80 backdrop-blur-xl border border-white/10 rounded-xl p-8 text-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-4 border border-blue-500/30">
                    <svg className="w-8 h-8 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-medium text-white mb-2">No invoices yet</h3>
                  <p className="text-white/60 mb-6">Create your first invoice to get started with billing your clients!</p>
                  <button className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white px-6 py-2 rounded-lg text-sm font-medium transition-all duration-200">
                    Create Your First Invoice
                  </button>
                </div>
              </GlowingEffect>
            </div>
          )}

          {activeTab === 'clients' && (
            <div>
              <div className="flex justify-between items-center mb-8">
                <GlowingEffect disabled={false} proximity={100} spread={30} className="inline-block">
                  <h2 className="text-2xl font-bold text-white bg-gradient-to-r from-white via-green-200 to-blue-200 bg-clip-text text-transparent">Clients</h2>
                </GlowingEffect>
                <GlowingEffect disabled={false} proximity={80} spread={20} className="inline-block">
                  <button className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white px-6 py-3 rounded-lg text-sm font-medium transition-all duration-200 border border-green-500/30">
                    Add Client
                  </button>
                </GlowingEffect>
              </div>
              <GlowingEffect disabled={false} proximity={100} spread={30}>
                <div className="bg-gray-900/80 backdrop-blur-xl border border-white/10 rounded-xl p-8 text-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-green-500/20 to-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-4 border border-green-500/30">
                    <svg className="w-8 h-8 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-medium text-white mb-2">No clients yet</h3>
                  <p className="text-white/60 mb-6">Add your first client to start managing relationships!</p>
                  <button className="bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white px-6 py-2 rounded-lg text-sm font-medium transition-all duration-200">
                    Add Your First Client
                  </button>
                </div>
              </GlowingEffect>
            </div>
          )}

          {activeTab === 'calendar' && (
            <div>
              <GlowingEffect disabled={false} proximity={100} spread={30} className="inline-block mb-8">
                <h2 className="text-2xl font-bold text-white bg-gradient-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent">Calendar</h2>
              </GlowingEffect>
              <GlowingEffect disabled={false} proximity={100} spread={30}>
                <div className="bg-gray-900/80 backdrop-blur-xl border border-white/10 rounded-xl p-8 text-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-full flex items-center justify-center mx-auto mb-4 border border-purple-500/30">
                    <svg className="w-8 h-8 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-medium text-white mb-2">Calendar Integration</h3>
                  <p className="text-white/60">Calendar integration coming soon!</p>
                </div>
              </GlowingEffect>
            </div>
          )}

          {activeTab === 'proposals' && (
            <div>
              <div className="flex justify-between items-center mb-8">
                <GlowingEffect disabled={false} proximity={100} spread={30} className="inline-block">
                  <h2 className="text-2xl font-bold text-white bg-gradient-to-r from-white via-yellow-200 to-orange-200 bg-clip-text text-transparent">Proposals</h2>
                </GlowingEffect>
                <GlowingEffect disabled={false} proximity={80} spread={20} className="inline-block">
                  <button className="bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white px-6 py-3 rounded-lg text-sm font-medium transition-all duration-200 border border-purple-500/30">
                    Create Proposal
                  </button>
                </GlowingEffect>
              </div>
              <GlowingEffect disabled={false} proximity={100} spread={30}>
                <div className="bg-gray-900/80 backdrop-blur-xl border border-white/10 rounded-xl p-8 text-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-full flex items-center justify-center mx-auto mb-4 border border-purple-500/30">
                    <svg className="w-8 h-8 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-medium text-white mb-2">No proposals yet</h3>
                  <p className="text-white/60 mb-6">Create your first proposal to win more clients!</p>
                  <button className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-6 py-2 rounded-lg text-sm font-medium transition-all duration-200">
                    Create Your First Proposal
                  </button>
                </div>
              </GlowingEffect>
            </div>
          )}

          {activeTab === 'finance' && (
            <div>
              <GlowingEffect disabled={false} proximity={100} spread={30} className="inline-block mb-8">
                <h2 className="text-2xl font-bold text-white bg-gradient-to-r from-white via-green-200 to-yellow-200 bg-clip-text text-transparent">Finance</h2>
              </GlowingEffect>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <GlowingEffect disabled={false} proximity={100} spread={30}>
                  <div className="bg-gray-900/80 backdrop-blur-xl border border-white/10 rounded-xl">
                    <div className="px-6 py-4 border-b border-white/10">
                      <h3 className="text-lg font-medium text-white">Revenue Overview</h3>
                    </div>
                    <div className="p-6 text-center">
                      <div className="w-12 h-12 bg-gradient-to-r from-green-500/20 to-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-4 border border-green-500/30">
                        <svg className="w-6 h-6 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                        </svg>
                      </div>
                      <p className="text-white/60">Revenue analytics coming soon!</p>
                    </div>
                  </div>
                </GlowingEffect>
                <GlowingEffect disabled={false} proximity={100} spread={30}>
                  <div className="bg-gray-900/80 backdrop-blur-xl border border-white/10 rounded-xl">
                    <div className="px-6 py-4 border-b border-white/10">
                      <h3 className="text-lg font-medium text-white">Expenses</h3>
                    </div>
                    <div className="p-6 text-center">
                      <div className="w-12 h-12 bg-gradient-to-r from-red-500/20 to-pink-500/20 rounded-full flex items-center justify-center mx-auto mb-4 border border-red-500/30">
                        <svg className="w-6 h-6 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v2a2 2 0 002 2z" />
                        </svg>
                      </div>
                      <p className="text-white/60">Expense tracking coming soon!</p>
                    </div>
                  </div>
                </GlowingEffect>
              </div>
            </div>
          )}

          {activeTab === 'settings' && (
            <div>
              <GlowingEffect disabled={false} proximity={100} spread={30} className="inline-block mb-8">
                <h2 className="text-2xl font-bold text-white bg-gradient-to-r from-white via-blue-200 to-purple-200 bg-clip-text text-transparent">Settings</h2>
              </GlowingEffect>
              <div className="space-y-6">
                <GlowingEffect disabled={false} proximity={100} spread={30}>
                  <div className="bg-gray-900/80 backdrop-blur-xl border border-white/10 rounded-xl">
                    <div className="px-6 py-4 border-b border-white/10">
                      <h3 className="text-lg font-medium text-white">Profile Settings</h3>
                    </div>
                    <div className="p-6">
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-white/90 mb-2">Name</label>
                          <input 
                            type="text" 
                            value={user?.name || ''} 
                            className="w-full bg-white/5 border border-white/20 rounded-lg px-3 py-2 text-white placeholder-white/50 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 backdrop-blur-sm" 
                            readOnly 
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-white/90 mb-2">Email</label>
                          <input 
                            type="email" 
                            value={user?.email || ''} 
                            className="w-full bg-white/5 border border-white/20 rounded-lg px-3 py-2 text-white placeholder-white/50 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 backdrop-blur-sm" 
                            readOnly 
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </GlowingEffect>
                
                <GlowingEffect disabled={false} proximity={100} spread={30}>
                  <div className="bg-gray-900/80 backdrop-blur-xl border border-white/10 rounded-xl">
                    <div className="px-6 py-4 border-b border-white/10">
                      <h3 className="text-lg font-medium text-white">Preferences</h3>
                    </div>
                    <div className="p-6 text-center">
                      <div className="w-12 h-12 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-4 border border-blue-500/30">
                        <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                      </div>
                      <p className="text-white/60">Preference settings coming soon!</p>
                    </div>
                  </div>
                </GlowingEffect>
              </div>
            </div>
          )}
        </div>
      </div>
      
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/75 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  )
}

export default DashboardPage
