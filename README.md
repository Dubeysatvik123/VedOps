# VedOps Platform - Complete DevSecOps-as-a-Service

A full-stack DevSecOps platform powered by mythological AI agents, built with Next.js, integrated backend APIs, and real-time deployment automation.

## 🌟 Features

### 🤖 AI-Powered Agents
- **10 Mythological Agents** representing Hindu deities
- **Real-time Pipeline Execution** with live progress tracking
- **Multi-LLM Support** (OpenAI, Anthropic)
- **Agent Orchestration** with sequential execution

### 🔐 Security & Authentication
- **Firebase Authentication** with custom token support
- **Encrypted Credential Storage** using AES encryption
- **Protected API Routes** with JWT verification
- **Environment Variable Validation**

### 🏗️ Full-Stack Architecture
- **Next.js 14** with App Router
- **Integrated Backend APIs** in `/app/api`
- **Neon PostgreSQL** database with SQL queries
- **Real-time Updates** with polling and state management

### 🚀 DevSecOps Automation
- **Multi-Cloud Support** (AWS, GCP, Azure)
- **Infrastructure as Code** with Terraform generation
- **CI/CD Pipeline** automation with GitHub Actions
- **Security Scanning** and compliance checking
- **Cost Optimization** and monitoring

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- npm or yarn
- Neon database account
- Firebase project
- OpenAI API key (required)
- Anthropic API key (optional)

### Installation

