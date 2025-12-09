#!/bin/bash

echo "🚀 Starting DSRT Engine Setup..."
echo "================================"

# Clean up
echo "🧹 Cleaning up..."
rm -rf node_modules dist

# Check package.json
if [ ! -f "package.json" ]; then
    echo "❌ package.json not found!"
    echo "Creating default package.json..."
    cat > package.json << 'JSONEOF'
{
  "name": "@dsrt-docs/dsrt-engine",
  "version": "1.0.0",
  "description": "A modern game development framework for the web",
  "main": "dist/dsrt-engine.min.js",
  "scripts": {
    "dev": "echo 'Dev server coming soon'",
    "build": "echo 'Build system coming soon'",
    "test": "echo 'Test system coming soon'",
    "start": "echo 'Starting development...'"
  }
}
JSONEOF
fi

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Setup git hooks
echo "🔧 Setting up git hooks..."
if [ -d ".githooks" ]; then
    cp .githooks/* .git/hooks/ 2>/dev/null || true
    chmod +x .git/hooks/* 2>/dev/null || true
else
    echo "⚠️  No .githooks directory found, skipping..."
fi

# Create basic structure
echo "🏗️  Creating basic structure..."
mkdir -p src/{core,components,systems,utils} dist examples

# Create minimal source files
echo "📝 Creating minimal source files..."

# Create main index.js
cat > src/index.js << 'JSEOF'
// DSRT Engine - Main Entry Point
export * from './core/engine.js';
export * from './core/scene.js';
export * from './components/transform.js';

console.log('🚀 DSRT Engine loaded successfully!');
JSEOF

# Create engine.js
cat > src/core/engine.js << 'JSEOF'
/**
 * DSRT Engine Core
 */
export class Engine {
    constructor(config = {}) {
        this.config = config;
        this.scenes = new Map();
        this.isRunning = false;
    }
    
    start() {
        this.isRunning = true;
        console.log('🎮 Engine started!');
    }
    
    stop() {
        this.isRunning = false;
        console.log('🛑 Engine stopped!');
    }
}
JSEOF

# Create transform component
cat > src/components/transform.js << 'JSEOF'
/**
 * Transform Component
 */
export class Transform {
    constructor(x = 0, y = 0, z = 0) {
        this.x = x;
        this.y = y;
        this.z = z;
    }
    
    setPosition(x, y, z) {
        this.x = x;
        this.y = y;
        this.z = z;
    }
}
JSEOF

echo ""
echo "✅ Setup complete!"
echo ""
echo "📋 Next steps:"
echo "   1. Run 'npm start' to begin development"
echo "   2. Check 'src/' directory for source files"
echo "   3. Run 'ls -la' to see project structure"
echo ""
echo "🎮 Happy coding with DSRT Engine!"
