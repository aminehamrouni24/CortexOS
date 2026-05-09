# 🚀 Getting Started with CortexOS

## Prerequisites

Before you start, make sure you have:

- **Node.js** ≥ 20.0.0 ([Download](https://nodejs.org/))
- **pnpm** ≥ 8.0.0 (`npm install -g pnpm`)
- **Docker** & **Docker Compose** ([Download](https://www.docker.com/products/docker-desktop))
- **Git** ([Download](https://git-scm.com/))
- **OpenAI API Key** ([Get here](https://platform.openai.com/api-keys)) - Optional for AI features

## Step 1: Clone & Navigate

```bash
# Navigate to the project
cd c:\Users\XPRISTO\Desktop\oxcortex

# Initialize Git (optional)
git init
git add .
git commit -m "Initial CortexOS commit"
```

## Step 2: Install Dependencies

```bash
# Install all dependencies for monorepo
pnpm install

# This installs:
# - Root dependencies
# - All app dependencies
# - All library dependencies
```

## Step 3: Environment Setup

```bash
# Copy environment template
cp .env.example .env

# Edit .env file with your settings:
# - OPENAI_API_KEY=sk-...          (for AI features)
# - JWT_SECRET=your-secret-here    (generate a long random string)
# - Other optional settings
```

## Step 4: Start Docker Services

```bash
# Start all Docker services in background
docker-compose up -d

# Verify services are running
docker-compose ps

# Check logs if needed
docker-compose logs -f

# Services started:
# ✓ PostgreSQL (port 5432)
# ✓ Redis (port 6379)
# ✓ Qdrant (port 6333)
# ✓ API Gateway (port 3000)
# ✓ Auth Service (port 3001)
# ✓ AI Orchestrator (port 3002)
# ✓ Memory Service (port 3004)
```

## Step 5: Build & Start Development

```bash
# Build all services
pnpm build

# Start all services in development mode (terminal 1)
pnpm dev

# In another terminal, start frontend dev server (terminal 2)
cd apps/web
pnpm dev

# Services will start on:
# Frontend:        http://localhost:5173
# API Gateway:     http://localhost:3000
# AI Orchestrator: http://localhost:3002
# Memory Service:  http://localhost:3004
```

## Step 6: Access the Application

### Frontend

- **URL**: http://localhost:5173
- **Landing Page**: Welcome to CortexOS
- **Login**: /login
- **Dashboard**: /dashboard (after login)

### API Endpoints

- **Health Check**: `curl http://localhost:3000/health`
- **Agents**: `curl http://localhost:3002/ai/agents`

### Admin Tools

- **pgAdmin** (PostgreSQL): http://localhost:5050
  - Username: admin@admin.com
  - Password: admin

- **Qdrant Dashboard**: http://localhost:6333/dashboard

## Step 7: First Steps

### 1. Login to the Application

- Go to http://localhost:5173/login
- Use demo credentials (shown on login page)
- Or create a new account

### 2. Explore the Dashboard

- View AI agents status
- Check task completion metrics
- Monitor processing power

### 3. Test AI Chat

- Go to /workspace
- Select an AI agent
- Send a message
- See the response (currently using mock data)

### 4. Upload Documents

- Go to /knowledge
- Upload a document
- Documents will be processed and indexed

## Development Workflow

### Making Changes

**Frontend Changes**

```bash
# Edit files in apps/web/src
# Changes auto-reload at http://localhost:5173
```

**Backend Changes**

```bash
# Edit files in apps/api-gateway/src
# NestJS auto-reloads with --watch flag
```

**Library Changes**

```bash
# Edit files in libs/common/src
# Rebuild libraries:
pnpm build --filter=common
```

### Running Tests

```bash
# Run all tests
pnpm test

# Run specific app tests
pnpm test --filter=api-gateway

# Watch mode
pnpm test:watch

# Coverage
pnpm test:cov
```

### Code Quality

```bash
# Lint all code
pnpm lint

# Format code
pnpm format

# Type check
pnpm type-check
```

## Database Management

### View Database

```bash
# Access PostgreSQL with psql
docker-compose exec postgres psql -U cortex -d cortexos

# Common commands:
# \dt              - List tables
# \d users         - Describe table
# SELECT * FROM cortexos.users;
```

### Reset Database

```bash
# Stop services
docker-compose down

# Remove volumes (CAUTION: Deletes all data)
docker-compose down -v

# Restart fresh
docker-compose up -d
```

## Troubleshooting

### Port Already in Use

```bash
# Find process using port
lsof -i :3000

# Kill process (macOS/Linux)
kill -9 <PID>

# Windows - use Task Manager or:
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### Docker Services Won't Start

```bash
# Check Docker is running
docker ps

# Check logs
docker-compose logs postgres
docker-compose logs redis

# Rebuild images
docker-compose build --no-cache
docker-compose up -d
```

### Dependencies Not Installing

```bash
# Clear pnpm cache
pnpm store prune

# Delete lock file
rm pnpm-lock.yaml

# Reinstall
pnpm install
```

### Frontend Not Loading

```bash
# Clear Next.js cache
rm -rf apps/web/.next

# Reinstall frontend deps
cd apps/web
pnpm install

# Restart
pnpm dev
```

## Key Files to Know

### Configuration

- `.env` - Environment variables
- `docker-compose.yml` - Service definitions
- `turbo.json` - Monorepo build config
- `tsconfig.json` - TypeScript config

### Frontend

- `apps/web/src/app` - Next.js pages
- `apps/web/src/components` - React components
- `apps/web/src/stores` - Zustand state
- `apps/web/src/services/api.ts` - API client

### Backend

- `apps/api-gateway/src/main.ts` - Entry point
- `apps/api-gateway/src/modules/auth` - Auth module
- `apps/api-gateway/src/filters` - Exception handling
- `apps/api-gateway/src/guards` - Auth guards

## Next: Connect to Real AI

To enable real AI features:

1. **Get OpenAI API Key**
   - Go to https://platform.openai.com/api-keys
   - Create new secret key
   - Copy to `.env` file: `OPENAI_API_KEY=sk-...`

2. **Test Connection**
   ```bash
   curl -X POST http://localhost:3002/ai/chat \
     -H "Content-Type: application/json" \
     -d '{
       "agentId": "cto",
       "messages": [{"role": "user", "content": "Hello"}]
     }'
   ```

## Next: Deploy to Production

When ready to deploy:

1. **Review** `docker/Dockerfile.api-gateway`
2. **Setup** container registry (Docker Hub, ECR, etc)
3. **Create** Kubernetes manifests
4. **Configure** CI/CD pipeline
5. **Deploy** to your infrastructure

See `docs/DEPLOYMENT.md` for detailed guide.

## Common Commands Reference

```bash
# Development
pnpm dev                    # Start all services
pnpm build                  # Build all apps
pnpm lint                   # Lint code
pnpm format                 # Format code
pnpm test                   # Run tests

# Docker
docker-compose up -d        # Start services
docker-compose down         # Stop services
docker-compose logs -f      # View logs
docker-compose ps           # List services

# Database
pnpm db:migrate             # Run migrations
pnpm db:seed                # Seed database

# Monorepo
pnpm build --filter=web     # Build specific app
pnpm dev --filter=api-gateway  # Dev specific app
pnpm lint --filter=\*       # Lint all
```

## Project Structure Quick Reference

```
cortexos/
├── apps/web/               ← Frontend (Next.js 15)
├── apps/api-gateway/       ← Main API (NestJS)
├── apps/auth-service/      ← Auth (NestJS)
├── apps/ai-orchestrator/   ← AI agents (NestJS)
├── apps/memory-service/    ← Vector search (NestJS)
├── apps/workflow-engine/   ← Workflows (NestJS)
├── libs/common/            ← Shared types & utils
├── libs/database/          ← Database schemas
├── libs/events/            ← Event types
├── docker/                 ← Docker configs
├── docs/                   ← Documentation
├── .env                    ← Your settings (create from .env.example)
├── docker-compose.yml      ← Service definitions
├── turbo.json              ← Build config
└── package.json            ← Root config
```

## Support & Documentation

- **README.md** - Full project overview
- **PROJECT_SUMMARY.md** - What was built
- **ARCHITECTURE.md** - Technical architecture
- **docs/ARCHITECTURE.md** - Detailed architecture guide

## 🎉 You're Ready!

You now have:

- ✅ Complete monorepo setup
- ✅ 6 backend services
- ✅ Modern frontend
- ✅ Docker infrastructure
- ✅ Development environment
- ✅ Production-ready patterns

**Start building amazing features!**

---

**Need help?** Check the docs folder or review inline code comments.
