# DSRT Examples

Welcome to DSRT examples! These examples demonstrate various features and usage patterns of the DSRT 3D Engine.

## 📁 Example Structure

### 01-quick-start
A simple getting started example that shows basic 3D object creation and interaction.

**Features:**
- Basic scene setup
- Object creation (cubes, spheres)
- Lighting setup
- User interaction
- Keyboard controls

**Files:**
- `index.html` - Main HTML file
- `app.js` - JavaScript application code
- `style.css` - Styling

### 02-model-viewer
A complete 3D model viewer with loading, manipulation, and visualization features.

**Features:**
- GLTF/OBJ model loading
- Model centering and scaling
- Interactive camera controls
- Model information display
- Screenshot capability
- Wireframe mode

**Files:**
- `index.html` - Main HTML file
- `viewer.js` - Model viewer implementation
- `README.md` - Specific instructions

### 03-particles
Demonstrates particle system creation and animation.

**Features:**
- Particle system generation
- Custom shader materials
- Performance optimization
- Interactive controls

### 04-game-template
A template for creating games with DSRT.

**Features:**
- Game loop implementation
- Input handling
- Scene management
- TypeScript support
- Asset loading

### 05-custom-shader
Advanced shader programming examples.

**Features:**
- Custom vertex/fragment shaders
- Shader material creation
- Uniform management
- Post-processing effects

### 06-physics-demo
Physics simulation examples.

**Features:**
- Rigid body physics
- Collision detection
- Force application
- Physics debugging

## 🚀 Getting Started

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-username/dsrt.git
   cd dsrt
```

1. Install dependencies:
   ```bash
   npm install
   ```
2. Run a development server:
   ```bash
   npm start
   ```
3. Open an example:
   · Navigate to http://localhost:3000/examples/01-quick-start/
   · Or open the HTML file directly in your browser

## 📚 How to Use Examples

Each example is self-contained and includes:

1. HTML File - The main page structure
2. JavaScript File - The application logic
3. Optional CSS - Styling
4. README - Specific instructions

Basic Usage Pattern

```javascript
// Import DSRT (adjust path as needed)
import DSRT from '../../DSRT.js';

async function init() {
    // Initialize engine
    const app = await DSRT.init({
        container: '#app',
        renderer: 'webgl'
    });
    
    // Create scene
    const scene = new DSRT.Scene();
    
    // Add objects
    const cube = DSRT.createCube({ color: 0xff0000 });
    scene.add(cube);
    
    // Setup camera
    app.camera.position.set(0, 0, 5);
    
    // Set scene
    app.scene = scene;
    
    // Animation loop
    app.on('frame', ({ delta }) => {
        cube.rotation.x += delta;
        cube.rotation.y += delta;
    });
}
```

## 🔧 Customizing Examples

Change Renderer

```javascript
// WebGL (default)
await DSRT.init({ renderer: 'webgl' });

// WebGPU (if supported)
await DSRT.init({ renderer: 'webgpu' });

// Canvas 2D
await DSRT.init({ renderer: 'canvas' });
```

Add Lighting

```javascript
// Ambient light
const ambient = new DSRT.AmbientLight(0x404040);
scene.add(ambient);

// Directional light
const directional = new DSRT.DirectionalLight(0xffffff, 0.8);
directional.position.set(5, 10, 7);
scene.add(directional);
```

Load Resources

```javascript
// Load texture
const texture = await DSRT.loadTexture('path/to/texture.jpg');

// Load 3D model
const model = await DSRT.loadModel('path/to/model.gltf');
```

## 🎯 Best Practices

1. Error Handling: Always wrap DSRT initialization in try-catch blocks
2. Resource Management: Clean up resources when done
3. Performance: Use appropriate level of detail for your needs
4. Responsive Design: Handle window resize events
5. Accessibility: Add ARIA labels and keyboard navigation

## 🆘 Troubleshooting

Common Issues

1. "DSRT is not defined"
   · Check import path is correct
   · Ensure DSRT.js is in the correct location
2. "Failed to load module"
   · Check network console for 404 errors
   · Verify module paths in DSRT.MODULES.MAP.js
3. Poor Performance
   · Reduce polygon count
   · Use simpler materials
   · Implement frustum culling
4. Black Screen
   · Check console for WebGL errors
   · Verify camera position
   · Ensure lights are added

## 📖 API Reference

For complete API documentation, see the main DSRT documentation.

## 🤝 Contributing

Want to add an example? Follow these steps:

1. Fork the repository
2. Create a new folder in examples/
3. Include all necessary files
4. Update this README
5. Submit a pull request

## 📄 License

These examples are released under the MIT License. See LICENSE file for details.

---

## appy Coding! 🎮✨

```

