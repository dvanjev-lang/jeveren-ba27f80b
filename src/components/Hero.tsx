'use client'

import { useState, useEffect, useRef } from 'react'
import { Sparkles, ArrowRight, Play, ChevronDown, Zap, Users, Globe, Star, TrendingUp } from 'lucide-react'
import Link from 'next/link'

const useCaseExamples = [
  'Customer support automation for my SaaS',
  'Content creation pipeline for my blog',
  'Lead qualification for my sales team',
  'Code review automation for my startup',
  'Social media management agent',
  'E-commerce product recommendation engine',
]

const stats = [
  { value: '2,400+', label: 'Configs Generated', icon: Zap },
  { value: '500+', label: 'Founders Using', icon: Users },
  { value: '15+', label: 'Deploy Platforms', icon: Globe },
  { value: '4.9/5', label: 'Average Rating', icon: Star },
]

const floatingCards = [
  {
    title: 'Customer Support Agent',
    description: 'Auto-resolves 78% of tickets',
    badge: 'Popular',
    badgeColor: 'bg-violet-500/20 text-violet-300 border border-violet-500/30',
    gradient: 'from-violet-500/10 to-purple-500/10',
    delay: 0,
  },
  {
    title: 'Content Pipeline',
    description: '10x your publishing speed',
    badge: 'Trending',
    badgeColor: 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30',
    gradient: 'from-emerald-500/10 to-teal-500/10',
    delay: 150,
  },
  {
    title: 'Sales Qualifier',
    description: 'Qualify leads 24/7 automatically',
    badge: 'New',
    badgeColor: 'bg-blue-500/20 text-blue-300 border border-blue-500/30',
    gradient: 'from-blue-500/10 to-cyan-500/10',
    delay: 300,
  },
]

