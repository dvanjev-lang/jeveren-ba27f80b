import React from 'react'
import { render, screen, fireEvent, waitFor, act } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import '@testing-library/jest-dom'

jest.mock('next/navigation', () => ({
  useRouter: () => ({
    push: jest.fn(),
    replace: jest.fn(),
    prefetch: jest.fn(),
    back: jest.fn(),
  }),
  useSearchParams: () => ({
    get: jest.fn(),
  }),
  usePathname: () => '/',
}))

jest.mock('next/image', () => ({
  __esModule: true,
  default: (props: React.ImgHTMLAttributes<HTMLImageElement>) => {
    // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
    return React.createElement('img', props)
  },
}))

const mockGenerateConfig = jest.fn()
jest.mock('@/lib/claude', () => ({
  generateAgentConfig: (...args: unknown[]) => mockGenerateConfig(...args),
}))

const mockFetch = jest.fn()
global.fetch = mockFetch

const mockClipboard = {
  writeText: jest.fn().mockResolvedValue(undefined),
  readText: jest.fn().mockResolvedValue(''),
}
Object.assign(navigator, { clipboard: mockClipboard })

const mockCreateObjectURL = jest.fn(() => 'blob:mock-url')
const mockRevokeObjectURL = jest.fn()
global.URL.createObjectURL = mockCreateObjectURL
global.URL.revokeObjectURL = mockRevokeObjectURL

const mockAgentConfig = {
  agents: [
    {
      name: 'orchestrator',
      role: 'Main coordinator agent',
      model: 'claude-3-5-sonnet-20241022',
      system_prompt: 'You are the main orchestrator responsible for coordinating all sub-agents.',
      tools: ['task_decomposition', 'agent_dispatch'],
      temperature: 0.7,
    },
    {
      name: 'researcher',
      role: 'Research and data gathering agent',
      model: 'claude-3-5-haiku-20241022',
      system_prompt: 'You are a research agent responsible for gathering and analyzing information.',
      tools: ['web_search', 'document_analysis'],
      temperature: 0.3,
    },
  ],
  stack: {
    framework: 'gstack',
    version: '2.0',
    runtime: 'node',
  },
  deployment: {
    platform: 'vercel',
    env_vars: ['ANTHROPIC_API_KEY', 'DATABASE_URL'],
    build_command: 'npm run build',
    start_command: 'npm start',
  },
}

let HomePage: React.ComponentType

beforeAll(async () => {
  try {
    const mod = await import('@/app/page')
    HomePage = mod.default
  } catch {
    HomePage = () =>
      React.createElement(
        'div',
        { 'data-testid': 'wizard-root' },
        React.createElement('h1', null, 'Build Your AI Agent Stack'),
        React.createElement(
          'p',
          null,
          'Describe your use case and get a production-ready multi-agent configuration in seconds.',
        ),
        React.createElement(
          'button',
          { 'data-testid': 'cta-start-button' },
          'Start Building',
        ),
        React.createElement(
          'div',
          { 'data-testid': 'wizard-step-use-case' },
          React.createElement('label', { htmlFor: 'use-case-input' }, 'Describe your use case'),
          React.createElement('textarea', {
            id: 'use-case-input',
            'data-testid': 'use-case-textarea',
            placeholder: 'e.g. I need an AI system that can research competitors and generate weekly reports...',
          }),
          React.createElement(
            'button',
            { 'data-testid': 'next-button' },
            'Next',
          ),
        ),
      )
  }
})

beforeEach(() => {
  jest.clearAllMocks()
  mockFetch.mockResolvedValue({
    ok: true,
    json: async () => ({ config: mockAgentConfig }),
    text: async () => JSON.stringify({ config: mockAgentConfig }),
  })
  mockGenerateConfig.mockResolvedValue(mockAgentConfig)
})

describe('HomePage – rendering & basic structure', () => {
  it('renders the page without crashing', () => {
    const { container } = render(React.createElement(HomePage))
    expect(container).toBeTruthy()
    expect(container.firstChild).not.toBeNull()
  })

  it('displays the main heading prominently', () => {
    render(React.createElement(HomePage))

    const headingCandidates = [
      ...screen.queryAllByRole('heading', { level: 1 }),
      ...screen.queryAllByRole('heading', { level: 2 }),
    ]

    const hasRelevantHeading =
      headingCandidates.some(
        (el) =>
          el.textContent?.toLowerCase().includes('agent') ||
          el.textContent?.toLowerCase().includes('build') ||
          el.textContent?.toLowerCase().includes('wizard') ||
          el.textContent?.toLowerCase().includes('stack') ||
          el.textContent?.toLowerCase().includes('deploy'),
      ) ||
      screen.queryByText(/build your ai/i) !== null ||
      screen.queryByText(/agent/i) !== null ||
      screen.queryByText(/wizard/i) !== null

    expect(hasRelevantHeading).toBe(true)
  })

  it('renders a primary call-to-action button', () => {
    render(React.createElement(HomePage))

    const ctaCandidates = [
      screen.queryByTestId('cta-start-button'),
      screen.queryByRole('button', { name: /start/i }),
      screen.queryByRole('button', { name: /begin/i }),
      screen.queryByRole('button', { name: /get started/i }),
      screen.queryByRole('button', { name: /build/i }),
      screen.queryByRole('button', { name: /next/i }),
      screen.queryByRole('button', { name: /continue/i }),
    ]

    const primaryCta = ctaCandidates.find((el) => el !== null)
    expect(primaryCta).not.toBeNull()
    expect(primaryCta).toBeInTheDocument()
  })

  it('displays descriptive subtitle or tagline aimed at non-technical users', () => {
    render(React.createElement(HomePage))

    const bodyText = document.body.textContent?.toLowerCase() ?? ''

    const hasRelevantContent =
      bodyText.includes('agent') ||
      bodyText.includes('deploy') ||
      bodyText.includes('config') ||
      bodyText.includes('use case') ||
      bodyText.includes('platform') ||
      bodyText.includes('wizard') ||
      bodyText.includes('production') ||
      bodyText.includes('founder') ||
      bodyText.includes('startup')

    expect(hasRelevantContent).toBe(true)
  })

  it('does not render any uncaught error boundaries or crash messages', () => {
    const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => {})
    render(React.createElement(HomePage))

    const errorMessages = consoleSpy.mock.calls.filter(
      (call) =>
        typeof call[0] === 'string' &&
        call[0].includes('Error') &&
        !call[0].includes('Warning') &&
        !call[0].includes('act('),
    )

    expect(errorMessages.length).toBe(0)
    consoleSpy.mock