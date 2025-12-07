// main.js
import DSRT from './DSRT.js';

async function createGame() {
    // 1. Initialize engine
    const app = await DSRT.init({
        container: '#game-container',
        renderer: 'webgl',
        antialias: true,
        logging: { level: 'debug' }
    });
    
    // 2. Create scene
    const scene = new DSRT.Scene();
    
    // 3. Add lighting
    const ambientLight = new DSRT.AmbientLight(0x404040);
    const directionalLight = new DSRT.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(1, 1, 1);
    
    scene.add(ambientLight);
    scene.add(directionalLight);
    
    // 4. Create objects
    const geometry = new DSRT.BoxGeometry(1, 1, 1);
    const material = new DSRT.BasicMaterial({ color: 0x00ff00 });
    const cube = new DSRT.Mesh(geometry, material);
    
    scene.add(cube);
    
    // 5. Position camera
    app.camera.position.z = 5;
    
    // 6. Set scene
    app.scene = scene;
    
    // 7. Animation loop
    app.on('frame', ({ delta }) => {
        cube.rotation.x += delta;
        cube.rotation.y += delta * 0.5;
    });
    
    // 8. Handle user input
    app.on('keydown', (event) => {
        if (event.key === 'ArrowUp') {
            cube.position.y += 0.1;
        } else if (event.key === 'ArrowDown') {
            cube.position.y -= 0.1;
        }
    });
    
    // 9. Load resources asynchronously
    try {
        const texture = await DSRT.loadTexture('path/to/texture.jpg');
        material.map = texture;
    } catch (error) {
        console.error('Failed to load texture:', error);
    }
    
    return app;
}

// Start the game
createGame().then(app => {
    console.log('Game started!');
    console.log('Engine stats:', DSRT.getStats());
});
