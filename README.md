# DataDash - Premium Data Dashboard

The modern data dashboard for teams that make data-driven decisions. AI-powered analytics, real-time streaming, and beautiful visualizations.

## Features

### Core Features
- **15+ Chart Types**: Line, bar, area, pie, radar, funnel, heatmap, scatter, gauge, treemap, composed charts, and more
- **Real-Time Streaming**: WebSocket-powered live data updates with sub-second latency
- **AI-Powered Insights**: Natural language queries, anomaly detection, and predictive analytics
- **Drag & Drop Builder**: Create stunning dashboards in minutes with intuitive widget system

### Data & Connectivity
- **10+ Data Connectors**: PostgreSQL, MySQL, MongoDB, REST APIs, CSV, BigQuery, Snowflake
- **SQL Editor**: Syntax highlighting, auto-complete, and query history
- **Scheduled Refresh**: Automatic data refresh with configurable intervals
- **Caching Layer**: Redis-powered caching for optimal performance

### Enterprise Features
- **Team Collaboration**: Real-time collaboration, comments, @mentions
- **Role-Based Access**: Admin, Editor, Viewer roles with granular permissions
- **SSO/SAML**: Enterprise single sign-on support
- **Audit Logs**: Complete activity tracking for compliance
- **White-Label**: Embeddable dashboards with custom branding

## Tech Stack

- **Frontend**: Next.js 14, React 19, TypeScript, Tailwind CSS
- **UI Components**: Radix UI, Framer Motion, Recharts
- **State Management**: Zustand
- **Database**: PostgreSQL with Prisma ORM
- **Caching**: Redis
- **Authentication**: NextAuth.js
- **Deployment**: Vercel (frontend) + Railway (backend services)

## Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn
- PostgreSQL (for production)

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/datadash.git
cd datadash

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local

# Run database migrations
npm run db:push

# Start development server
npm run dev
```

Visit `http://localhost:3000` to see the application.

### Environment Variables

```env
# Database
DATABASE_URL="postgresql://..."

# Authentication
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret"

# AI Features (optional)
OPENAI_API_KEY=""
```

## Project Structure

```
datadash/
├── src/
│   ├── app/                 # Next.js App Router pages
│   │   ├── api/             # API routes
│   │   ├── dashboard/       # Dashboard pages
│   │   └── (auth)/          # Auth pages
│   ├── components/
│   │   ├── ui/              # Base UI components
│   │   ├── charts/          # Chart components
│   │   ├── dashboard/       # Dashboard-specific components
│   │   └── layout/          # Layout components
│   ├── hooks/               # Custom React hooks
│   ├── lib/                 # Utility functions
│   ├── stores/              # Zustand stores
│   └── types/               # TypeScript types
├── prisma/                  # Database schema
├── public/                  # Static assets
└── .github/workflows/       # CI/CD pipelines
```

## Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import project in Vercel
3. Configure environment variables
4. Deploy!

The CI/CD pipeline automatically:
- Runs linting and type checking
- Builds the application
- Deploys preview builds for PRs
- Deploys to production on main branch

### Railway

For backend services (PostgreSQL, Redis):

1. Create a Railway project
2. Add PostgreSQL and Redis services
3. Connect to your GitHub repo
4. Configure environment variables

## Pricing Tiers

| Feature | Starter (Free) | Professional ($79/mo) | Enterprise ($299/mo) |
|---------|---------------|----------------------|---------------------|
| Dashboards | 3 | Unlimited | Unlimited |
| Data Sources | 5 | 20 | Unlimited |
| Chart Types | Basic | All | All |
| AI Insights | - | 100 queries/mo | Unlimited |
| Real-time | - | Yes | Yes |
| SSO/SAML | - | - | Yes |
| Support | Community | Email | Dedicated |

## Contributing

We welcome contributions! Please see our Contributing Guide for details.

## License

MIT License

---

Built with care by the DataDash Team
