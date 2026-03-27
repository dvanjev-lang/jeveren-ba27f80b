'use client'

import { useState, useCallback } from 'react'
import { Sparkles, ArrowRight, ArrowLeft, CheckCircle, Copy, Download, Zap, Users, Globe, Shield, ChevronDown, ChevronUp, Loader2, Terminal, Package, Rocket } from 'lucide-react'

type WizardStep = 'use-case' | 'details' | 'generating' | 'result'

type Platform = 'vercel' | 'railway' | 'aws' | 'gcp' | 'docker' | 'fly'

interface AgentConfig {
  name: string
  role: string
  model: string
  system_prompt: string
  tools: string[]
  temperature: number
}

interface GeneratedConfig {
  stack_name: string
  description: string
  agents: AgentConfig[]
  orchestrator: {
    routing_strategy: string
    max_iterations: number
    fallback_agent: string
  }
  infrastructure: {
    platform: Platform
    runtime: string
    memory: string
    timeout: number
    env_vars: Record<string, string>
  }
  deploy_instructions: {
    platform: Platform
    steps: string[]
    commands: string[]
    estimated_cost: string
  }[]
  gstack_yaml: string
  package_json_deps: Record<string, string>
}

const USE_CASE_CATEGORIES = [
  {
    id: 'customer-support',
    label: 'Customer Support',
    icon: '🎧',
    description: 'AI agents that handle support tickets, FAQs, and escalations',
    examples: ['SaaS helpdesk', 'E-commerce returns', 'Technical support']
  },
  {
    id: 'content-creation',
    label: 'Content Creation',
    icon: '✍️',
    description: 'Multi-agent pipelines for research, writing, and publishing',
    examples: ['Blog automation', 'Social media', 'Newsletter generation']
  },
  {
    id: 'sales-crm',
    label: 'Sales & CRM',
    icon: '💼',
    description: 'Lead qualification, outreach, and pipeline management agents',
    examples: ['Lead scoring', 'Email outreach', 'Meeting scheduling']
  },
  {
    id: 'data-analysis',
    label: 'Data Analysis',
    icon: '📊',
    description: 'Agents that analyze, report, and surface insights from data',
    examples: ['Weekly reports', 'Anomaly detection', 'Competitive intel']
  },
  {
    id: 'code-review',
    label: 'Code & DevOps',
    icon: '⚙️',
    description: 'Automated code review, testing, and deployment pipelines',
    examples: ['PR reviews', 'Security audits', 'Deploy automation']
  },
  {
    id: 'research',
    label: 'Research & Intel',
    icon: '🔬',
    description: 'Deep research, summarization, and knowledge management',
    examples: ['Market research', 'Patent analysis', 'Literature review']
  },
  {
    id: 'ecommerce',
    label: 'E-commerce',
    icon: '🛍️',
    description: 'Product management, pricing, and customer journey automation',
    examples: ['Inventory updates', 'Price optimization', 'Review analysis']
  },
  {
    id: 'custom',
    label: 'Custom Use Case',
    icon: '🧩',
    description: 'Describe your own unique multi-agent workflow',
    examples: ['Anything you can imagine']
  }
]

const PLATFORMS: { id: Platform; label: string; icon: string; badge?: string }[] = [
  { id: 'vercel', label: 'Vercel', icon: '▲', badge: 'Popular' },
  { id: 'railway', label: 'Railway', icon: '🚂', badge: 'Easy' },
  { id: 'fly', label: 'Fly.io', icon: '🪁' },
  { id: 'aws', label: 'AWS Lambda', icon: '☁️' },
  { id: 'gcp', label: 'Google Cloud', icon: '🌐' },
  { id: 'docker', label: 'Docker / VPS', icon: '🐳' }
]

const TEAM_SIZES = ['Solo founder', '2-5 people', '6-20 people', '20+ people']
const BUDGETS = ['Free tier only', '$10-50/mo', '$50-200/mo', '$200+/mo']
const TECH_LEVELS = ['Non-technical', 'Some coding', 'Full-stack dev', 'DevOps/SRE']

