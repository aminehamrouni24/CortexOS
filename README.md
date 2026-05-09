# CortexOS - Enterprise AI Operating System

![CortexOS](https://img.shields.io/badge/cortexos-AI%20OS-blue) ![Status](https://img.shields.io/badge/status-alpha-yellow) ![License](https://img.shields.io/badge/license-MIT-green)

**CortexOS** is a production-grade AI Operating System that centralizes company knowledge, workflows, communications, automations, and AI agents into a single, intelligent platform.

## 🎯 Vision

CortexOS transforms how enterprises operate by creating a unified intelligence layer that:

- **Centralizes Knowledge** - Your entire company's knowledge in one semantic-searchable hub
- **Deploys AI Workforce** - Multi-agent systems that work 24/7 on critical business processes
- **Automates Workflows** - Build complex business automations with drag-and-drop simplicity
- **Enables Intelligence** - Every decision powered by AI-native insights and recommendations
- **Scales Enterprise-Grade** - Built for fortune 500 companies with security, compliance, and reliability

## 🏗️ Architecture

### System Overview

```
┌─────────────────────────────────────────────────────────────┐
│                        Frontend (Next.js)                   │
│                    Enterprise Dashboard UI                  │
└────────────┬────────────────────────────────────────────────┘
             │
┌────────────┴────────────────────────────────────────────────┐
│                    API Gateway (NestJS)                     │
│           Main entry point for all API requests            │
└────────────┬────────────────────────────────────────────────┘
             │
    ┌────────┴─────────────┬──────────────────┐
    │                      │                  │
┌───▼──────┐      ┌────────▼────────┐   ┌────▼──────────┐
│   Auth   │      │ AI Orchestrator │   │    Memory     │
│ Service  │      │    Service      │   │    Service    │
└──────────┘      └────────┬────────┘   └────┬──────────┘
                           │                  │
    ┌──────────────────────┼──────────────────┘
    │                      │
┌───▼──────┐      ┌────────▼────────┐   ┌─────────────┐
│PostgreSQL│      │  OpenAI / Azure │   │   Qdrant    │
│ Database │      │     OpenAI      │   │  (Vectors)  │
└──────────┘      └─────────────────┘   └─────────────┘
    │                                         │
└────────────────────┬────────────────────────┘
                     │
            ┌────────▼───────┐
            │   Redis Queue  │
            │  (BullMQ)      │
            └────────────────┘
```

### Technology Stack

**Frontend:**

- Next.js 15 + React 19
- TypeScript 5
- TailwindCSS 3
- Zustand (state management)
- React Query (data fetching)
- Framer Motion (animations)

**Backend:**

- NestJS 10 (framework)
- TypeScript 5
- PostgreSQL 16 (primary database)
- Redis 7 (cache & queues)
- Qdrant (vector database)
- OpenAI API (LLM)

**Infrastructure:**

- Docker & Docker Compose
- Turborepo (monorepo management)
- pnpm (package manager)
- GitHub Actions (CI/CD)

## 📁 Project Structure

```
cortexos/
├── apps/
│   ├── web/                          # Next.js frontend
│   │   ├── src/
│   │   │   ├── app/                  # App router
│   │   │   ├── components/           # React components
│   │   │   ├── features/             # Feature modules
│   │   │   ├── hooks/                # Custom hooks
│   │   │   ├── stores/               # Zustand stores
│   │   │   ├── services/             # API services
│   │   │   ├── types/                # TypeScript types
│   │   │   └── utils/                # Utility functions
│   │   ├── package.json
│   │   ├── tsconfig.json
│   │   └── next.config.ts
│   │
│   ├── api-gateway/                  # Main API (NestJS)
│   │   ├── src/
│   │   │   ├── main.ts               # Entry point
│   │   │   ├── app.module.ts         # Root module
│   │   │   ├── modules/              # Feature modules
│   │   │   ├── controllers/          # API controllers
│   │   │   ├── services/             # Business logic
│   │   │   ├── guards/               # Auth guards
│   │   │   ├── filters/              # Exception filters
│   │   │   └── interceptors/         # Interceptors
│   │   └── package.json
│   │
│   ├── auth-service/                 # Authentication
│   ├── ai-orchestrator/              # Multi-agent AI
│   ├── workflow-engine/              # Workflow automation
│   └── memory-service/               # Vector embeddings & RAG
│
├── libs/
│   ├── common/                       # Shared utilities
│   │   ├── src/
│   │   │   ├── errors.ts             # Custom errors
│   │   │   ├── types.ts              # Shared types
│   │   │   └── utils.ts              # Utilities
│   │   └── package.json
│   │
│   ├── database/                     # Database schemas
│   │   ├── src/
│   │   │   └── entities.ts           # TypeORM entities
│   │   └── package.json
│   │
│   └── events/                       # Event definitions
│       └── src/
│           └── index.ts
│
├── docker/                           # Docker configuration
│   ├── Dockerfile.api-gateway
│   ├── Dockerfile.auth-service
│   ├── Dockerfile.ai-orchestrator
│   └── postgres/
│       └── init.sql
│
├── .github/
│   └── workflows/                    # CI/CD pipelines
│
├── docker-compose.yml                # Development environment
├── package.json                      # Root package config
├── turbo.json                        # Turborepo config
├── tsconfig.json                     # Root TypeScript config
├── .env.example                      # Environment template
└── README.md
```

## 🚀 Quick Start

### Prerequisites

- Node.js ≥ 20.0.0
- pnpm ≥ 8.0.0
- Docker & Docker Compose
- OpenAI API key (or Azure OpenAI)

### 1. Clone & Setup

```bash
# Clone the repository
git clone https://github.com/yourusername/cortexos.git
cd cortexos

# Install dependencies
pnpm install
```

### 2. Environment Configuration

```bash
# Copy environment template
cp .env.example .env

# Edit .env and add your keys
# - OPENAI_API_KEY
# - DATABASE credentials
# - JWT_SECRET
```

### 3. Start Development Environment

```bash
# Start all services with Docker Compose
docker-compose up -d

# Wait for services to be healthy
docker-compose logs -f

# In another terminal, start development servers
pnpm dev
```

### 4. Access the Application

- **Frontend**: http://localhost:5173
- **API Gateway**: http://localhost:3000
- **AI Orchestrator**: http://localhost:3002
- **Memory Service**: http://localhost:3004
- **pgAdmin**: http://localhost:5050
- **Qdrant UI**: http://localhost:6333/dashboard

## 🔑 Core Features

### 1. Authentication System

```typescript
// Sign up
POST /auth/register
{
  email: "user@example.com",
  password: "securepassword",
  name: "John Doe"
}

// Login
POST /auth/login
{
  email: "user@example.com",
  password: "securepassword"
}

// JWT tokens for secure API calls
// Authorization: Bearer <token>
```

### 2. Multi-Agent AI System

Four specialized AI agents ready to deploy:

- **AI CTO** - Technology strategy & architecture
- **AI HR** - Recruitment & people management
- **AI Sales** - Lead generation & customer success
- **AI Support** - Customer support & issue resolution

```typescript
// Chat with an agent
POST /ai/chat
{
  agentId: "cto",
  messages: [
    { role: "user", content: "How should we architect..." }
  ],
  context: { /* contextual data */ }
}
```

### 3. Knowledge Hub

Upload, process, and semantically search company documents:

```typescript
// Upload document
POST /documents/upload
FormData: { file, organizationId }

// Search knowledge base
GET /vectors/search/knowledge-base?query=scaling+microservices
```

### 4. Workflow Engine

Build visual workflows with triggers, conditions, and actions:

```typescript
// Create workflow
POST /workflows
{
  name: "Lead Scoring Pipeline",
  triggers: [{ type: "new_lead" }],
  actions: [
    { type: "ai_analysis" },
    { type: "notify_sales_team" }
  ]
}
```

## 📚 API Documentation

### Authentication Endpoints

| Method | Endpoint         | Description        |
| ------ | ---------------- | ------------------ |
| POST   | `/auth/register` | Create new account |
| POST   | `/auth/login`    | User login         |
| POST   | `/auth/logout`   | User logout        |
| POST   | `/auth/refresh`  | Refresh JWT token  |

### AI Endpoints

| Method | Endpoint         | Description           |
| ------ | ---------------- | --------------------- |
| GET    | `/ai/agents`     | List available agents |
| GET    | `/ai/agents/:id` | Get agent details     |
| POST   | `/ai/chat`       | Chat with agent       |

### Knowledge Endpoints

| Method | Endpoint                      | Description     |
| ------ | ----------------------------- | --------------- |
| POST   | `/documents/upload`           | Upload document |
| GET    | `/documents`                  | List documents  |
| GET    | `/vectors/search/:collection` | Semantic search |

## 🛠️ Development

### Build

```bash
# Build all apps and libs
pnpm build

# Build specific app
pnpm build --filter=web
pnpm build --filter=api-gateway
```

### Testing

```bash
# Run tests
pnpm test

# Run tests in watch mode
pnpm test:watch

# Generate coverage
pnpm test:cov
```

### Linting & Formatting

```bash
# Lint all code
pnpm lint

# Format code
pnpm format

# Type check
pnpm type-check
```

### Database Migrations

```bash
# Create migration
pnpm db:migrate create

# Run migrations
pnpm db:migrate

# Seed database
pnpm db:seed
```

## 🐳 Docker

### Build Services

```bash
# Build all services
docker-compose build

# Build specific service
docker-compose build api-gateway
```

### Run Services

```bash
# Start in background
docker-compose up -d

# View logs
docker-compose logs -f [service-name]

# Stop services
docker-compose down

# Remove volumes (caution: deletes data)
docker-compose down -v
```

## 🔐 Security

- **JWT Authentication** with refresh tokens
- **Role-Based Access Control (RBAC)**
- **Input validation** with class-validator
- **SQL injection prevention** with TypeORM
- **CORS** properly configured
- **Helmet** for HTTP headers
- **Password hashing** with scrypt

## 📊 Monitoring

### Logs

```bash
# View all logs
pnpm docker:logs

# View specific service
docker-compose logs -f api-gateway
```

### Health Checks

```bash
# Check API Gateway health
curl http://localhost:3000/health

# Check AI Orchestrator health
curl http://localhost:3002/health
```

## 🚢 Deployment

### Prerequisites for Production

- Kubernetes cluster (EKS, AKS, GKE)
- Managed database (RDS, Azure Database for PostgreSQL)
- Managed vector DB (Pinecone, Weaviate, or self-hosted Qdrant)
- Container registry (ECR, ACR, GCR)
- CI/CD pipeline (GitHub Actions, GitLab CI)

### Deployment Steps

1. Build Docker images
2. Push to container registry
3. Configure Kubernetes manifests
4. Deploy services
5. Run migrations
6. Monitor health

## 📖 Documentation

- [Architecture Guide](./docs/ARCHITECTURE.md)
- [API Reference](./docs/API.md)
- [Development Guide](./docs/DEVELOPMENT.md)
- [Deployment Guide](./docs/DEPLOYMENT.md)

## 🤝 Contributing

1. Create a feature branch (`git checkout -b feature/amazing-feature`)
2. Commit changes (`git commit -m 'Add amazing feature'`)
3. Push to branch (`git push origin feature/amazing-feature`)
4. Open a Pull Request

## 📝 License

MIT License - see LICENSE file for details

## 🙏 Acknowledgments

Inspired by Linear, Vercel, Notion, OpenAI, and enterprise architecture best practices.

---

**Made with ❤️ for the future of enterprise AI**

**Questions or Ideas?** Open an issue or discussion in the GitHub repository.
