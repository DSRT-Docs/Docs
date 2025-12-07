/**
 * Model Viewer Example for DSRT
 * Demonstrates 3D model loading and interaction
 */

import DSRT from '../../DSRT.js';

class ModelViewer {
    constructor(containerId = '#app') {
        this.containerId = containerId;
        this.app = null;
        this.model = null;
        this.isRotating = true;
        this.rotationSpeed = 0.5;
    }
    
    async initialize() {
        try {
            console.log('🎨 Initializing Model Viewer...');
            
            // Initialize DSRT
            this.app = await DSRT.init({
                container: this.containerId,
                renderer: 'webgl',
                antialias: true,
                alpha: true
            });
            
            // Create scene
            const scene = new DSRT.Scene();
            
            // Setup lighting
            this.setupLighting(scene);
            
            // Setup camera
            this.setupCamera();
            
            // Add grid helper
            this.addHelpers(scene);
            
            // Set scene
            this.app.scene = scene;
            
            // Setup controls
            this.setupControls();
            
            // Setup UI
            this.setupUI();
            
            console.log('✅ Model Viewer Ready');
            
        } catch (error) {
            console.error('Failed to initialize Model Viewer:', error);
            throw error;
        }
    }
    
    setupLighting(scene) {
        // Ambient light
        const ambientLight = new DSRT.AmbientLight(0x404040, 0.6);
        scene.add(ambientLight);
        
        // Directional light
        const directionalLight = new DSRT.DirectionalLight(0xffffff, 0.8);
        directionalLight.position.set(5, 10, 7);
        scene.add(directionalLight);
        
        // Hemisphere light for natural lighting
        const hemisphereLight = new DSRT.HemisphereLight(0xffffbb, 0x080820, 0.3);
        scene.add(hemisphereLight);
    }
    
    setupCamera() {
        // Position camera
        this.app.camera.position.set(0, 2, 5);
        this.app.camera.lookAt(new DSRT.Vec3(0, 0, 0));
        
        // Add camera controls
        this.setupCameraControls();
    }
    
    setupCameraControls() {
        let isDragging = false;
        let previousMousePosition = { x: 0, y: 0 };
        
        const canvas = this.app.renderer.domElement;
        
        canvas.addEventListener('mousedown', (e) => {
            isDragging = true;
            previousMousePosition = { x: e.clientX, y: e.clientY };
        });
        
        canvas.addEventListener('mousemove', (e) => {
            if (!isDragging || !this.model) return;
            
            const deltaX = e.clientX - previousMousePosition.x;
            const deltaY = e.clientY - previousMousePosition.y;
            
            this.model.rotation.y += deltaX * 0.01;
            this.model.rotation.x += deltaY * 0.01;
            
            previousMousePosition = { x: e.clientX, y: e.clientY };
        });
        
        canvas.addEventListener('mouseup', () => {
            isDragging = false;
        });
        
        canvas.addEventListener('wheel', (e) => {
            e.preventDefault();
            const delta = e.deltaY * 0.001;
            this.app.camera.position.z += delta * 5;
        });
    }
    
    addHelpers(scene) {
        // Grid helper
        const gridSize = 10;
        const gridDivisions = 10;
        const gridHelper = DSRT.createGridHelper({
            size: gridSize,
            divisions: gridDivisions,
            color: 0x444444
        });
        scene.add(gridHelper);
        
        // Axes helper
        const axesHelper = DSRT.createAxesHelper(2);
        scene.add(axesHelper);
    }
    