## **4. examples/04-game-template/game.ts** (TypeScript Example)

```typescript
/**
 * DSRT Game Template - TypeScript Version
 * A template for creating games with DSRT
 */

import DSRT from '../../DSRT.js';

// Type definitions for our game
interface GameConfig {
    container: string;
    width?: number;
    height?: number;
    showStats?: boolean;
    debugMode?: boolean;
}

interface Player {
    mesh: DSRT.Mesh;
    speed: number;
    health: number;
    score: number;
}

interface Enemy {
    mesh: DSRT.Mesh;
    speed: number;
    health: number;
}

class DSRTGame {
    private app: any; // Using any for simplicity, should be DSRT.DSRTApplication
    private config: GameConfig;
    private player: Player | null = null;
    private enemies: Enemy[] = [];
    private bullets: DSRT.Mesh[] = [];
    private isRunning = false;
    private score = 0;
    private level = 1;
    
    constructor(config: GameConfig) {
        this.config = {
            showStats: true,
            debugMode: false,
            ...config
        };
    }
    
    async initialize(): Promise<void> {
        try {
            console.log('🎮 Initializing DSRT Game...');
            
            // Initialize DSRT engine
            this.app = await DSRT.init({
                container: this.config.container,
                renderer: 'webgl',
                antialias: true,
                logging: { level: this.config.debugMode ? 'debug' : 'info' }
            });
            
            // Create game scene
            await this.createScene();
            
            // Setup game systems
            this.setupInput();
            this.setupUI();
            this.setupGameLoop();
            
            // Start the game
            this.start();
            
            console.log('✅ Game initialized successfully');
            
        } catch (error) {
            console.error('❌ Failed to initialize game:', error);
            throw error;
        }
    }
    
    private async createScene(): Promise<void> {
        // Create scene with lighting
        const scene = new DSRT.Scene();
        
        // Add background
        scene.background = new DSRT.Color(0x87CEEB); // Sky blue
        
        // Add ground
        const ground = DSRT.createPlane({
            width: 20,
            height: 20,
            color: 0x228B22, // Forest green
            position: new DSRT.Vec3(0, -1, 0)
        });
        scene.add(ground);
        
        // Add lighting
        const ambientLight = new DSRT.AmbientLight(0x404040, 0.6);
        scene.add(ambientLight);
        
        const directionalLight = new DSRT.DirectionalLight(0xffffff, 0.8);
        directionalLight.position.set(10, 20, 10);
        scene.add(directionalLight);
        
        // Create player
        this.player = {
            mesh: DSRT.createCube({
                size: 1,
                color: 0x0000ff, // Blue
                position: new DSRT.Vec3(0, 0.5, 0)
            }),
            speed: 5,
            health: 100,
            score: 0
        };
        scene.add(this.player.mesh);
        
        // Create initial enemies
        this.spawnEnemies(3);
        
        // Set the scene
        this.app.scene = scene;
        
        // Setup camera
        this.app.camera.position.set(0, 10, 15);
        this.app.camera.lookAt(new DSRT.Vec3(0, 0, 0));
    }
    
    private spawnEnemies(count: number): void {
        for (let i = 0; i < count; i++) {
            const enemy: Enemy = {
                mesh: DSRT.createSphere({
                    radius: 0.5,
                    color: 0xff0000, // Red
                    position: new DSRT.Vec3(
                        (Math.random() - 0.5) * 15,
                        0.5,
                        (Math.random() - 0.5) * 15
                    )
                }),
                speed: 1 + Math.random(),
                health: 50
            };
            
            this.app.scene.add(enemy.mesh);
            this.enemies.push(enemy);
        }
    }
    
    private setupInput(): void {
        // Keyboard controls
        const keys: { [key: string]: boolean } = {};
        
        document.addEventListener('keydown', (e) => {
            keys[e.key] = true;
            
            // Space bar to shoot
            if (e.key === ' ' && this.player) {
                this.shoot();
            }
        });
        
        document.addEventListener('keyup', (e) => {
            keys[e.key] = false;
        });
        
        // Mouse controls
        this.app.on('click', (event: any) => {
            if (this.player) {
                this.shootAt(event.x, event.y);
            }
        });
        
        // Update player movement in game loop
        this.app.on('frame', ({ delta }: { delta: number }) => {
            if (!this.player || !this.isRunning) return;
            
            const playerMesh = this.player.mesh;
            const speed = this.player.speed * delta;
            
            // Movement
            if (keys['ArrowUp'] || keys['w'] || keys['W']) {
                playerMesh.position.z -= speed;
            }
            if (keys['ArrowDown'] || keys['s'] || keys['S']) {
                playerMesh.position.z += speed;
            }
            if (keys['ArrowLeft'] || keys['a'] || keys['A']) {
                playerMesh.position.x -= speed;
            }
            if (keys['ArrowRight'] || keys['d'] || keys['D']) {
                playerMesh.position.x += speed;
            }
            
            // Keep player in bounds
            playerMesh.position.x = Math.max(-8, Math.min(8, playerMesh.position.x));
            playerMesh.position.z = Math.max(-8, Math.min(8, playerMesh.position.z));
        });
    }
    
    private shoot(): void {
        if (!this.player) return;
        
        const bullet = DSRT.createSphere({
            radius: 0.1,
            color: 0xffff00, // Yellow
            position: new DSRT.Vec3(
                this.player.mesh.position.x,
                this.player.mesh.position.y,
                this.player.mesh.position.z
            )
        });
        
        this.app.scene.add(bullet);
        this.bullets.push(bullet);
        
        // Remove bullet after 2 seconds
        setTimeout(() => {
            this.removeBullet(bullet);
        }, 2000);
    }
    
    private shootAt(x: number, y: number): void {
        // Convert screen coordinates to 3D world coordinates
        // This would require raycasting implementation
        console.log('Shoot at:', x, y);
        this.shoot(); // For now, just shoot forward
    }
    
    private removeBullet(bullet: DSRT.Mesh): void {
        const index = this.bullets.indexOf(bullet);
        if (index > -1) {
            this.app.scene.remove(bullet);
            this.bullets.splice(index, 1);
        }
    }
    
    private setupUI(): void {
        // Create game UI
        const ui = document.createElement('div');
        ui.id = 'game-ui';
        ui.innerHTML = `
            <div style="position: absolute; top: 20px; left: 20px; background: rgba(0,0,0,0.8); 
                  color: white; padding: 15px; border-radius: 10px; font-family: Arial, sans-serif;">
                <h3 style="margin: 0 0 10px 0;">DSRT Game</h3>
                <div style="margin-bottom: 5px;">Score: <span id="score">0</span></div>
                <div style="margin-bottom: 5px;">Level: <span id="level">1</span></div>
                <div style="margin-bottom: 5px;">Health: <span id="health">100</span></div>
                <div style="margin-bottom: 5px;">Enemies: <span id="enemies">3</span></div>
                <button id="pause-btn" style="margin-top: 10px; padding: 5px 10px; background: #4CAF50; 
                      color: white; border: none; border-radius: 3px; cursor: pointer;">
                    ⏸️ Pause
                </button>
            </div>
        `;
        
        document.body.appendChild(ui);
        
        // Pause button
        document.getElementById('pause-btn')?.addEventListener('click', () => {
            this.togglePause();
        });
    }
    
    private updateUI(): void {
        if (!this.player) return;
        
        document.getElementById('score')!.textContent = this.score.toString();
        document.getElementById('level')!.textContent = this.level.toString();
        document.getElementById('health')!.textContent = this.player.health.toString();
        document.getElementById('enemies')!.textContent = this.enemies.length.toString();
    }
    
    private setupGameLoop(): void {
        this.app.on('frame', ({ delta }: { delta: number }) => {
            if (!this.isRunning) return;
            
            // Update game state
            this.update(delta);
            
            // Update UI
            this.updateUI();
            
            // Check game over
            if (this.player && this.player.health <= 0) {
                this.gameOver();
            }
        });
    }
    
    private update(delta: number): void {
        if (!this.player) return;
        
        // Update bullets
        this.updateBullets(delta);
        
        // Update enemies
        this.updateEnemies(delta);
        
        // Check collisions
        this.checkCollisions();
        
        // Level progression
        if (this.enemies.length === 0) {
            this.levelUp();
        }
    }
    
    private updateBullets(delta: number): void {
        for (let i = this.bullets.length - 1; i >= 0; i--) {
            const bullet = this.bullets[i];
            bullet.position.z -= 10 * delta;
            
            // Remove bullets that go too far
            if (bullet.position.z < -20) {
                this.removeBullet(bullet);
            }
        }
    }
    
    private updateEnemies(delta: number): void {
        if (!this.player) return;
        
        for (const enemy of this.enemies) {
            // Move enemy toward player
            const direction = new DSRT.Vec3().subVectors(
                this.player.mesh.position,
                enemy.mesh.position
            ).normalize();
            
            enemy.mesh.position.add(direction.multiplyScalar(enemy.speed * delta));
            
            // Rotate enemy
            enemy.mesh.rotation.y += delta;
        }
    }
    
    private checkCollisions(): void {
        if (!this.player) return;
        
        // Check bullet-enemy collisions
        for (let i = this.bullets.length - 1; i >= 0; i--) {
            const bullet = this.bullets[i];
            
            for (let j = this.enemies.length - 1; j >= 0; j--) {
                const enemy = this.enemies[j];
                
                if (this.checkCollision(bullet, enemy.mesh, 0.6)) {
                    // Hit enemy
                    enemy.health -= 25;
                    
                    if (enemy.health <= 0) {
                        // Remove enemy
                        this.app.scene.remove(enemy.mesh);
                        this.enemies.splice(j, 1);
                        this.score += 100;
                    }
                    
                    // Remove bullet
                    this.removeBullet(bullet);
                    break;
                }
            }
        }
        
        // Check enemy-player collisions
        for (const enemy of this.enemies) {
            if (this.checkCollision(this.player.mesh, enemy.mesh, 1)) {
                // Player hit
                this.player.health -= 10;
                
                // Knockback
                const direction = new DSRT.Vec3().subVectors(
                    this.player.mesh.position,
                    enemy.mesh.position
                ).normalize();
                
                this.player.mesh.position.add(direction.multiplyScalar(1));
            }
        }
    }
    
    private checkCollision(obj1: DSRT.Mesh, obj2: DSRT.Mesh, threshold: number): boolean {
        const distance = obj1.position.distanceTo(obj2.position);
        return distance < threshold;
    }
    
    private levelUp(): void {
        this.level++;
        this.score += 500;
        
        // Spawn more enemies
        this.spawnEnemies(3 + this.level);
        
        // Increase player speed
        if (this.player) {
            this.player.speed += 0.5;
        }
        
        console.log(`🎯 Level up! Now level ${this.level}`);
    }
    
    private gameOver(): void {
        this.isRunning = false;
        
        // Show game over screen
        const gameOverUI = document.createElement('div');
        gameOverUI.innerHTML = `
            <div style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); 
                  background: rgba(0,0,0,0.9); color: white; padding: 30px; border-radius: 15px; 
                  text-align: center; z-index: 2000;">
                <h2 style="margin: 0 0 20px 0;">Game Over</h2>
                <div style="margin-bottom: 15px; font-size: 18px;">
                    <div>Final Score: ${this.score}</div>
                    <div>Level Reached: ${this.level}</div>
                </div>
                <button id="restart-btn" style="padding: 10px 20px; background: #4CAF50; color: white; 
                      border: none; border-radius: 5px; font-size: 16px; cursor: pointer;">
                    🔄 Restart Game
                </button>
            </div>
        `;
        
        document.body.appendChild(gameOverUI);
        
        document.getElementById('restart-btn')?.addEventListener('click', () => {
            gameOverUI.remove();
            this.restart();
        });
    }
    
    private start(): void {
        this.isRunning = true;
        console.log('🚀 Game started!');
    }
    
    private togglePause(): void {
        this.isRunning = !this.isRunning;
        const button = document.getElementById('pause-btn') as HTMLButtonElement;
        button.textContent = this.isRunning ? '⏸️ Pause' : '▶️ Resume';
        console.log(this.isRunning ? 'Game resumed' : 'Game paused');
    }
    
    private restart(): void {
        // Reset game state
        this.score = 0;
        this.level = 1;
        
        // Clear enemies and bullets
        this.enemies.forEach(enemy => this.app.scene.remove(enemy.mesh));
        this.enemies = [];
        
        this.bullets.forEach(bullet => this.app.scene.remove(bullet));
        this.bullets = [];
        
        // Reset player
        if (this.player) {
            this.player.health = 100;
            this.player.score = 0;
            this.player.mesh.position.set(0, 0.5, 0);
            
            // Spawn initial enemies
            this.spawnEnemies(3);
            
            // Start game
            this.start();
        }
    }
    
    destroy(): void {
        if (this.app) {
            this.app.destroy();
        }
        
        // Remove UI
        const ui = document.getElementById('game-ui');
        if (ui) {
            ui.remove();
        }
        
        console.log('🛑 Game destroyed');
    }
}

// Export for use in other files
export { DSRTGame, GameConfig };

// Example usage
async function runGame() {
    const game = new DSRTGame({
        container: '#app',
        showStats: true,
        debugMode: false
    });
    
    try {
        await game.initialize();
        return game;
    } catch (error) {
        console.error('Failed to run game:', error);
        return null;
    }
}

// Auto-run if this is the main module
if (typeof window !== 'undefined') {
    window.addEventListener('DOMContentLoaded', () => {
        runGame().catch(console.error);
    });
}
