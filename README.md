# 🚀 DSRT Engine

<div align="center">

![DSRT Engine](https://img.shields.io/badge/DSRT-Engine-blue)
![Version](https://img.shields.io/badge/version-1.0.0-green)
![License](https://img.shields.io/badge/license-MIT-yellow)
![Build](https://github.com/dsrt-engine/dsrt-engine/actions/workflows/ci.yml/badge.svg)
![Tests](https://img.shields.io/badge/tests-passing-brightgreen)

**Powerful. Modular. Simple.**

A modern game development framework for the web.

[Documentation](https://docs.dsrt-engine.dev) · [Examples](https://examples.dsrt-engine.dev) · [GitHub](https://github.com/dsrt-engine/dsrt-engine)

</div>

## ✨ Features

- 🎮 **Entity Component System** - Flexible architecture
- 🔧 **Modular Design** - Easy to extend and customize
- 🚀 **High Performance** - Optimized rendering pipeline
- 📦 **Built-in Modules** - Physics, Audio, UI, and more
- 🔌 **Plugin System** - Extensible architecture
- 🎨 **Multiple Renderers** - WebGL2, Canvas 2D, WebGPU
- 🌐 **Cross Platform** - Browser, Node.js, Electron

## 🚀 Quick Start

### Installation

```bash
npm install dsrt-engine
# or
yarn add dsrt-engine
# or
<script src="https://unpkg.com/dsrt-engine"></script>
```

Basic Usage

```javascript
import { Engine, Scene, Entity, Transform } from 'dsrt-engine';

// Create engine
const engine = new Engine({
  canvas: '#game-canvas',
  width: 800,
  height: 600,
  debug: true
});

// Initialize
await engine.initialize();

// Create scene
const scene = engine.sceneManager.create('main');

// Create player entity
const player = new Entity('Player');
player.addComponent(new Transform(100, 100));
player.addComponent(new Sprite('player.png'));

// Add to scene
scene.addEntity(player);

// Start engine
engine.start();
```

📖 Documentation

Full documentation is available at docs.dsrt-engine.dev

· Getting Started
· API Reference
· Tutorials
· Examples

🎮 Examples

Check out our examples:

```bash
# Clone the repository
git clone https://github.com/dsrt-engine/dsrt-engine.git
cd dsrt-engine

# Install dependencies
npm install

# Run examples
npm run serve:examples
```

Available examples:

· Basic Game - Simple entity system
· Physics Demo - Physics simulation
· Particle System - Visual effects
· UI System - User interface

🔧 Development

Setup

```bash
# Clone repository
git clone https://github.com/dsrt-engine/dsrt-engine.git
cd dsrt-engine

# Install dependencies
npm install

# Start development server
npm run dev

# Run tests
npm test

# Build for production
npm run build
```

Project Structure

```
dsrt-engine/
├── src/                    # Source code
│   ├── internal/          # Internal implementation
│   ├── external/          # Public API
│   ├── types/             # Type definitions
│   └── index.js           # Main entry point
├── examples/              # Example projects
├── tests/                 # Test files
├── docs/                  # Documentation
└── dist/                  # Built files
```

🤝 Contributing

We welcome contributions! Please see our Contributing Guide for details.

Development Process

1. Fork the repository
2. Create a feature branch (git checkout -b feature/amazing-feature)
3. Commit changes (git commit -m 'Add amazing feature')
4. Push to branch (git push origin feature/amazing-feature)
5. Open a Pull Request

📄 License

DSRT Engine is MIT licensed.

🙏 Acknowledgments

· Inspired by Three.js, Babylon.js, and Unity
· Built with modern JavaScript/TypeScript
· Community driven development

📞 Support

· GitHub Issues
· Discord Community
· Twitter

---

<div align="center">
Made with ❤️ by the DSRT Engine Team
</div>
```

CONTRIBUTING.md:

```markdown
# Contributing to DSRT Engine

Thank you for considering contributing to DSRT Engine!

## 🏗️ Development Setup

1. **Fork & Clone**
   ```bash
   git clone https://github.com/YOUR_USERNAME/dsrt-engine.git
   cd dsrt-engine
```

1. Install Dependencies
   ```bash
   npm install
   ```
2. Build Project
   ```bash
   npm run build:brand
   npm run build:dev
   ```
3. Run Tests
   ```bash
   npm test
   ```

📝 Code Style

· Use ES6+ features
· Follow Airbnb JavaScript Style Guide
· Use JSDoc for documentation
· Write tests for new features
· Update documentation as needed

🔧 Commit Convention

We use Conventional Commits:

· feat: New feature
· fix: Bug fix
· docs: Documentation
· style: Code style
· refactor: Code refactoring
· test: Adding tests
· chore: Maintenance

🐛 Reporting Bugs

1. Check existing issues
2. Use bug report template
3. Include reproduction steps
4. Add screenshots if applicable

💡 Feature Requests

1. Check existing features
2. Explain use case
3. Suggest implementation
4. Consider backwards compatibility

🚀 Pull Request Process

1. Update README.md if needed
2. Add tests for new code
3. Ensure tests pass
4. Update documentation
5. Request review

📚 Documentation

· Keep JSDoc comments updated
· Update README.md if needed
· Add examples for new features
· Update API documentation

🤝 Code of Conduct

Be respectful and inclusive. We follow the Contributor Covenant.

📄 License

By contributing, you agree that your contributions will be licensed under the MIT License.

```

### **10. SETUP DEPLOYMENT & HOSTING**

**a. Setup GitHub Pages untuk docs:**
```bash
# Buat folder docs
mkdir -p docs

# Buat index.html untuk docs
cat > docs/index.html << 'EOF'
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>DSRT Engine Documentation</title>
    <meta http-equiv="refresh" content="0; url=https://docs.dsrt-engine.dev">
</head>
<body>
    <p>Redirecting to <a href="https://docs.dsrt-engine.dev">DSRT Engine Documentation</a></p>
</body>
</html>
EOF
```

b. Setup untuk npm publish:

```bash
# Login ke npm
npm login

# Test build
npm run build:all

# Test package
npm pack

# Jika semua baik, publish
npm publish --access public
```
