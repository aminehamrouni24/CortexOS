# CortexOS Architecture Guide

## System Architecture

### High-Level Overview

CortexOS is built as a distributed system with clear separation of concerns, designed to scale horizontally and handle enterprise-grade workloads.

```
┌─────────────────────────────────────────────┐
│          Client Applications                 │
│         (Web, Mobile, Desktop)               │
└──────────────────┬──────────────────────────┘
                   │
        ┌──────────┴──────────┐
        │  CORS & Headers     │
        │  Security Layer     │
        └──────────┬──────────┘
                   │
     ┌─────────────▼──────────────┐
     │    API Gateway (NestJS)    │
     │  - Rate Limiting            │
     │  - Request Routing          │
     │  - Load Balancing           │
     │  - Authentication           │
     └──────────┬──────────────────┘
                │
    ┌───────────┼───────────┬─────────────┐
    │           │           │             │
┌───▼──┐ ┌─────▼────┐ ┌────▼─────┐ ┌────▼───────┐
│Auth  │ │   AI     │ │ Workflow │ │   Memory   │
│Svc   │ │Orchestr. │ │  Engine  │ │  Service   │
└──────┘ └──────────┘ └──────────┘ └────────────┘
    │           │           │             │
    │    ┌──────┴─────┬─────┴──────┐      │
    │    │            │            │      │
┌───▼────▼────┐  ┌────▼────┐  ┌───▼──────┴────┐
│ PostgreSQL  │  │OpenAI   │  │    Qdrant    │
│ Database    │  │ Azure   │  │ Vector DB    │
└─────────────┘  │ OpenAI  │  └──────────────┘
                 └─────────┘
```

## Technology Decisions

### Frontend: Next.js 15 + React 19

**Why Next.js 15:**

- App Router for modern file-based routing
- Server Components for improved performance
- Built-in API routes
- Automatic code splitting
- Image optimization
- SEO-friendly

**Why React 19:**

- Hooks-based architecture
- Concurrent rendering
- Better error handling
- Improved performance

**State Management: Zustand**

- Lightweight (< 2KB)
- No boilerplate
- Good TypeScript support
- Perfect for enterprise apps

### Backend: NestJS 10

**Why NestJS:**

- Enterprise-grade framework
- TypeScript-first
- Dependency injection built-in
- Modular architecture
- Excellent for microservices
- Strong middleware/guard system

**Architecture Pattern: Modular Monolith**

- Each feature is a module
- Clear separation of concerns
- Easy to migrate to microservices later
- Controllers → Services → Repositories pattern

### Database: PostgreSQL

**Why PostgreSQL:**

- ACID compliant
- JSONB support (flexible schemas)
- Excellent JSON operators
- Full-text search
- PostGIS for location data
- Industry standard for enterprise

**Schema Design:**

- Soft deletes (deletedAt field)
- Timestamps (createdAt, updatedAt)
- UUIDs for IDs (scalability)
- Proper indexes on foreign keys

### Cache & Queue: Redis + BullMQ

**Why Redis:**

- Sub-millisecond latency
- Support for multiple data structures
- Pub/Sub for real-time features
- Distributed session storage
- Cache invalidation strategies

**Why BullMQ:**

- Process jobs reliably
- Scaling distributed jobs
- Handle rate limiting
- Retry mechanisms

### Vector DB: Qdrant

**Why Qdrant:**

- Fast vector search (< 100ms)
- Built-in filtering
- RESTful API
- Perfect for RAG pipelines
- Scalable & reliable

## Microservices Strategy

### Service Boundaries

**API Gateway**

- Entry point for all requests
- Request validation
- Rate limiting
- Token validation

**Auth Service**

- JWT token generation
- User management
- Organization management
- RBAC

**AI Orchestrator**

- Multi-agent management
- LLM integration
- Tool calling
- Memory injection

**Memory Service**

- Document processing
- Embedding generation
- Vector storage
- Semantic search

**Workflow Engine**

- Workflow definition
- Execution management
- Trigger handling
- Action orchestration

## Data Flow Patterns

### Authentication Flow

```
1. User Login
   └─→ POST /auth/login
       └─→ Validate credentials
           └─→ Generate JWT
               └─→ Return token + refresh token

2. API Request
   └─→ Include JWT in Authorization header
       └─→ API Gateway validates token
           └─→ Route to appropriate service
               └─→ Guard validates permissions
                   └─→ Controller processes request
```

### AI Chat Flow

