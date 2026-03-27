# AgentForge - Setup Instructions

## 🚀 Quick Start

Get AgentForge running locally in under 5 minutes.

### Prerequisites

- Node.js 18.17 or later
- npm, yarn, or pnpm
- Git

### Installation

1. **Clone the repository**

```bash
git clone https://github.com/your-org/agentforge.git
cd agentforge
```

2. **Install dependencies**

```bash
npm install
# or
yarn install
# or
pnpm install
```

3. **Set up environment variables**

```bash
cp .env.example .env.local
```

Open `.env.local` and configure the following:

```env
# Required: Anthropic Claude API
ANTHROPIC_API_KEY=sk-ant-your-key-here

# Required: App URL
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Required: Authentication (NextAuth)
NEXTAUTH_SECRET=your-secret-here-min-32-chars
NEXTAUTH_URL=http://localhost:3000

# Required: Database
DATABASE_URL=postgresql://user:password@localhost:5432/agentforge

# Optional: Stripe (for payments)
STRIPE_SECRET_KEY=sk_test_your-stripe-key
STRIPE_WEBHOOK_SECRET=whsec_your-webhook-secret
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_your-stripe-key

# Optional: Email (Resend)
RESEND_API_KEY=re_your-resend-key
EMAIL_FROM=noreply@yourdomain.com

# Optional: Analytics
NEXT_PUBLIC_POSTHOG_KEY=phc_your-posthog-key
NEXT_PUBLIC_POSTHOG_HOST=https://app.posthog.com
```

4. **Set up the database**

```bash
# Run migrations
npx prisma migrate dev

# Seed with sample templates
npx prisma db seed
```

5. **Start the development server**

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

---

## 🏗️ Project Structure

```
agentforge/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── (auth)/             # Auth routes (login, register)
│   │   ├── (dashboard)/        # Protected dashboard routes
│   │   ├── api/                # API routes
│   │   │   ├── generate/       # Claude AI config generation
│   │   │   ├── templates/      # Template CRUD
│   │   │   ├── deploy/         # Deployment helpers
│   │   │   └── stripe/         # Payment webhooks
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── ui/                 # Reusable UI primitives
│   │   ├── wizard/             # Multi-step wizard components
│   │   ├── Header.tsx
│   │   ├── Hero.tsx
│   │   ├── Features.tsx
│   │   ├── Pricing.tsx
│   │   └── Footer.tsx
│   ├── lib/
│   │   ├── anthropic.ts        # Claude API client
│   │   ├── prisma.ts           # Database client
│   │   ├── stripe.ts           # Stripe client
│   │   ├── auth.ts             # NextAuth config
│   │   └── utils.ts            # Shared utilities
│   ├── types/                  # TypeScript type definitions
│   └── hooks/                  # Custom React hooks
├── prisma/
│   ├── schema.prisma
│   └── seed.ts
├── public/
├── .env.example
├── .env.local                  # Your local env (git-ignored)
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

---

## 🔑 Getting API Keys

### Anthropic Claude (Required)

1. Go to [console.anthropic.com](https://console.anthropic.com)
2. Sign up or log in
3. Navigate to **API Keys** → **Create Key**
4. Copy the key to `ANTHROPIC_API_KEY`

> **Recommended model:** `claude-3-5-sonnet-20241022` (best balance of speed/quality)

### Database Setup Options

**Option A: Local PostgreSQL**
```bash
# macOS (Homebrew)
brew install postgresql@15
brew services start postgresql@15
createdb agentforge

# Ubuntu/Debian
sudo apt install postgresql
sudo -u postgres createdb agentforge
```

**Option B: Neon (Free cloud PostgreSQL)**
1. Go to [neon.tech](https://neon.tech) and create a free account
2. Create a new project
3. Copy the connection string to `DATABASE_URL`

**Option C: Supabase**
1. Go to [supabase.com](https://supabase.com) and create a project
2. Go to **Settings** → **Database** → copy the connection string
3. Replace `[YOUR-PASSWORD]` and set as `DATABASE_URL`

### Stripe (Optional - for payments)

1. Go to [stripe.com](https://stripe.com) and create an account
2. Go to **Developers** → **API Keys**
3. Copy publishable and secret keys
4. For webhooks: `stripe listen --forward-to localhost:3000/api/stripe/webhook`

---

## 🛠️ Development Commands

```bash
# Development server with hot reload
npm run dev

# Production build
npm run build

# Start production server
npm run start

# Type checking
npm run type-check

# Linting
npm run lint

# Format code
npm run format

# Run tests
npm run test

# Run tests in watch mode
npm run test:watch

# Database migrations
npx prisma migrate dev --name your-migration-name

# Reset database (WARNING: deletes all data)
npx prisma migrate reset

# Open Prisma Studio (database GUI)
npx prisma studio

# Generate Prisma client after schema changes
npx prisma generate