    async loadModel(url) {
        try {
            console.log(`📥 Loading model: ${url}`);
            
            // Remove previous model
            if (this.model) {
                this.app.scene.remove(this.model);
            }
            
            // Show loading indicator
            this.showLoading(true);
            
            // Load model
            this.model = await DSRT.loadModel(url);
            
            // Center model
            this.centerModel();
            
            // Scale model to fit view
            this.scaleModelToFit();
            
            // Add to scene
            this.app.scene.add(this.model);
            
            // Update UI
            this.showLoading(false);
            this.updateModelInfo();
            
            console.log(`✅ Model loaded successfully`);
            
        } catch (error) {
            console.error(`❌ Failed to load model:`, error);
            this.showLoading(false);
            this.showError(`Failed to load model: ${error.message}`);
            
            // Load fallback cube
            this.loadFallbackModel();
        }
    }
    
    centerModel() {
        if (!this.model) return;
        
        // Compute bounding box
        const box = new DSRT.Box3();
        box.setFromObject(this.model);
        
        const center = box.getCenter(new DSRT.Vec3());
        const size = box.getSize(new DSRT.Vec3());
        
        // Center model
        this.model.position.sub(center);
        
        return { center, size };
    }
    
    scaleModelToFit() {
        if (!this.model) return;
        
        const box = new DSRT.Box3();
        box.setFromObject(this.model);
        const size = box.getSize(new DSRT.Vec3());
        
        // Calculate scale to fit in view
        const maxSize = Math.max(size.x, size.y, size.z);
        const scale = 2 / maxSize;
        
        this.model.scale.setScalar(scale);
    }
    
    loadFallbackModel() {
        console.log('Loading fallback model...');
        
        // Create a simple cube as fallback
        this.model = DSRT.createCube({
            size: 1,
            color: 0x00ff00,
            position: new DSRT.Vec3(0, 0.5, 0)
        });
        
        this.app.scene.add(this.model);
    }
    
