#!/bin/bash

echo "🔍 Validating VedOps Platform Setup..."

# Check Node.js version
NODE_VERSION=$(node --version | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo "❌ Node.js version must be 18 or higher. Current: $(node --version)"
    exit 1
else
    echo "✅ Node.js version: $(node --version)"
fi

# Check if dependencies are installed
if [ ! -d "node_modules" ]; then
    echo "❌ Dependencies not installed. Run 'npm install' first."
    exit 1
else
    echo "✅ Dependencies installed"
fi

# Check if .env.local exists
if [ ! -f ".env.local" ]; then
    echo "❌ .env.local file not found. Copy from .env.example and configure."
    exit 1
else
    echo "✅ .env.local file exists"
fi

# Check required environment variables
source .env.local

REQUIRED_VARS=(
    "DATABASE_URL"
    "NEXTAUTH_SECRET"
    "ENCRYPTION_KEY"
    "OPENAI_API_KEY"
    "NEXT_PUBLIC_FIREBASE_API_KEY"
    "FIREBASE_ADMIN_PROJECT_ID"
)

for var in "${REQUIRED_VARS[@]}"; do
    if [ -z "${!var}" ]; then
        echo "❌ Missing required environment variable: $var"
        exit 1
    else
        echo "✅ $var is set"
    fi
done

# Test API health check
echo "🔍 Testing API health check..."
if command -v curl &> /dev/null; then
    # Start server in background for testing
    npm run dev &
    SERVER_PID=$!
    
    # Wait for server to start
    sleep 5
    
    # Test health endpoint
    HEALTH_RESPONSE=$(curl -s http://localhost:3000/api/health)
    
    # Kill the test server
    kill $SERVER_PID 2>/dev/null
    
    if echo "$HEALTH_RESPONSE" | grep -q "healthy"; then
        echo "✅ API health check passed"
    else
        echo "⚠️  API health check failed - check your environment variables"
    fi
else
    echo "⚠️  curl not available - skipping API test"
fi

echo ""
echo "🎉 VedOps Platform validation complete!"
echo ""
echo "Ready to start:"
echo "1. npm run dev"
echo "2. Visit http://localhost:3000"
echo "3. Initialize database with: npm run db:init"
echo ""
echo "🚀 May your deployments be swift and your code be divine!"