# Seed database with templates
npx prisma db seed
```

---

## 🚀 Deployment

### Vercel (Recommended)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/your-org/agentforge)

1. **Push your code to GitHub**

2. **Connect to Vercel**
   ```bash
   npm i -g vercel
   vercel login
   vercel
   ```

3. **Set environment variables in Vercel dashboard**
   - Go to your project → **Settings** → **Environment Variables**
   - Add all variables from `.env.example`
   - Set `NEXT_PUBLIC_APP_URL` to your Vercel URL

4. **Deploy**
   ```bash
   vercel --prod
   ```

### Railway

1. Install Railway CLI: `npm i -g @railway/cli`
2. `railway login`
3. `railway init`
4. Add a PostgreSQL plugin in the Railway dashboard
5. Set environment variables in the Railway dashboard
6. `railway up`

### Docker

```bash
# Build image
docker build -t agentforge .

# Run with docker-compose (includes PostgreSQL)
docker-compose up -d

# View logs
docker-compose logs -f app
```

`docker-compose.yml` is included in the repository.

### Self-hosted VPS (Ubuntu)

```bash
# Install Node.js 18
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Install PM2
npm install -g pm2

# Clone and setup
git clone https://github.com/your-org/agentforge.git
cd agentforge
npm install
cp .env.example .env.local
# Edit .env.local with your values
nano .env.local

# Build and start
npm run build
pm2 start npm --name "agentforge" -- start
pm2 save
pm2 startup
```

---

## 🧪 Testing the Wizard

Once running, test the core feature:

1. Open [http://localhost:3000](http://localhost:3000)
2. Click **"Start Building Free"**
3. Enter a use case like: `"Customer support bot for my e-commerce store"`
4. Follow the 5-step wizard
5. Download your generated `gstack-config.yaml`
6. View the platform-specific deployment instructions

---

## 📦 Template Library

Pre-built templates are seeded automatically. To add custom templates:

```bash
# Add template via CLI
npm run templates:add -- --file ./my-template.yaml

# Validate template format
npm run templates:validate -- --file ./my-template.yaml

# Export all templates
npm run templates:export
```

Template format (YAML):
```yaml
name: "Customer Support Agent"
description: "Handles tier-1 support tickets automatically"
category: "support"
agents:
  - id: triage
    role: "Ticket Triage"
    model: claude-3-haiku-20240307
    instructions: "..."
  - id: responder
    role: "Response Generator"
    model: claude-3-5-sonnet-20241022
    instructions: "..."
deployment:
  platforms: [vercel, railway, fly]
  estimated_cost: "$15-45/month"
```

---

## 🔧 Configuration

### Feature Flags (`src/lib/config.ts`)

```typescript
export const config = {
  features: {
    templateMarketplace: true,    // Enable community templates
    deploymentGuides: true,        // Platform-specific guides
    teamCollaboration: false,      // Coming soon
    customDomains: false,          // Enterprise feature
  },
  limits: {
    free: {
      generationsPerMonth: 3,
      savedConfigs: 1,
    },
    starter: {
      generationsPerMonth: 25,
      savedConfigs: 10,
    },
    pro: {
      generationsPerMonth: -1,     // Unlimited
      savedConfigs: -1,
    },
  },
}
```

### Tailwind Theme

Customize colors in `tailwind.config.ts`:

```typescript
theme: {
  extend: {
    colors: {
      brand: {
        50: '#f0f9ff',
        500: '#0ea5e9',
        900: '#0c4a6e',
      }
    }
  }
}
```

---

## 🐛 Troubleshooting

### "Cannot connect to database"
- Verify `DATABASE_URL` is correct
- Ensure PostgreSQL is running: `pg_isready`
- Run migrations: `npx prisma migrate dev`

### "Anthropic API error 401"
- Check `ANTHROPIC_API_KEY` starts with `sk-ant-`
- Verify the key is active in the Anthropic console
- Ensure no extra spaces in `.env.local`

### "Module not found" errors
```bash
rm -rf node_modules .next
npm install
npm run dev
```

### Prisma client out of sync
```bash
npx prisma generate
npm run dev
```

### Port 3000 already in use
```bash
# Use a different port
PORT=3001 npm run dev
# or kill the process
lsof -i :3000 | awk 'NR>1 {print $2}' | xargs kill
```

---

## 📚 Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| AI | Anthropic Claude 3.5 Sonnet |
| Database | PostgreSQL + Prisma ORM |
| Auth | NextAuth.js |
| Payments | Stripe |
| Email | Resend |
| Deployment | Vercel / Railway / Docker |
| Analytics | PostHog |

---

## 📄 License

MIT License - see [LICENSE](LICENSE) for details.

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push: `git push origin feature/amazing-feature`
5. Open a Pull Request

---

## 💬 Support

- **Documentation:** [docs.agentforge.io](https://docs.agentforge.io)
- **Discord:** [discord.gg/agentforge](https://discord.gg/agentforge)
- **Email:** support@agentforge.io
- **Issues:** [GitHub Issues](https://github.com/your-org/agentforge/issues)