    setupControls() {
        // Animation loop
        this.app.on('frame', ({ delta }) => {
            if (this.isRotating && this.model) {
                this.model.rotation.y += delta * this.rotationSpeed;
            }
        });
        
        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            switch (e.key) {
                case ' ':
                    this.toggleRotation();
                    break;
                case 'r':
                case 'R':
                    this.resetView();
                    break;
                case '+':
                case '=':
                    this.rotationSpeed += 0.1;
                    break;
                case '-':
                case '_':
                    this.rotationSpeed = Math.max(0.1, this.rotationSpeed - 0.1);
                    break;
            }
        });
    }
    
    setupUI() {
        // Create control panel
        const controls = document.createElement('div');
        controls.className = 'model-viewer-controls';
        controls.innerHTML = `
            <div style="position: absolute; top: 20px; left: 20px; background: rgba(0,0,0,0.8); color: white; padding: 15px; border-radius: 10px; z-index: 1000;">
                <h3 style="margin: 0 0 10px 0;">Model Viewer</h3>
                <div style="margin-bottom: 10px;">
                    <input type="file" id="model-file" accept=".gltf,.glb,.obj,.fbx" style="color: white;">
                </div>
                <div style="display: flex; flex-direction: column; gap: 5px;">
                    <button id="toggle-rotation">⏸️ Pause Rotation</button>
                    <button id="reset-view">🔄 Reset View</button>
                    <button id="wireframe">🔲 Toggle Wireframe</button>
                    <button id="screenshot">📸 Take Screenshot</button>
                </div>
                <div style="margin-top: 10px; font-size: 12px;">
                    <div>Rotation Speed: <span id="speed-display">${this.rotationSpeed.toFixed(1)}</span></div>
                    <div>Drag: Rotate | Scroll: Zoom</div>
                </div>
            </div>
            <div id="loading" style="display: none; position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); 
                  background: rgba(0,0,0,0.8); color: white; padding: 20px; border-radius: 10px; z-index: 1001;">
                Loading model...
            </div>
            <div id="model-info" style="position: absolute; bottom: 20px; left: 20px; background: rgba(0,0,0,0.7); 
                  color: white; padding: 15px; border-radius: 10px; max-width: 300px;">
                No model loaded
            </div>
        `;
        
        document.body.appendChild(controls);
        
        // Add event listeners
        document.getElementById('model-file').addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                const url = URL.createObjectURL(file);
                this.loadModel(url);
            }
        });
        
        document.getElementById('toggle-rotation').addEventListener('click', () => {
            this.toggleRotation();
        });
        
        document.getElementById('reset-view').addEventListener('click', () => {
            this.resetView();
        });
        
        document.getElementById('wireframe').addEventListener('click', () => {
            this.toggleWireframe();
        });
        
        document.getElementById('screenshot').addEventListener('click', () => {
            this.takeScreenshot();
        });
    }
    
    toggleRotation() {
        this.isRotating = !this.isRotating;
        const button = document.getElementById('toggle-rotation');
        button.textContent = this.isRotating ? '⏸️ Pause Rotation' : '▶️ Resume Rotation';
    }
    
    resetView() {
        if (this.app && this.app.camera) {
            this.app.camera.position.set(0, 2, 5);
            this.app.camera.lookAt(new DSRT.Vec3(0, 0, 0));
            
            if (this.model) {
                this.model.rotation.set(0, 0, 0);
            }
        }
    }
    
    toggleWireframe() {
        if (!this.model) return;
        
        this.model.traverse((object) => {
            if (object.material) {
                object.material.wireframe = !object.material.wireframe;
            }
        });
    }
    
    takeScreenshot() {
        if (!this.app) return;
        
        const dataUrl = this.app.screenshot();
        const link = document.createElement('a');
        link.href = dataUrl;
        link.download = `dsrt-screenshot-${Date.now()}.png`;
        link.click();
        
        console.log('📸 Screenshot saved');
    }
    
    showLoading(show) {
        const loadingEl = document.getElementById('loading');
        if (loadingEl) {
            loadingEl.style.display = show ? 'block' : 'none';
        }
    }
    
    showError(message) {
        const infoEl = document.getElementById('model-info');
        if (infoEl) {
            infoEl.innerHTML = `<div style="color: #ff6b6b;">❌ ${message}</div>`;
        }
    }
    
    updateModelInfo() {
        if (!this.model) return;
        
        const infoEl = document.getElementById('model-info');
        if (!infoEl) return;
        
        // Count objects
        let vertices = 0;
        let faces = 0;
        let objects = 0;
        
        this.model.traverse((object) => {
            objects++;
            
            if (object.geometry && object.geometry.attributes && object.geometry.attributes.position) {
                vertices += object.geometry.attributes.position.count;
                
                if (object.geometry.index) {
                    faces += object.geometry.index.count / 3;
                }
            }
        });
        
        infoEl.innerHTML = `
            <h4 style="margin: 0 0 10px 0;">Model Information</h4>
            <div style="font-size: 12px; line-height: 1.4;">
                <div>📐 Vertices: ${vertices.toLocaleString()}</div>
                <div>🔺 Faces: ${faces.toLocaleString()}</div>
                <div>🎯 Objects: ${objects}</div>
                <div>🎨 Materials: ${this.countMaterials()}</div>
            </div>
        `;
    }
    
    countMaterials() {
        if (!this.model) return 0;
        
        const materials = new Set();
        this.model.traverse((object) => {
            if (object.material) {
                materials.add(object.material.uuid || object.material.type);
            }
        });
        
        return materials.size;
    }
    
    destroy() {
        if (this.app) {
            this.app.destroy();
        }
    }
}

// Example usage
async function runModelViewer() {
    const viewer = new ModelViewer('#app');
    
    try {
        await viewer.initialize();
        
        // Load a sample model (you would need to provide actual model files)
        // Example: await viewer.loadModel('models/sample.gltf');
        
        // For demo purposes, load a fallback cube
        viewer.loadFallbackModel();
        
    } catch (error) {
        console.error('Failed to run model viewer:', error);
    }
    
    return viewer;
}

// Run when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', runModelViewer);
} else {
    runModelViewer();
}

export { ModelViewer, runModelViewer };