export default function HomePage() {
  const [step, setStep] = useState<WizardStep>('use-case')
  const [selectedCategory, setSelectedCategory] = useState<string>('')
  const [customDescription, setCustomDescription] = useState('')
  const [selectedPlatforms, setSelectedPlatforms] = useState<Platform[]>(['vercel'])
  const [teamSize, setTeamSize] = useState('')
  const [budget, setBudget] = useState('')
  const [techLevel, setTechLevel] = useState('')
  const [additionalContext, setAdditionalContext] = useState('')
  const [generatedConfig, setGeneratedConfig] = useState<GeneratedConfig | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [copiedSection, setCopiedSection] = useState<string | null>(null)
  const [expandedAgent, setExpandedAgent] = useState<number | null>(0)
  const [activeTab, setActiveTab] = useState<'overview' | 'agents' | 'yaml' | 'deploy'>('overview')

  const selectedCategoryData = USE_CASE_CATEGORIES.find(c => c.id === selectedCategory)

  const togglePlatform = (platform: Platform) => {
    setSelectedPlatforms(prev =>
      prev.includes(platform)
        ? prev.filter(p => p !== platform)
        : [...prev, platform]
    )
  }

  const copyToClipboard = useCallback(async (text: string, section: string) => {
    await navigator.clipboard.writeText(text)
    setCopiedSection(section)
    setTimeout(() => setCopiedSection(null), 2000)
  }, [])

  const generateConfig = async () => {
    setStep('generating')
    setIsLoading(true)
    setError(null)

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          category: selectedCategory,
          categoryLabel: selectedCategoryData?.label,
          customDescription,
          platforms: selectedPlatforms,
          teamSize,
          budget,
          techLevel,
          additionalContext
        })
      })

      if (!response.ok) {
        const err = await response.json()
        throw new Error(err.error || 'Generation failed')
      }

      const data = await response.json()
      setGeneratedConfig(data.config)
      setStep('result')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong')
      setStep('details')
    } finally {
      setIsLoading(false)
    }
  }

  const downloadConfig = () => {
    if (!generatedConfig) return
    const blob = new Blob([generatedConfig.gstack_yaml], { type: 'text/yaml' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${generatedConfig.stack_name.toLowerCase().replace(/\s+/g, '-')}-gstack.yaml`
    a.click()
    URL.revokeObjectURL(url)
  }

  const downloadPackageJson = () => {
    if (!generatedConfig) return
    const pkg = {
      name: generatedConfig.stack_name.toLowerCase().replace(/\s+/g, '-'),
      version: '1.0.0',
      dependencies: generatedConfig.package_json_deps
    }
    const blob = new Blob([JSON.stringify(pkg, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'package.json'
    a.click()
    URL.revokeObjectURL(url)
  }

  const resetWizard = () => {
    setStep('use-case')
    setSelectedCategory('')
    setCustomDescription('')
    setSelectedPlatforms(['vercel'])
    setTeamSize('')
    setBudget('')
    setTechLevel('')
    setAdditionalContext('')
    setGeneratedConfig(null)
    setError(null)
    setActiveTab('overview')
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Hero Header */}
      {step === 'use-case' && (
        <div className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-brand-900/40 via-gray-950 to-purple-950/30" />
          <div className="absolute top-20 left-1/4 w-96 h-96 bg-brand-600/10 rounded-full blur-3xl" />
          <div className="absolute top-10 right-1/4 w-64 h-64 bg-purple-600/10 rounded-full blur-3xl" />

          <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 text-center">
            <div className="inline-flex items-center gap-2 bg-brand-500/10 border border-brand-500/20 rounded-full px-4 py-1.5 mb-6">
              <Sparkles className="w-3.5 h-3.5 text-brand-400" />
              <span className="text-brand-300 text-sm font-medium">Powered by Claude AI</span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-6">
              <span className="text-white">Build Multi-Agent</span>
              <br />
              <span className="bg-gradient-to-r from-brand-400 via-purple-400 to-brand-300 bg-clip-text text-transparent">
                AI Systems Instantly
              </span>
            </h1>

            <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10">
              Describe your use case. Get a production-ready multi-agent config with deployment instructions
              for any platform — no coding required.
            </p>

            <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-400">
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-brand-400" />
                <span>60-second setup</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-brand-400" />
                <span>No technical skills needed</span>
              </div>
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-brand-400" />
                <span>Deploy anywhere</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-brand-400" />
                <span>Production-ready configs</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">

        {/* Step: Use Case Selection */}
        {step === 'use-case' && (
          <div>
            <div className="text-center mb-10">
              <h2 className="text-2xl font-semibold text-white mb-2">What do you want to automate?</h2>
              <p className="text-gray-400">Choose a category to get started with a pre-built template</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {USE_CASE_CATEGORIES.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`relative text-left p-5 rounded-xl border-2 transition-all duration-200 hover:scale-[1.02] ${
                    selectedCategory === category.id
                      ? 'border-brand-500 bg-brand-500/10 shadow-lg shadow-brand-500/10'
                      : 'border-gray-800 bg-gray-900/50 hover:border-gray-700 hover:bg-gray-900'
                  }`}
                >
                  {selectedCategory === category.id && (
                    <div className="absolute top-3 right-3">
                      <CheckCircle className="w-4 h-4 text-brand-400" />
                    </div>
                  )}
                  <div className="text-2xl mb-3">{category.icon}</div>
                  <div className="font-semibold text-white mb-1">{category.label}</div>
                  <div className="text-xs text-gray-400 mb-3 leading-relaxed">{category.description}</div>
                  <div className="flex flex-wrap gap-1">
                    {category.examples.slice(0, 2).map(ex => (
                      <span key={ex} className="text-xs bg-gray-800 text-gray-400 rounded-full px-2 py-0.5">{ex}</span>
                    ))}
                  </div>
                </button>
              ))}
            </div>

            {selectedCategory === 'custom' && (
              <div className="mb-8 max-w-2xl mx-auto">
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Describe your use case
                </label>
                <textarea
                  value={customDescription}
                  onChange={e => setCustomDescription(e.target.value)}
                  placeholder="e.g. I need agents that monitor my competitors' pricing, analyze trends, and send me a weekly Slack summary with recommendations..."
                  className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 resize-none"
                  rows={4}
                />
              </div>
            )}

            <div className="flex justify-center">
              <button
                onClick={() => setStep('details')}
                disabled={!selectedCategory || (selectedCategory === 'custom' && !customDescription.trim())}
                className="inline-flex items-center gap-2 bg-brand-600 hover:bg-brand-500 disabled:bg-gray-800 disabled:text-gray-500 text-white font-semibold px-8 py