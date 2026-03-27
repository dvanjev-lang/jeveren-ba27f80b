'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Sparkles, Menu, X, Zap, BookOpen, Package, ChevronDown, ExternalLink } from 'lucide-react'

const navItems = [
  {
    label: 'Features',
    href: '#features',
    dropdown: [
      { label: 'AI Wizard', description: 'Generate configs in minutes', icon: Sparkles, href: '#wizard' },
      { label: 'Template Library', description: '50+ pre-built agent configs', icon: Package, href: '#templates' },
      { label: 'Deploy Anywhere', description: 'Vercel, Railway, AWS & more', icon: Zap, href: '#deploy' },
    ],
  },
  {
    label: 'Templates',
    href: '#templates',
    dropdown: null,
  },
  {
    label: 'Docs',
    href: '#docs',
    dropdown: null,
  },
  {
    label: 'Pricing',
    href: '#pricing',
    dropdown: null,
  },
]

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileMenuOpen])

  const handleDropdownToggle = (label: string) => {
    setActiveDropdown(activeDropdown === label ? null : label)
  }

  const handleNavClick = () => {
    setMobileMenuOpen(false)
    setActiveDropdown(null)
  }

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#080808]/95 backdrop-blur-xl border-b border-white/10 shadow-2xl shadow-black/50'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-18">
            {/* Logo */}
            <Link
              href="/"
              className="flex items-center gap-2.5 group"
              onClick={handleNavClick}
            >
              <div className="relative">
                <div className="absolute inset-0 bg-purple-500/40 rounded-lg blur-md group-hover:blur-lg transition-all duration-300" />
                <div className="relative w-8 h-8 bg-gradient-to-br from-purple-500 to-violet-600 rounded-lg flex items-center justify-center shadow-lg">
                  <Sparkles className="w-4.5 h-4.5 text-white" strokeWidth={2.5} />
                </div>
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-white font-bold text-lg tracking-tight">
                  Agent<span className="text-purple-400">Forge</span>
                </span>
                <span className="text-[10px] text-white/40 font-medium tracking-widest uppercase">
                  Multi-Agent Builder
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => (
                <div key={item.label} className="relative">
                  {item.dropdown ? (
                    <button
                      onClick={() => handleDropdownToggle(item.label)}
                      onMouseEnter={() => setActiveDropdown(item.label)}
                      onMouseLeave={() => setActiveDropdown(null)}
                      className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                        activeDropdown === item.label
                          ? 'text-white bg-white/10'
                          : 'text-white/70 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      {item.label}
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          activeDropdown === item.label ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  ) : (
                    <Link
                      href={item.href}
                      className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium text-white/70 hover:text-white hover:bg-white/5 transition-all duration-200"
                    >
                      {item.label}
                    </Link>
                  )}

                  {/* Dropdown Menu */}
                  {item.dropdown && activeDropdown === item.label && (
                    <div
                      onMouseEnter={() => setActiveDropdown(item.label)}
                      onMouseLeave={() => setActiveDropdown(null)}
                      className="absolute top-full left-0 mt-2 w-72 bg-[#0f0f0f] border border-white/10 rounded-xl shadow-2xl shadow-black/60 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200"
                    >
                      <div className="p-2">
                        {item.dropdown.map((dropItem) => {
                          const Icon = dropItem.icon
                          return (
                            <Link
                              key={dropItem.label}
                              href={dropItem.href}
                              className="flex items-start gap-3 p-3 rounded-lg hover:bg-white/5 transition-colors duration-150 group/item"
                            >
                              <div className="w-8 h-8 bg-purple-500/15 rounded-lg flex items-center justify-center flex-shrink-0 group-hover/item:bg-purple-500/25 transition-colors duration-150 mt-0.5">
                                <Icon className="w-4 h-4 text-purple-400" />
                              </div>
                              <div>
                                <div className="text-sm font-medium text-white/90 group-hover/item:text-white transition-colors duration-150">
                                  {dropItem.label}
                                </div>
                                <div className="text-xs text-white/50 mt-0.5">
                                  {dropItem.description}
                                </div>
                              </div>
                            </Link>
                          )
                        })}
                      </div>
                      <div className="border-t border-white/5 p-3">
                        <Link
                          href="#docs"
                          className="flex items-center justify-between text-xs text-white/40 hover:text-purple-400 transition-colors duration-150 group/docs"
                        >
                          <span className="flex items-center gap-1.5">
                            <BookOpen className="w-3 h-3" />
                            View full documentation
                          </span>
                          <ExternalLink className="w-3 h-3 group-hover/docs:translate-x-0.5 group-hover/docs:-translate-y-0.5 transition-transform duration-150" />
                        </Link>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center gap-3">
              <div className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/20 rounded-full">
                <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
                <span className="text-xs text-emerald-400 font-medium">Live AI</span>
              </div>

              <Link
                href="#pricing"
                className="text-sm font-medium text-white/70 hover:text-white transition-colors duration-200 px-3 py-2"
              >
                Sign in
              </Link>

              <Link
                href="#wizard"
                className="group relative flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-500 hover:to-violet-500 text-white text-sm font-semibold rounded-xl transition-all duration-200 shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 hover:scale-[1.02] active:scale-[0.98]"
              >
                <Sparkles className="w-4 h-4" />
                Start Building Free
                <div className="absolute inset-0 rounded-xl bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
              </Link>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-white/70 hover:text-white hover:bg-white/5 transition-all duration-200"
              aria-label="Toggle mobile menu"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Mobile Menu Panel */}
      <div
        className={`fixed top-0 right-0 bottom-0 z-40 w-[300px] bg-[#0a0a0a] border-l border-white/10 lg:hidden transform transition-transform duration-300 ease-out ${
          mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Mobile Header */}
        <div className="flex items-center justify-between px-5 h-16 border-b border-white/10">
          <span className="text-white font-bold">Menu</span>
          <button
            onClick={() => setMobileMenuOpen(false)}
            className="p-2 rounded-lg text-white/50 hover:text-white hover:bg-white/5 transition-all duration-200"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Mobile Nav Items */}
        <div className="overflow-y-auto h-full pb-32">
          <nav className="p-4 space-y-1">
            {navItems.map((item) => (
              <div key={item.label}>
                {item.dropdown ? (
                  <div>
                    <button
                      onClick={() => handleDropdownToggle(item.label)}
                      className="w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium text-white/70 hover:text-white hover:bg-white/5 transition-all duration-200"
                    >
                      {item.label}
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          activeDropdown === item.label ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    {activeDropdown === item.label && (
                      <div className="ml-4 mt-1 space-y-1 border-l border-white/10 pl-4">
                        {item.dropdown.map((dropItem) => {
                          const Icon = dropItem.icon
                          return (
                            <Link
                              key={dropItem.label}
                              href={dropItem.href}
                              onClick={handleNavClick}
                              className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-white/60 hover:text-white hover:bg-white/5 transition-all duration-200"
                            >
                              <Icon className="w-4 h-4 text-purple-400 flex-shrink-0" />
                              <div>
                                <div className="font-medium text-white/80">{dropItem.label}</div>
                                <div className="text-xs text-white/40">{dropItem.description}</div>
                              </div>
                            </Link>
                          )
                        })}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    href={item.href}
                    onClick={handleNavClick}
                    className="flex items-center px-4 py-3 rounded-xl text-sm font-medium text-white/70 hover:text-white hover:bg-white/5 transition-all duration-200"
                  >
                    {item.label}
                  </Link>
                )}
              </div>
            ))}
          </nav>

          {/* Mobile Status */}
          <div className="px-5 py-3">
            <div className="flex items-center gap-2 px-3 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-xl">
              <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
              <span className="text-xs text-emerald-400 font-medium">Claude AI Connected & Ready</span>
            </div>
          </div>

          {/* Mobile CTAs */}
          <div className="px-5 space-y-3 mt-2">
            <Link
              href="#wizard"
              onClick={handleNavClick}
              className="flex items-center justify-center gap-2 w-full px-5 py-3.5 bg-gradient-to-r from-purple-600 to-violet-600 text-white text-sm font-semibold rounded-xl shadow-lg shadow-purple-500/25 transition-all duration-200 active:scale-[0.98]"
            >
              <Sparkles className="w-4 h-4" />
              Start Building Free
            </Link>
            <Link
              href="#pricing"
              onClick={handleNavClick}
              className="flex items-center justify-center w-full px-5 py-3 bg-white/5 hover:bg-white/10 border border-white/10 text-white text-sm font-medium rounded-xl transition-all duration-200"
            >
              Sign in
            </Link>
          </div>