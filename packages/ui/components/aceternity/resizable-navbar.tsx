import React, { useState } from "react"
import { cn } from "../../utils"
import { Menu, X } from "lucide-react"

interface NavItem {
  name: string
  href: string
}

interface ResizableNavbarProps {
  logo: React.ReactNode
  navItems: NavItem[]
  ctaButton?: React.ReactNode
  className?: string
}

export const ResizableNavbar: React.FC<ResizableNavbarProps> = ({
  logo,
  navItems,
  ctaButton,
  className
}) => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
      "backdrop-blur-md bg-black/10 border-b border-white/10",
      className
    )}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            {logo}
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-white/80 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 hover:bg-white/10"
                >
                  {item.name}
                </a>
              ))}
            </div>
          </div>

          {/* CTA Button & Mobile menu button */}
          <div className="flex items-center space-x-4">
            {ctaButton && (
              <div className="hidden md:block">
                {ctaButton}
              </div>
            )}
            
            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-white hover:text-gray-300 p-2"
              >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 bg-black/20 backdrop-blur-md">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-white/80 hover:text-white block px-3 py-2 rounded-md text-base font-medium transition-colors duration-200 hover:bg-white/10"
              >
                {item.name}
              </a>
            ))}
            {ctaButton && (
              <div className="px-3 py-2">
                {ctaButton}
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  )
}
