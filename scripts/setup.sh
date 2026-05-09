#!/bin/bash

# CortexOS Development Setup Script
# This script automates the initial setup of the development environment

set -e

echo "🚀 CortexOS Development Environment Setup"
echo "=========================================="
echo ""

# Check prerequisites
echo "📋 Checking prerequisites..."
command -v node >/dev/null 2>&1 || { echo "❌ Node.js is not installed"; exit 1; }
command -v pnpm >/dev/null 2>&1 || { echo "❌ pnpm is not installed"; exit 1; }
command -v docker >/dev/null 2>&1 || { echo "❌ Docker is not installed"; exit 1; }
command -v docker-compose >/dev/null 2>&1 || { echo "❌ Docker Compose is not installed"; exit 1; }

echo "✅ All prerequisites installed"
echo ""

# Install dependencies
echo "📦 Installing dependencies..."
pnpm install
echo "✅ Dependencies installed"
echo ""

# Setup environment
if [ ! -f .env ]; then
    echo "⚙️  Setting up environment variables..."
    cp .env.example .env
    echo "✅ .env file created (please update with your API keys)"
else
    echo "ℹ️  .env file already exists"
fi
echo ""

# Start Docker services
echo "🐳 Starting Docker services..."
docker-compose up -d
echo "✅ Docker services started"
echo ""

# Wait for services to be healthy
echo "⏳ Waiting for services to be healthy..."
sleep 10

# Build all services
echo "🔨 Building services..."
pnpm build
echo "✅ Services built"
echo ""

# Database setup
echo "🗄️  Setting up database..."
docker-compose exec postgres psql -U cortex -d cortexos -f /docker-entrypoint-initdb.d/init.sql
echo "✅ Database initialized"
echo ""

echo "🎉 Setup complete!"
echo ""
echo "🚀 Next steps:"
echo "   1. Update .env file with your API keys"
echo "   2. Start development servers: pnpm dev"
echo "   3. Visit http://localhost:5173 for the frontend"
echo ""
