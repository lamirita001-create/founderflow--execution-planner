export function generatePlan(title, description) {
  const lowerTitle = title.toLowerCase()
  const lowerDesc = description.toLowerCase()

  const isSaaS = lowerDesc.includes('saas') || lowerDesc.includes('software') || lowerDesc.includes('platform')
  const isMarketplace = lowerDesc.includes('marketplace') || lowerDesc.includes('connect')
  const isProductivity = lowerDesc.includes('productivity') || lowerDesc.includes('task') || lowerDesc.includes('manage')
  const isAI = lowerDesc.includes('ai') || lowerDesc.includes('artificial intelligence') || lowerDesc.includes('machine learning')

  let problemStatement = `Users struggle with inefficient manual processes that waste time and reduce productivity. Current solutions are either too complex, too expensive, or don't address the core workflow issues that ${description.split('.')[0].toLowerCase()}.`

  let targetAudience = `Primary: Small to medium-sized businesses and teams (10-100 employees) looking to streamline operations
Secondary: Individual professionals and freelancers seeking better tools
Tertiary: Enterprise teams evaluating modern alternatives to legacy systems`

  let valueProposition = `${title} solves the productivity bottleneck by providing an intuitive, focused solution that eliminates unnecessary complexity. Unlike competitors, we prioritize speed, simplicity, and immediate value—allowing users to see results within their first session.`

  let mvpFeatures = `1. Core Workflow Management
   - Streamlined interface for primary use case
   - Real-time collaboration features
   - Quick setup (< 5 minutes to first value)

2. Smart Automation
   - Automated routine tasks
   - Intelligent suggestions based on user behavior
   - Customizable workflows

3. Integration Hub
   - Connect with popular tools (Slack, Google Workspace, etc.)
   - API access for custom integrations
   - Data import/export

4. Analytics Dashboard
   - Usage insights and productivity metrics
   - Team performance tracking
   - Customizable reports

5. Mobile Access
   - Responsive web app
   - Core features available on mobile
   - Offline mode for essential functions`

  let monetization = `Freemium Model:
- Free tier: Core features for individuals (limited to 3 projects, basic features)
- Pro tier ($15/user/month): Unlimited projects, advanced features, integrations
- Team tier ($12/user/month, min 5 users): Collaboration tools, admin controls, priority support
- Enterprise tier (custom pricing): SSO, dedicated support, custom contracts

Revenue projections:
- Month 1-3: Focus on user acquisition (free tier)
- Month 4-6: 5% conversion to paid (~$5K MRR target)
- Month 7-12: Scale to 15% conversion (~$50K MRR target)`

  let competitive = `Direct competitors: [Legacy tools] are feature-rich but bloated and expensive
Our advantage: 10x simpler onboarding, 3x faster core workflows, 50% lower cost

Indirect competitors: [Spreadsheets/manual methods] are free but inefficient
Our advantage: Automated workflows save 10+ hours/week per user

Market positioning: "The anti-enterprise solution" - built for speed and simplicity, not feature bloat. We're the tool teams actually want to use.`

  let roadmap = `Week 1: Foundation & Setup
- Finalize tech stack and architecture
- Set up development environment
- Create database schema
- Build basic authentication system
- Design core UI components

Week 2: Core Feature Development
- Implement primary workflow feature
- Build data models and API endpoints
- Create responsive frontend interface
- Add basic CRUD operations
- Set up real-time updates

Week 3: User Experience & Integrations
- Implement smart automation features
- Add at least 2 key integrations (e.g., Slack, Google)
- Build analytics dashboard
- Create onboarding flow
- Mobile responsive optimization

Week 4: Polish, Testing & Launch
- Comprehensive testing (unit, integration, E2E)
- Performance optimization
- Security audit
- Deploy to production
- Launch landing page and beta signup
- Begin user outreach and feedback collection`

  let techStack = `Frontend:
- React 19 (UI library)
- Vite (build tool)
- Tailwind CSS (styling)
- React Router (navigation)

Backend:
- Node.js + Express (API server)
- SQLite (database - production: PostgreSQL)
- JWT (authentication)
- RESTful API architecture

Infrastructure:
- Vercel/Netlify (frontend hosting)
- Railway/Render (backend hosting)
- Cloudflare (CDN)

Tools:
- GitHub (version control)
- Postman (API testing)
- Sentry (error tracking)
- Google Analytics (product analytics)`

  if (isAI) {
    mvpFeatures = `1. AI-Powered Core Feature
   - Natural language processing for main use case
   - Smart suggestions and auto-completion
   - Contextual recommendations

2. Training & Customization
   - User-specific model fine-tuning
   - Custom prompt templates
   - Learning from user feedback

3. Integration & API
   - Connect with popular tools
   - API access for custom workflows
   - Webhook support

4. Analytics Dashboard
   - AI performance metrics
   - Usage insights
   - Cost tracking

5. Collaboration Features
   - Share AI outputs
   - Team workspaces
   - Version control`

    techStack = `Frontend:
- React 19 (UI library)
- Vite (build tool)
- Tailwind CSS (styling)
- React Router (navigation)

Backend:
- Node.js + Express (API server)
- SQLite (database - production: PostgreSQL)
- OpenAI API / Anthropic Claude API (AI models)
- JWT (authentication)

AI Infrastructure:
- LangChain (AI orchestration)
- Vector database (Pinecone/Weaviate for embeddings)
- Redis (caching)

Infrastructure:
- Vercel/Netlify (frontend)
- Railway/Render (backend)
- Cloudflare (CDN)`
  }

  if (isMarketplace) {
    mvpFeatures = `1. User Profiles & Listings
   - Dual-sided user accounts (buyers/sellers)
   - Rich profile creation
   - Listing management system

2. Search & Discovery
   - Advanced filtering and search
   - Category navigation
   - Recommendation engine

3. Transaction System
   - Secure payment processing (Stripe)
   - Escrow or direct payment options
   - Transaction history

4. Communication
   - In-app messaging
   - Notifications (email + in-app)
   - Review and rating system

5. Trust & Safety
   - User verification
   - Dispute resolution system
   - Content moderation`

    monetization = `Marketplace Commission Model:
- Transaction fee: 5-10% per completed transaction
- Free listings: Basic tier for sellers
- Premium listings: $29/month for featured placement, analytics
- Enterprise accounts: Custom pricing for high-volume sellers

Revenue projections:
- Month 1-3: Focus on supply side (attract sellers)
- Month 4-6: Build demand (target $10K GMV)
- Month 7-12: Scale to $100K+ GMV, ~$8K MRR from fees`
  }

  return {
    problemStatement,
    targetAudience,
    valueProposition,
    mvpFeatures,
    monetization,
    competitive,
    roadmap,
    techStack
  }
}