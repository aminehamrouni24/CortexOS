#!/bin/bash

# Stop and clean up Docker environment
echo "🛑 Stopping Docker environment..."
docker-compose down

echo "✅ Docker environment stopped"

# Optional: Remove volumes
read -p "Do you want to remove all volumes and data? (y/n) " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
    docker-compose down -v
    echo "✅ All volumes removed"
fi