export default function Hero() {
  const [currentExample, setCurrentExample] = useState(0)
  const [inputValue, setInputValue] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [displayText, setDisplayText] = useState('')
  const [isVisible, setIsVisible] = useState(false)
  const [activeCard, setActiveCard] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const typewriterRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveCard((prev) => (prev + 1) % floatingCards.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    if (isTyping || inputValue) return

    const example = useCaseExamples[currentExample]
    let charIndex = 0
    setDisplayText('')

    const typeNext = () => {
      if (charIndex < example.length) {
        setDisplayText(example.slice(0, charIndex + 1))
        charIndex++
        typewriterRef.current = setTimeout(typeNext, 45)
      } else {
        typewriterRef.current = setTimeout(() => {
          setCurrentExample((prev) => (prev + 1) % useCaseExamples.length)
        }, 2500)
      }
    }

    typewriterRef.current = setTimeout(typeNext, 800)

    return () => {
      if (typewriterRef.current) clearTimeout(typewriterRef.current)
    }
  }, [currentExample, isTyping, inputValue])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value)
    if (e.target.value) {
      setIsTyping(true)
      if (typewriterRef.current) clearTimeout(typewriterRef.current)
    } else {
      setIsTyping(false)
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const value = inputValue || displayText
    if (value.trim()) {
      const params = new URLSearchParams({ useCase: value.trim() })
      window.location.href = `/?${params.toString()}#wizard`
    }
  }

  const handleExampleClick = (example: string) => {
    setInputValue(example)
    setIsTyping(true)
    if (typewriterRef.current) clearTimeout(typewriterRef.current)
    inputRef.current?.focus()
  }

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-20 pb-16">
      {/* Background Effects */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-violet-900/20 via-background to-background" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-violet-600/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/3 right-0 w-[400px] h-[400px] bg-purple-600/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 left-0 w-[300px] h-[300px] bg-blue-600/5 rounded-full blur-3xl pointer-events-none" />

        {/* Grid Pattern */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `linear-gradient(rgba(139, 92, 246, 0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(139, 92, 246, 0.5) 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Content */}
          <div className="text-center lg:text-left">
            {/* Badge */}
            <div
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-300 text-sm font-medium mb-8 transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              <Sparkles className="w-4 h-4" />
              <span>Claude-Powered Multi-Agent Configs</span>
              <span className="flex items-center gap-1 ml-1 px-2 py-0.5 bg-violet-500/20 rounded-full text-xs">
                <TrendingUp className="w-3 h-3" />
                New
              </span>
            </div>

            {/* Headline */}
            <h1
              className={`text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6 transition-all duration-700 delay-100 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              <span className="text-foreground">Build Your</span>
              <br />
              <span className="bg-gradient-to-r from-violet-400 via-purple-400 to-fuchsia-400 bg-clip-text text-transparent">
                AI Agent Stack
              </span>
              <br />
              <span className="text-foreground">In Minutes</span>
            </h1>

            {/* Subheadline */}
            <p
              className={`text-lg text-muted-foreground max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed transition-all duration-700 delay-200 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              Describe your use case. Get a production-ready multi-agent configuration with deployment instructions for any platform — no coding required.
            </p>

            {/* Input Form */}
            <form
              onSubmit={handleSubmit}
              className={`mb-6 transition-all duration-700 delay-300 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              <div className="relative flex items-center group">
                <div className="absolute left-4 text-muted-foreground">
                  <Sparkles className="w-5 h-5" />
                </div>
                <input
                  ref={inputRef}
                  type="text"
                  value={inputValue}
                  onChange={handleInputChange}
                  placeholder={!isTyping ? (displayText || 'Describe your use case...') : ''}
                  className="w-full pl-12 pr-40 py-4 bg-card border border-border rounded-2xl text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-violet-500/50 focus:ring-2 focus:ring-violet-500/10 transition-all text-base"
                />
                {!isTyping && !inputValue && (
                  <div className="absolute left-12 top-1/2 -translate-y-1/2 pointer-events-none">
                    <span className="text-muted-foreground/60 text-base">
                      {displayText}
                      <span className="inline-block w-0.5 h-4 bg-violet-400/70 ml-0.5 animate-pulse" />
                    </span>
                  </div>
                )}
                <button
                  type="submit"
                  className="absolute right-2 flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 text-white font-semibold rounded-xl transition-all duration-200 text-sm group/btn"
                >
                  <span>Generate</span>
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-0.5 transition-transform" />
                </button>
              </div>
            </form>

            {/* Example Pills */}
            <div
              className={`flex flex-wrap gap-2 justify-center lg:justify-start mb-10 transition-all duration-700 delay-400 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              <span className="text-xs text-muted-foreground mt-1">Try:</span>
              {useCaseExamples.slice(0, 3).map((example, i) => (
                <button
                  key={i}
                  onClick={() => handleExampleClick(example)}
                  className="text-xs px-3 py-1.5 bg-secondary hover:bg-secondary/80 text-muted-foreground hover:text-foreground border border-border hover:border-violet-500/30 rounded-full transition-all duration-200"
                >
                  {example.length > 28 ? example.slice(0, 28) + '…' : example}
                </button>
              ))}
            </div>

            {/* Social Proof / Stats */}
            <div
              className={`grid grid-cols-2 sm:grid-cols-4 gap-4 transition-all duration-700 delay-500 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              {stats.map((stat, i) => (
                <div
                  key={i}
                  className="flex flex-col items-center lg:items-start gap-1 p-3 rounded-xl bg-card/50 border border-border/50"
                >
                  <div className="flex items-center gap-1.5">
                    <stat.icon className="w-3.5 h-3.5 text-violet-400" />
                    <span className="text-lg font-bold text-foreground">{stat.value}</span>
                  </div>
                  <span className="text-xs text-muted-foreground">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Visual */}
          <div
            className={`relative transition-all duration-1000 delay-300 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
            }`}
          >
            {/* Main Visual Card */}
            <div className="relative">
              {/* Glow */}
              <div className="absolute inset-0 bg-gradient-to-r from-violet-600/20 to-purple-600/20 rounded-3xl blur-2xl scale-95" />

              {/* Terminal-style config preview */}
              <div className="relative bg-card border border-border rounded-3xl overflow-hidden shadow-2xl">
                {/* Terminal Header */}
                <div className="flex items-center justify-between px-6 py-4 border-b border-border bg-secondary/30">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500/70" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
                    <div className="w-3 h-3 rounded-full bg-green-500/70" />
                  </div>
                  <div className="flex items-center gap-2 px-3 py-1 bg-secondary rounded-lg text-xs text-muted-foreground">
                    <Sparkles className="w-3 h-3 text-violet-400" />
                    <span>agent-config.json</span>
                  </div>
                  <div className="w-16" />
                </div>

                {/* Config Preview */}
                <div className="p-6 font-mono text-sm space-y-3">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="text-violet-400">{'{'}</span>
                    </div>
                    <div className="pl-4 space-y-1.5">
                      <div>
                        <span className="text-blue-400">"agents"</span>
                        <span className="text-muted-foreground">: [</span>
                      </div>
                      <div className="pl-4