1. **Clone and setup:**
\`\`\`bash
git clone <repository-url>
cd vedops-platform
chmod +x setup.sh
./setup.sh
\`\`\`

2. **Configure environment variables:**
\`\`\`bash
# Copy the example file
cp .env.example .env.local

# Edit with your actual values
nano .env.local
\`\`\`

3. **Required Environment Variables:**

\`\`\`env
# Firebase (Client & Server)
NEXT_PUBLIC_FIREBASE_API_KEY=your_firebase_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789
NEXT_PUBLIC_FIREBASE_APP_ID=1:123456789:web:your_app_id

FIREBASE_ADMIN_PROJECT_ID=your_project_id
FIREBASE_ADMIN_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
FIREBASE_ADMIN_CLIENT_EMAIL=your_service_account@your_project.iam.gserviceaccount.com

# Database
DATABASE_URL=postgresql://username:password@host/database?sslmode=require

# Security
NEXTAUTH_SECRET=your_32_character_secret_key_here
ENCRYPTION_KEY=your_32_character_encryption_key_here

# AI APIs
OPENAI_API_KEY=sk-your_openai_api_key_here
ANTHROPIC_API_KEY=sk-ant-your_anthropic_key_here
\`\`\`

4. **Start the development server:**
\`\`\`bash
npm run dev
\`\`\`

5. **Initialize the database:**
\`\`\`bash
# After server is running
npm run db:init
# OR
curl -X POST http://localhost:3000/api/init
\`\`\`

6. **Open your browser:**
\`\`\`
http://localhost:3000
\`\`\`

## 🏗️ Architecture

### Frontend
- **Next.js 14** with App Router and TypeScript
- **Tailwind CSS** with custom design system
- **Framer Motion** for animations and transitions
- **Zustand** for state management
- **React Hooks** for API integration

### Backend (Integrated)
- **Next.js API Routes** (`/app/api/*`)
- **Neon PostgreSQL** with direct SQL queries
- **Firebase Admin SDK** for authentication
- **AES Encryption** for credential storage
- **LangChain** for AI agent orchestration

### Database Schema
\`\`\`sql
-- Users table
users (id, email, display_name, created_at, updated_at)

-- Projects table  
projects (id, user_id, name, description, repository_url, cloud_provider, status, config, created_at, updated_at)

-- Deployments table
deployments (id, project_id, user_id, status, stage, progress, logs, agent_results, cost_estimate, security_score, created_at, updated_at)

-- User credentials table (encrypted)
user_credentials (id, user_id, provider, credentials, is_active, created_at, updated_at)

-- Agent executions table
agent_executions (id, deployment_id, agent_name, status, input_data, output_data, execution_time, error_message, created_at, updated_at)
\`\`\`

## 🤖 AI Agents

| Agent | Deity | Role | Responsibilities |
|-------|-------|------|------------------|
| **Krishna** | Krishna | Strategic Planner | Cost optimization, cloud strategy, resource planning |
| **Vishwakarma** | Vishwakarma | Infrastructure Architect | Terraform IaC, cloud provisioning, architecture design |
| **Agni** | Agni | CI/CD Master | GitHub Actions, pipeline automation, build management |
| **Hanuman** | Hanuman | Debug Warrior | Bug detection, performance testing, code analysis |
| **Yama** | Yama | Security Guardian | SAST/DAST, security scanning, compliance |
| **Saraswati** | Saraswati | Documentation Sage | Auto documentation, OpenAPI generation |
| **Narada** | Narada | Monitoring Messenger | Grafana/Prometheus, real-time monitoring |
| **Durga** | Durga | Anomaly Detector | Log analysis, anomaly detection, pattern recognition |
| **Kalki** | Kalki | Incident Responder | Incident response, auto recovery, disaster management |
| **Brahma** | Brahma | Learning Oracle | Reinforcement learning, pipeline optimization |

## 📱 Application Flow

### 1. Authentication
- User registers/logs in via Firebase Auth
- Custom tokens generated for API access
- User data stored in PostgreSQL

### 2. Project Creation
- User creates project with cloud provider selection
- Project configuration stored with encryption
- Repository URL and strategy prompts captured

### 3. Deployment Pipeline
- User initiates deployment from dashboard
- Sequential agent execution with real-time updates
- Progress tracking and live log streaming
- Results stored with cost estimates and security scores

### 4. Credential Management
- Secure storage of cloud provider credentials
- AES encryption before database storage
- Masked display in UI for security

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/verify` - Verify ID token

### Projects
- `POST /api/projects` - Create project
- `GET /api/projects` - List user projects

### Deployments
- `POST /api/deployments` - Create deployment
- `GET /api/deployments` - List deployments
- `GET /api/deployments/[id]/status` - Get deployment status

### Credentials
- `POST /api/credentials` - Store credentials
- `GET /api/credentials` - List credentials
- `DELETE /api/credentials` - Delete credentials

### System
- `GET /api/health` - Health check
- `POST /api/init` - Initialize database

## 🔒 Security Features

### Data Protection
- **AES-256 Encryption** for all stored credentials
- **Environment variable validation** on startup
- **JWT token verification** for all protected routes
- **SQL injection prevention** with parameterized queries

### Authentication & Authorization
- **Firebase Authentication** with custom tokens
- **User-specific data isolation** in database
- **Protected API routes** with middleware
- **Secure credential storage** with encryption

### Best Practices
- **No hardcoded secrets** - all via environment variables
- **Masked credential display** in UI
- **Secure HTTP headers** and CORS policies
- **Input validation** and sanitization

## 🚀 Deployment

### Vercel (Recommended)

1. **Connect repository to Vercel**
2. **Add environment variables in Vercel dashboard**
3. **Deploy automatically on push to main**

### Environment Variables for Production

Set all variables from `.env.example` in your deployment platform:

**Required:**
- All Firebase configuration variables
- `DATABASE_URL` (Neon connection string)
- `NEXTAUTH_SECRET` (32+ character secret)
- `ENCRYPTION_KEY` (32+ character key)
- `OPENAI_API_KEY` (OpenAI API key)

**Optional but Recommended:**
- `ANTHROPIC_API_KEY` (Anthropic API key)
- Cloud provider credentials for agent automation
- Monitoring and webhook URLs

### Database Setup

The database will be automatically initialized on first API call to `/api/init`. For production:

1. Create Neon database
2. Set `DATABASE_URL` environment variable
3. Call `POST /api/init` or use the health check endpoint

## 🛠️ Development

### Project Structure
\`\`\`
vedops-platform/
├── app/
│   ├── api/                 # Backend API routes
│   │   ├── auth/           # Authentication endpoints
│   │   ├── projects/       # Project management
│   │   ├── deployments/    # Deployment pipeline
│   │   ├── credentials/    # Credential storage
│   │   └── health/         # Health checks
│   ├── dashboard/          # Dashboard page
│   ├── auth/              # Authentication page
│   ├── profile/           # Profile management
│   └── globals.css        # Global styles
├── components/            # Reusable UI components
├── lib/                  # Utilities and services
│   ├── agents/           # AI agent services
│   ├── database.ts       # Database connection
│   ├── firebase.ts       # Firebase client
│   ├── firebase-admin.ts # Firebase admin
│   └── encryption.ts     # Encryption utilities
├── hooks/                # Custom React hooks
└── public/              # Static assets
\`\`\`

### Adding New Features

1. **New Agent:** Update `lib/agents/agent-service.ts`
2. **New API Route:** Add to `app/api/`
3. **New Page:** Add to `app/`
4. **New Component:** Add to `components/`

### Testing

\`\`\`bash
# Run development server
npm run dev

# Test API endpoints
curl -X GET http://localhost:3000/api/health

# Initialize database
npm run db:init
\`\`\`

## 📊 Monitoring

### Health Checks
- `/api/health` - System health and configuration
- Environment variable validation
- Database connectivity testing
- Service availability checks

### Logging
- Structured logging with timestamps
- Error tracking and reporting
- Agent execution logs
- Deployment pipeline logs

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

- **Documentation:** Check this README and code comments
- **Issues:** Create GitHub issues for bugs
- **Discussions:** Use GitHub discussions for questions
- **Email:** contact@vedops.dev

---

**"Code is Karma. Agents are Dharma."** ✨

Built with divine inspiration and modern technology.
\`\`\`

Make the setup script executable and create a final validation script:
# VedOps