```
1. User Message
   └─→ POST /ai/chat
       └─→ Validate user & message
           └─→ Retrieve conversation history
               └─→ Search knowledge base (semantic search)
                   └─→ Inject context into system prompt
                       └─→ Call OpenAI API
                           └─→ Stream response
                               └─→ Save to history
                                   └─→ Return to client
```

### Document Processing Flow

```
1. Document Upload
   └─→ POST /documents/upload
       └─→ Store file in S3
           └─→ Queue processing job
               └─→ Extract text
                   └─→ Split into chunks
                       └─→ Generate embeddings
                           └─→ Store in Qdrant
                               └─→ Mark as ready
                                   └─→ Notify user
```

## Scalability Patterns

### Horizontal Scaling

**Stateless Services**

- All services are stateless
- No local file storage
- Session stored in Redis
- Can scale to N replicas

**Load Balancing**

- Round-robin at API Gateway
- Session affinity for streaming
- Health checks for service discovery

**Database Scaling**

- Read replicas for analytics queries
- Sharding for large tables
- Connection pooling with pgBouncer

### Performance Optimization

**Caching Strategy**

- Redis for session cache
- Database query results cache
- Vector search cache
- User preference cache

**Async Processing**

- Long-running tasks queued
- Background job workers
- Event-driven updates
- Real-time notifications

## Security Architecture

### Authentication & Authorization

```
JWT Token Structure:
{
  "sub": "user_id",
  "email": "user@example.com",
  "role": "admin",
  "organizationId": "org_id",
  "iat": 1234567890,
  "exp": 1234571490
}

Token Validation Flow:
1. Extract token from Authorization header
2. Verify signature with secret
3. Check expiration
4. Load user context
5. Check role-based permissions
6. Allow/deny request
```

### Password Security

```
Password Storage:
1. Generate random salt
2. Hash password with scrypt (salt + 64 iterations)
3. Store: salt.hash format
4. On login: hash input password and compare

Scrypt Parameters:
- CPU cost: 32768 (2^15)
- Memory cost: 8
- Parallelization: 1
- Key length: 64 bytes
```

### API Security

**CORS**

- Only allow specific origins
- Specific HTTP methods
- Limited headers
- No credentials by default

**Rate Limiting**

- Per-user rate limits
- Per-IP rate limits
- Different limits for different endpoints
- Redis-backed counters

**Input Validation**

- DTO validation on all endpoints
- SQL injection prevention via ORM
- XSS prevention via Content Security Policy
- CSRF protection via tokens

## Monitoring & Observability

### Logging Strategy

```
Log Levels:
- ERROR: System errors, unhandled exceptions
- WARN: Deprecated features, slow queries
- INFO: User actions, API calls
- DEBUG: Variable states, detailed execution
- TRACE: Full call stacks

Log Format:
{
  "timestamp": "2024-01-01T12:00:00Z",
  "level": "INFO",
  "service": "api-gateway",
  "message": "POST /auth/login",
  "userId": "user-123",
  "duration": 145,
  "status": 200
}
```

### Metrics

**Application Metrics**

- Request latency (p50, p95, p99)
- Request rate (requests/sec)
- Error rate (5xx errors)
- Active connections

**Business Metrics**

- Users created
- Documents processed
- Tasks completed
- AI agent usage

**Infrastructure Metrics**

- CPU usage
- Memory usage
- Disk I/O
- Network bandwidth

## Deployment Architecture

### Container Strategy

```
Each service packaged as Docker image:
- Multi-stage build (smaller images)
- Health checks configured
- Resource limits set
- Environment-specific configs

Service Replicas:
- 3 replicas minimum for high availability
- Rolling updates to avoid downtime
- Health checks before routing traffic
```

### Environment Configuration

```
Environment-specific configs:
- Development: Full logging, no rate limits
- Staging: Production-like setup, longer logs
- Production: Optimized logging, strict limits

Config Hierarchy:
1. Environment variables (highest priority)
2. Configuration files
3. Defaults (lowest priority)
```

## Future Enhancements

1. **Event Sourcing** - Implement event sourcing for better auditability
2. **CQRS** - Separate read/write models for scaling
3. **GraphQL** - Add GraphQL for flexible querying
4. **WebSockets** - Real-time collaboration features
5. **Kubernetes** - Full K8s orchestration
6. **Machine Learning** - Custom model training on company data
7. **Multi-region** - Global deployment strategy
8. **Advanced Analytics** - BI integration & dashboards
