# 🚀 DSRT Engine

<div align="center">

![DSRT Engine](https://img.shields.io/badge/DSRT-Engine-blue)
![Version](https://img.shields.io/badge/version-1.0.0-green)
![License](https://img.shields.io/badge/license-MIT-yellow)
![Build](https://github.com/DSRT-Docs/dsrt-engine/actions/workflows/ci.yml/badge.svg)
![Tests](https://img.shields.io/badge/tests-passing-brightgreen)

**Powerful. Modular. Simple.**

A modern game development framework for the web.

[Documentation](https://dsrt-docs.github.io/dsrt-engine/) · [Examples](https://dsrt-docs.github.io/dsrt-engine/examples) · [GitHub](https://github.com/DSRT-Docs/dsrt-engine)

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
npm install @dsrt-docs/dsrt-engine
# or
yarn add @dsrt-docs/dsrt-engine
# or
<script src="https://cdn.jsdelivr.net/npm/@dsrt-docs/dsrt-engine@latest/dist/dsrt-engine.min.js"></script>
```

Basic Usage

```javascript
import { Engine, Scene, Entity, Transform } from '@dsrt-docs/dsrt-engine';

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

Full documentation is available at https://dsrt-docs.github.io/dsrt-engine/

· Getting Started
· API Reference
· Tutorials
· Examples

🎮 Examples

Check out our examples:

```bash
# Clone the repository
git clone https://github.com/DSRT-Docs/dsrt-engine.git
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
git clone https://github.com/DSRT-Docs/dsrt-engine.git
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
│   ├── core/              # Core engine systems
│   ├── systems/           # ECS systems
│   ├── components/        # Built-in components
│   ├── renderers/         # Renderer implementations
│   ├── utils/             # Utility functions
│   └── index.js           # Main entry point
├── examples/              # Example projects
├── tests/                 # Test files
├── docs/                  # Documentation
├── packages/              # Package distribution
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

DSRT Engine is MIT licensed. See LICENSE for details.

🙏 Acknowledgments

· Built with modern JavaScript/TypeScript
· Community driven development

📞 Support

· GitHub Issues
· Documentation
· Examples

---

<div align="center">
Made with ❤️ by the DSRT Engine Team
</div>
