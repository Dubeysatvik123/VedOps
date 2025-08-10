#!/bin/bash

echo "🚀 Setting up VedOps Platform..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    exit 1
fi

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install npm first."
    exit 1
fi

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Check if .env.local exists
if [ ! -f ".env.local" ]; then
    echo "📝 Creating .env.local from .env.example..."
    cp .env.example .env.local
    echo "⚠️  Please update .env.local with your actual API keys and configuration."
    echo "📖 See README.md for detailed setup instructions."
else
    echo "✅ .env.local already exists"
fi

# Initialize database (will be called when server starts)
echo "🗄️  Database will be initialized on first API call"

echo ""
echo "✅ Setup complete!"
echo ""
echo "Next steps:"
echo "1. Update .env.local with your API keys"
echo "2. Run 'npm run dev' to start the development server"
echo "3. Visit http://localhost:3000 to see your app"
echo "4. Call POST /api/init to initialize the database"
echo ""
echo "🌟 VedOps Platform is ready to deploy divine DevSecOps automation!"
