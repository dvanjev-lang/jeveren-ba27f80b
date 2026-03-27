import type { Metadata, Viewport } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://jeveren-ba27f80b.vercel.app'),
  title: {
    default: 'AgentForge – Build Multi-Agent AI Systems Without Code',
    template: '%s | AgentForge',
  },
  description:
    'Describe your use case and get a production-ready Claude-powered multi-agent configuration with step-by-step deployment instructions. Built for non-technical founders and startup CTOs.',
  keywords: [
    'multi-agent AI',
    'Claude AI',
    'no-code AI',
    'AI automation',
    'agent configuration',
    'startup AI tools',
    'gstack',
    'AI deployment',
    'solopreneur tools',
    'AI wizard',
  ],
  authors: [{ name: 'AgentForge', url: 'https://jeveren-ba27f80b.vercel.app' }],
  creator: 'AgentForge',
  publisher: 'AgentForge',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://jeveren-ba27f80b.vercel.app',
    siteName: 'AgentForge',
    title: 'AgentForge – Build Multi-Agent AI Systems Without Code',
    description:
      'Describe your use case and get a production-ready Claude-powered multi-agent configuration with step-by-step deployment instructions.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'AgentForge – Multi-Agent AI Configuration Wizard',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AgentForge – Build Multi-Agent AI Systems Without Code',
    description:
      'Describe your use case and get a production-ready Claude-powered multi-agent configuration with step-by-step deployment instructions.',
    images: ['/og-image.png'],
    creator: '@agentforge',
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-touch-icon.png',
    shortcut: '/favicon-16x16.png',
  },
  manifest: '/site.webmanifest',
  category: 'technology',
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#6366f1' },
    { media: '(prefers-color-scheme: dark)', color: '#4f46e5' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body
        className={`
          ${inter.className}
          min-h-screen
          bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900
          text-slate-100
          antialiased
          selection:bg-indigo-500/30
          selection:text-indigo-200
        `}
      >
        <div className="relative flex min-h-screen flex-col">
          {/* Ambient background effects */}
          <div
            className="pointer-events-none fixed inset-0 overflow-hidden"
            aria-hidden="true"
          >
            <div className="absolute -top-40 -right-40 h-[600px] w-[600px] rounded-full bg-indigo-600/10 blur-[120px]" />
            <div className="absolute top-1/2 -left-40 h-[500px] w-[500px] rounded-full bg-violet-600/8 blur-[100px]" />
            <div className="absolute -bottom-40 right-1/3 h-[400px] w-[400px] rounded-full bg-blue-600/8 blur-[100px]" />
          </div>

          {/* Grid overlay */}
          <div
            className="pointer-events-none fixed inset-0 opacity-[0.015]"
            aria-hidden="true"
            style={{
              backgroundImage:
                'linear-gradient(rgba(99,102,241,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.8) 1px, transparent 1px)',
              backgroundSize: '64px 64px',
            }}
          />

          {/* Main content */}
          <main className="relative z-10 flex-1">{children}</main>
        </div>

        {/* Schema.org structured data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'SoftwareApplication',
              name: 'AgentForge',
              applicationCategory: 'DeveloperApplication',
              operatingSystem: 'Web',
              description:
                'Interactive wizard that generates Claude-powered multi-agent configurations with deployment instructions for any platform.',
              url: 'https://jeveren-ba27f80b.vercel.app',
              offers: [
                {
                  '@type': 'Offer',
                  price: '29',
                  priceCurrency: 'USD',
                  priceSpecification: {
                    '@type': 'UnitPriceSpecification',
                    price: '29',
                    priceCurrency: 'USD',
                    unitText: 'MONTH',
                  },
                  name: 'Starter Plan',
                },
                {
                  '@type': 'Offer',
                  price: '99',
                  priceCurrency: 'USD',
                  priceSpecification: {
                    '@type': 'UnitPriceSpecification',
                    price: '99',
                    priceCurrency: 'USD',
                    unitText: 'MONTH',
                  },
                  name: 'Pro Plan',
                },
              ],
              audience: {
                '@type': 'Audience',
                audienceType: 'Non-technical founders, solopreneurs, startup CTOs',
              },
            }),
          }}
        />
      </body>
    </html>
  )
}