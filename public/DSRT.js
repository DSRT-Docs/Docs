/**
 * DSRT.js - Main Public API for DSRT 3D Engine
 * Open Source Version 1.0.0
 * Complete, user-friendly API for developers
 */

// ==================== MAIN EXPORT ====================

/**
 * DSRT - Main namespace for the 3D engine
 */
const DSRT = {
    
    // ============ CORE ENGINE ============
    
    /**
     * Initialize the DSRT engine
     * @param {Object} options - Engine configuration
     * @param {HTMLElement|string} options.container - DOM element or selector
     * @param {string} options.renderer - Renderer type ('webgl', 'webgpu', 'canvas')
     * @param {boolean} options.antialias - Enable antialiasing
     * @param {boolean} options.alpha - Enable transparency
     * @param {boolean} options.preserveDrawingBuffer - Preserve drawing buffer
     * @param {Object} options.logging - Logging configuration
     * @returns {Promise<DSRT.Application>} DSRT application instance
     */
    async init(options = {}) {
        const defaultOptions = {
            container: 'body',
            renderer: 'webgl',
            antialias: true,
            alpha: true,
            preserveDrawingBuffer: false,
            logging: {
                level: 'info',
                performance: true
            }
        };
        
        const config = { ...defaultOptions, ...options };
        
        // Initialize module system
        await ModuleRegistry.initialize({
            logLevel: config.logging.level,
            autoLoadCore: true,
            lazyLoad: false
        });
        
        // Create application instance
        const app = new DSRT.Application(config);
        
        // Store global reference
        window.DSRT = DSRT;
        
        console.log(`🎮 DSRT Engine ${DSRT.VERSION} initialized`);
        console.log(`📦 Loaded ${ModuleRegistry.getStats().loaded} modules`);
        
        return app;
    },
    
    /**
     * Get engine version
     * @returns {string} Version string
     */
    get VERSION() {
        return '1.0.0';
    },
    
    /**
     * Get engine information
     * @returns {Object} Engine info
     */
    get info() {
        return {
            name: 'DSRT 3D Engine',
            version: this.VERSION,
            author: 'DSRT Team',
            license: 'MIT',
            repository: 'https://github.com/dsrt-engine/dsrt',
            description: 'Open Source 3D Engine for Web'
        };
    },
    
    // ============ CORE MATH ============
    
    /** 2D Vector class */
    get Vec2() {
        return this.require('math/vectors/Vec2').Vec2;
    },
    
    /** 3D Vector class */
    get Vec3() {
        return this.require('math/vectors/Vec3').Vec3;
    },
    
    /** 4D Vector class */
    get Vec4() {
        return this.require('math/vectors/Vec4').Vec4;
    },
    
    /** 4x4 Matrix class */
    get Mat4() {
        return this.require('math/matrices/Mat4').Mat4;
    },
    
    /** Quaternion class */
    get Quat() {
        return this.require('math/rotation/Quat').Quat;
    },
    
    /** Euler angles class */
    get Euler() {
        return this.require('math/rotation/EulerAngles').Euler;
    },
    
    /** Color class */
    get Color() {
        return this.require('math/colour/Colour').Colour;
    },
    
    // ============ CORE OBJECTS ============
    
    /** Base 3D object class */
    get Object3D() {
        return this.require('core/objects/Object3D').Object3D;
    },
    
    /** 3D Scene container */
    get Scene() {
        return this.require('core/objects/Scene').Scene;
    },
    
    /** Object grouping */
    get Group() {
        return this.require('core/objects/Group').Group;
    },
    
    /** Mesh object */
    get Mesh() {
        return this.require('core/objects/Mesh').Mesh;
    },
    
    // ============ GEOMETRY ============
    
    /** Buffer geometry */
    get BufferGeometry() {
        return this.require('core/geometry/BufferGeometry').BufferGeometry;
    },
    
    /** Box geometry */
    get BoxGeometry() {
        return this.require('core/geometry/BoxGeometry').BoxGeometry;
    },
    
    /** Sphere geometry */
    get SphereGeometry() {
        return this.require('core/geometry/SphereGeometry').SphereGeometry;
    },
    
    /** Plane geometry */
    get PlaneGeometry() {
        return this.require('core/geometry/PlaneGeometry').PlaneGeometry;
    },
    
    // ============ MATERIALS ============
    
    /** Base material class */
    get Material() {
        return this.require('rendering/materials/Material').Material;
    },
    
    /** Basic material */
    get BasicMaterial() {
        return this.require('rendering/materials/BasicMaterial').BasicMaterial;
    },
    
    /** Lambert material */
    get LambertMaterial() {
        return this.require('rendering/materials/LambertMaterial').LambertMaterial;
    },
    
    /** Phong material */
    get PhongMaterial() {
        return this.require('rendering/materials/PhongMaterial').PhongMaterial;
    },
    
    /** Standard PBR material */
    get StandardMaterial() {
        return this.require('rendering/materials/PBRMaterial').PBRMaterial;
    },
    
    // ============ CAMERAS ============
    
    /** Base camera */
    get Camera() {
        return this.require('rendering/cameras/Camera').Camera;
    },
    
    /** Perspective camera */
    get PerspectiveCamera() {
        return this.require('rendering/cameras/PerspectiveCamera').PerspectiveCamera;
    },
    
    /** Orthographic camera */
    get OrthographicCamera() {
        return this.require('rendering/cameras/OrthographicCamera').OrthographicCamera;
    },
    
    // ============ LIGHTS ============
    
    /** Base light */
    get Light() {
        return this.require('rendering/lights/Light').Light;
    },
    
    /** Ambient light */
    get AmbientLight() {
        return this.require('rendering/lights/AmbientLight').AmbientLight;
    },
    
    /** Directional light */
    get DirectionalLight() {
        return this.require('rendering/lights/DirectionalLight').DirectionalLight;
    },
    
    /** Point light */
    get PointLight() {
        return this.require('rendering/lights/PointLight').PointLight;
    },
    
    /** Spot light */
    get SpotLight() {
        return this.require('rendering/lights/SpotLight').SpotLight;
    },
    
    // ============ RENDERERS ============
    
    /** WebGL Renderer */
    get WebGLRenderer() {
        return this.require('renderers/webgl/WebGLRenderer').WebGLRenderer;
    },
    
    /** WebGPU Renderer */
    get WebGPURenderer() {
        return this.require('renderers/webgpu/WebGPURenderer').WebGPURenderer;
    },
    
    /** Canvas Renderer */
    get CanvasRenderer() {
        return this.require('renderers/canvas/CanvasRenderer').CanvasRenderer;
    },
    
    // ============ TEXTURES ============
    
    /** Base texture */
    get Texture() {
        return this.require('rendering/textures/Texture').Texture;
    },
    
    /** Image texture */
    get ImageTexture() {
        return this.require('rendering/textures/ImageTexture').ImageTexture;
    },
    
    /** Canvas texture */
    get CanvasTexture() {
        return this.require('rendering/textures/CanvasTexture').CanvasTexture;
    },
    
    // ============ LOADERS ============
    
    /** Texture loader */
    get TextureLoader() {
        return this.require('loaders/TextureLoader').TextureLoader;
    },
    
    /** GLTF loader */
    get GLTFLoader() {
        return this.require('loaders/GLTFLoader').GLTFLoader;
    },
    
    /** OBJ loader */
    get OBJLoader() {
        return this.require('loaders/OBJLoader').OBJLoader;
    },
    
    // ============ ANIMATION ============
    
    /** Animation mixer */
    get AnimationMixer() {
        return this.require('animation/AnimationMixer').AnimationMixer;
    },
    
    /** Animation clip */
    get AnimationClip() {
        return this.require('animation/AnimationClip').AnimationClip;
    },
    
    // ============ UTILITIES ============
    
    /** Math utilities */
    get Math() {
        return this.require('math/utils/MathHelpers').MathHelpers;
    },
    
    /** Color utilities */
    get ColorUtils() {
        return this.require('math/utils/ColorUtils').ColorUtils;
    },
    
    /** Geometry utilities */
    get GeometryUtils() {
        return this.require('math/utils/GeometryUtils').GeometryUtils;
    },
    
    /** Event dispatcher */
    get EventDispatcher() {
        return this.require('core/utils/EventDispatcher').EventDispatcher;
    },
    
    /** Clock for timing */
    get Clock() {
        return this.require('core/utils/Clock').Clock;
    },
    
    /** Raycaster for picking */
    get Raycaster() {
        return this.require('core/utils/Raycaster').Raycaster;
    },
    
    // ============ CONSTANTS ============
    
    /** Mathematical constants */
    get Constants() {
        return this.require('math/utils/MathConstants').MathConstants;
    },
    
    /** Engine constants */
    get EngineConstants() {
        return {
            // Render modes
            RenderMode: {
                SOLID: 0,
                WIREFRAME: 1,
                POINTS: 2
            },
            
            // Side types
            Side: {
                FRONT: 0,
                BACK: 1,
                DOUBLE: 2
            },
            
            // Blend modes
            BlendMode: {
                NORMAL: 0,
                ADDITIVE: 1,
                SUBTRACTIVE: 2,
                MULTIPLY: 3,
                SCREEN: 4
            },
            
            // Shadow types
            ShadowType: {
                BASIC: 0,
                PCF: 1,
                PCF_SOFT: 2,
                VSM: 3
            },
            
            // Texture formats
            TextureFormat: {
                RGB: 0,
                RGBA: 1,
                LUMINANCE: 2,
                LUMINANCE_ALPHA: 3,
                DEPTH: 4,
                DEPTH_STENCIL: 5
            },
            
            // Texture types
            TextureType: {
                UNSIGNED_BYTE: 0,
                FLOAT: 1,
                HALF_FLOAT: 2
            },
            
            // Wrapping modes
            WrapMode: {
                REPEAT: 0,
                CLAMP_TO_EDGE: 1,
                MIRRORED_REPEAT: 2
            },
            
            // Filter modes
            FilterMode: {
                NEAREST: 0,
                LINEAR: 1,
                NEAREST_MIPMAP_NEAREST: 2,
                LINEAR_MIPMAP_NEAREST: 3,
                NEAREST_MIPMAP_LINEAR: 4,
                LINEAR_MIPMAP_LINEAR: 5
            }
        };
    },
    
    // ============ TOOLS & HELPERS ============
    
    /**
     * Create a 3D scene with default setup
     * @param {Object} options - Scene options
     * @returns {Object} Scene setup
     */
    createScene(options = {}) {
        const scene = new this.Scene();
        const camera = options.camera || new this.PerspectiveCamera(
            75,
            window.innerWidth / window.innerHeight,
            0.1,
            1000
        );
        
        const renderer = options.renderer || new this.WebGLRenderer({
            antialias: true,
            alpha: true
        });
        
        // Setup renderer
        if (options.container) {
            const container = typeof options.container === 'string' 
                ? document.querySelector(options.container)
                : options.container;
            
            if (container) {
                container.appendChild(renderer.domElement);
            }
        }
        
        // Handle window resize
        if (options.autoResize !== false) {
            window.addEventListener('resize', () => {
                camera.aspect = window.innerWidth / window.innerHeight;
                camera.updateProjectionMatrix();
                renderer.setSize(window.innerWidth, window.innerHeight);
            });
        }
        
        // Set renderer size
        if (options.size) {
            renderer.setSize(options.size.width, options.size.height);
        } else {
            renderer.setSize(window.innerWidth, window.innerHeight);
        }
        
        return {
            scene,
            camera,
            renderer,
            animate: (callback) => {
                const animate = () => {
                    requestAnimationFrame(animate);
                    if (callback) callback();
                    renderer.render(scene, camera);
                };
                animate();
            }
        };
    },
    
    /**
     * Create a simple cube
     * @param {Object} options - Cube options
     * @returns {Mesh} Cube mesh
     */
    createCube(options = {}) {
        const size = options.size || 1;
        const geometry = new this.BoxGeometry(size, size, size);
        const material = options.material || new this.BasicMaterial({
            color: options.color || 0x00ff00
        });
        
        const cube = new this.Mesh(geometry, material);
        
        if (options.position) {
            cube.position.copy(options.position);
        }
        
        if (options.rotation) {
            cube.rotation.copy(options.rotation);
        }
        
        if (options.scale) {
            cube.scale.copy(options.scale);
        }
        
        return cube;
    },
    
    /**
     * Create a sphere
     * @param {Object} options - Sphere options
     * @returns {Mesh} Sphere mesh
     */
    createSphere(options = {}) {
        const radius = options.radius || 1;
        const widthSegments = options.segments || 32;
        const heightSegments = options.segments || 16;
        
        const geometry = new this.SphereGeometry(radius, widthSegments, heightSegments);
        const material = options.material || new this.BasicMaterial({
            color: options.color || 0xff0000
        });
        
        const sphere = new this.Mesh(geometry, material);
        
        if (options.position) {
            sphere.position.copy(options.position);
        }
        
        return sphere;
    },
    
    /**
     * Create a plane
     * @param {Object} options - Plane options
     * @returns {Mesh} Plane mesh
     */
    createPlane(options = {}) {
        const width = options.width || 10;
        const height = options.height || 10;
        
        const geometry = new this.PlaneGeometry(width, height);
        const material = options.material || new this.BasicMaterial({
            color: options.color || 0xcccccc,
            side: this.EngineConstants.Side.DOUBLE
        });
        
        const plane = new this.Mesh(geometry, material);
        
        if (options.position) {
            plane.position.copy(options.position);
        }
        
        if (options.rotation) {
            plane.rotation.copy(options.rotation);
        }
        
        return plane;
    },
    
    /**
     * Create a simple scene with lighting
     * @param {Object} options - Scene options
     * @returns {Object} Complete scene
     */
    createDemoScene(options = {}) {
        const scene = new this.Scene();
        
        // Add ambient light
        const ambientLight = new this.AmbientLight(0xffffff, 0.5);
        scene.add(ambientLight);
        
        // Add directional light
        const directionalLight = new this.DirectionalLight(0xffffff, 0.8);
        directionalLight.position.set(5, 10, 7);
        scene.add(directionalLight);
        
        // Add a grid helper
        if (options.showGrid !== false) {
            const grid = this.createGridHelper();
            scene.add(grid);
        }
        
        // Add axis helper
        if (options.showAxes !== false) {
            const axes = this.createAxesHelper();
            scene.add(axes);
        }
        
        return scene;
    },
    
    /**
     * Create a grid helper
     * @param {Object} options - Grid options
     * @returns {Object3D} Grid helper
     */
    createGridHelper(options = {}) {
        const size = options.size || 10;
        const divisions = options.divisions || 10;
        const color = options.color || 0x888888;
        
        // Implementation would create line geometry
        // This is a simplified version
        const geometry = new this.BufferGeometry();
        const material = new this.BasicMaterial({ color });
        
        return new this.LineSegments(geometry, material);
    },
    
    /**
     * Create an axes helper
     * @param {Object} options - Axes options
     * @returns {Object3D} Axes helper
     */
    createAxesHelper(options = {}) {
        const size = options.size || 1;
        
        // Implementation would create three colored lines
        // This is a simplified version
        const geometry = new this.BufferGeometry();
        const material = new this.BasicMaterial({ vertexColors: true });
        
        return new this.LineSegments(geometry, material);
    },
    
    // ============ LOADING ============
    
    /**
     * Load a texture
     * @param {string} url - Texture URL
     * @param {Object} options - Loading options
     * @returns {Promise<Texture>} Loaded texture
     */
    async loadTexture(url, options = {}) {
        const loader = new this.TextureLoader();
        return await loader.load(url, options);
    },
    
    /**
     * Load a 3D model
     * @param {string} url - Model URL
     * @param {Object} options - Loading options
     * @returns {Promise<Object3D>} Loaded model
     */
    async loadModel(url, options = {}) {
        const extension = url.split('.').pop().toLowerCase();
        
        switch (extension) {
            case 'gltf':
            case 'glb':
                const gltfLoader = new this.GLTFLoader();
                return await gltfLoader.load(url, options);
                
            case 'obj':
                const objLoader = new this.OBJLoader();
                return await objLoader.load(url, options);
                
            default:
                throw new Error(`Unsupported model format: ${extension}`);
        }
    },
    
    // ============ UTILITY FUNCTIONS ============
    
    /**
     * Convert degrees to radians
     * @param {number} degrees - Angle in degrees
     * @returns {number} Angle in radians
     */
    degToRad(degrees) {
        return degrees * this.Constants.DEG_TO_RAD;
    },
    
    /**
     * Convert radians to degrees
     * @param {number} radians - Angle in radians
     * @returns {number} Angle in degrees
     */
    radToDeg(radians) {
        return radians * this.Constants.RAD_TO_DEG;
    },
    
    /**
     * Generate random color
     * @returns {Color} Random color
     */
    randomColor() {
        return new this.Color(
            Math.random(),
            Math.random(),
            Math.random()
        );
    },
    
    /**
     * Create gradient texture
     * @param {Array} colors - Array of colors
     * @param {number} width - Texture width
     * @param {number} height - Texture height
     * @returns {Texture} Gradient texture
     */
    createGradientTexture(colors, width = 256, height = 1) {
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        
        const ctx = canvas.getContext('2d');
        const gradient = ctx.createLinearGradient(0, 0, width, 0);
        
        colors.forEach((color, index) => {
            gradient.addColorStop(index / (colors.length - 1), color);
        });
        
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, width, height);
        
        return new this.CanvasTexture(canvas);
    },
    
    // ============ MODULE MANAGEMENT ============
    
    /**
     * Load a module by name
     * @param {string} moduleName - Module name
     * @returns {Promise<any>} Module exports
     */
    async require(moduleName) {
        return await ModuleRegistry.load(moduleName);
    },
    
    /**
     * Check if module is loaded
     * @param {string} moduleName - Module name
     * @returns {boolean} True if loaded
     */
    hasModule(moduleName) {
        return ModuleRegistry.isLoaded(moduleName);
    },
    
    /**
     * Get module information
     * @param {string} moduleName - Module name
     * @returns {Object} Module info
     */
    getModuleInfo(moduleName) {
        return ModuleRegistry.getModuleInfo(moduleName);
    },
    
    /**
     * Get engine statistics
     * @returns {Object} Engine stats
     */
    getStats() {
        return ModuleRegistry.getStats();
    },
    
    // ============ EXTENSIONS ============
    
    /**
     * Register a custom module
     * @param {string} name - Module name
     * @param {Object} config - Module configuration
     * @returns {Object} Registered module
     */
    registerModule(name, config) {
        return ModuleRegistry.register(name, config);
    },
    
    /**
     * Register a plugin
     * @param {string} name - Plugin name
     * @param {Function} plugin - Plugin function
     */
    use(name, plugin) {
        if (typeof plugin === 'function') {
            plugin(this);
            console.log(`🔌 Plugin loaded: ${name}`);
        } else {
            console.warn(`Plugin ${name} must be a function`);
        }
    },
    
    // ============ APPLICATION CLASS ============
    
    /**
     * DSRT Application class
     */
    Application: class Application {
        constructor(config = {}) {
            this.config = config;
            this.scene = null;
            this.camera = null;
            this.renderer = null;
            this.clock = new DSRT.Clock();
            this.isRunning = false;
            this.components = new Map();
            this.eventDispatcher = new DSRT.EventDispatcher();
            
            this._init();
        }
        
        async _init() {
            // Setup container
            const container = typeof this.config.container === 'string'
                ? document.querySelector(this.config.container)
                : this.config.container;
            
            if (!container) {
                throw new Error('Container element not found');
            }
            
            // Create renderer based on config
            switch (this.config.renderer) {
                case 'webgpu':
                    this.renderer = new DSRT.WebGPURenderer(this.config);
                    break;
                case 'canvas':
                    this.renderer = new DSRT.CanvasRenderer(this.config);
                    break;
                case 'webgl':
                default:
                    this.renderer = new DSRT.WebGLRenderer(this.config);
                    break;
            }
            
            container.appendChild(this.renderer.domElement);
            
            // Create default scene and camera
            this.scene = new DSRT.Scene();
            this.camera = new DSRT.PerspectiveCamera(
                75,
                container.clientWidth / container.clientHeight,
                0.1,
                1000
            );
            
            // Setup event listeners
            this._setupEvents();
            
            // Start animation loop
            this.start();
        }
        
        _setupEvents() {
            // Window resize
            window.addEventListener('resize', () => this.onResize());
            
            // Mouse events
            this.renderer.domElement.addEventListener('click', (e) => 
                this.onClick(e));
            this.renderer.domElement.addEventListener('mousemove', (e) => 
                this.onMouseMove(e));
            
            // Keyboard events
            document.addEventListener('keydown', (e) => this.onKeyDown(e));
            document.addEventListener('keyup', (e) => this.onKeyUp(e));
        }
        
        onResize() {
            const container = this.renderer.domElement.parentElement;
            if (!container) return;
            
            const width = container.clientWidth;
            const height = container.clientHeight;
            
            this.camera.aspect = width / height;
            this.camera.updateProjectionMatrix();
            this.renderer.setSize(width, height);
        }
        
        onClick(event) {
            // Implement raycasting for object picking
            const rect = this.renderer.domElement.getBoundingClientRect();
            const x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
            const y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
            
            this.eventDispatcher.dispatchEvent({
                type: 'click',
                x,
                y,
                originalEvent: event
            });
        }
        
        onMouseMove(event) {
            const rect = this.renderer.domElement.getBoundingClientRect();
            const x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
            const y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
            
            this.eventDispatcher.dispatchEvent({
                type: 'mousemove',
                x,
                y,
                originalEvent: event
            });
        }
        
        onKeyDown(event) {
            this.eventDispatcher.dispatchEvent({
                type: 'keydown',
                key: event.key,
                code: event.code,
                originalEvent: event
            });
        }
        
        onKeyUp(event) {
            this.eventDispatcher.dispatchEvent({
                type: 'keyup',
                key: event.key,
                code: event.code,
                originalEvent: event
            });
        }
        
        /**
         * Start the application
         */
        start() {
            if (this.isRunning) return;
            
            this.isRunning = true;
            this.clock.start();
            
            const animate = () => {
                if (!this.isRunning) return;
                
                requestAnimationFrame(animate);
                
                const delta = this.clock.getDelta();
                const elapsed = this.clock.getElapsedTime();
                
                // Update all components
                for (const component of this.components.values()) {
                    if (typeof component.update === 'function') {
                        component.update(delta, elapsed);
                    }
                }
                
                // Render the scene
                this.renderer.render(this.scene, this.camera);
                
                // Dispatch frame event
                this.eventDispatcher.dispatchEvent({
                    type: 'frame',
                    delta,
                    elapsed
                });
            };
            
            animate();
        }
        
        /**
         * Stop the application
         */
        stop() {
            this.isRunning = false;
            this.clock.stop();
        }
        
        /**
         * Add an object to the scene
         * @param {Object3D} object - Object to add
         */
        add(object) {
            this.scene.add(object);
        }
        
        /**
         * Remove an object from the scene
         * @param {Object3D} object - Object to remove
         */
        remove(object) {
            this.scene.remove(object);
        }
        
        /**
         * Add a component to the application
         * @param {string} name - Component name
         * @param {Object} component - Component object
         */
        addComponent(name, component) {
            this.components.set(name, component);
            
            if (typeof component.init === 'function') {
                component.init(this);
            }
        }
        
        /**
         * Remove a component
         * @param {string} name - Component name
         */
        removeComponent(name) {
            const component = this.components.get(name);
            if (component && typeof component.destroy === 'function') {
                component.destroy();
            }
            this.components.delete(name);
        }
        
        /**
         * Get a component by name
         * @param {string} name - Component name
         * @returns {Object} Component
         */
        getComponent(name) {
            return this.components.get(name);
        }
        
        /**
         * Add event listener
         * @param {string} type - Event type
         * @param {Function} listener - Event listener
         */
        on(type, listener) {
            this.eventDispatcher.addEventListener(type, listener);
        }
        
        /**
         * Remove event listener
         * @param {string} type - Event type
         * @param {Function} listener - Event listener
         */
        off(type, listener) {
            this.eventDispatcher.removeEventListener(type, listener);
        }
        
        /**
         * Set background color or texture
         * @param {Color|Texture|string} background - Background
         */
        setBackground(background) {
            if (typeof background === 'string') {
                this.scene.background = new DSRT.Color(background);
            } else {
                this.scene.background = background;
            }
        }
        
        /**
         * Set fog
         * @param {Object} options - Fog options
         */
        setFog(options = {}) {
            const color = options.color || 0xcccccc;
            const near = options.near || 1;
            const far = options.far || 100;
            
            if (options.type === 'exponential') {
                this.scene.fog = new DSRT.FogExp2(color, options.density || 0.01);
            } else {
                this.scene.fog = new DSRT.Fog(color, near, far);
            }
        }
        
        /**
         * Take screenshot
         * @param {Object} options - Screenshot options
         * @returns {string} Data URL
         */
        screenshot(options = {}) {
            const {
                type = 'image/png',
                quality = 0.8,
                width = this.renderer.domElement.width,
                height = this.renderer.domElement.height
            } = options;
            
            // Create temp canvas for screenshot
            const canvas = document.createElement('canvas');
            canvas.width = width;
            canvas.height = height;
            
            const context = canvas.getContext('2d');
            context.drawImage(this.renderer.domElement, 0, 0, width, height);
            
            return canvas.toDataURL(type, quality);
        }
        
        /**
         * Destroy the application
         */
        destroy() {
            this.stop();
            
            // Remove all components
            for (const [name, component] of this.components) {
                if (typeof component.destroy === 'function') {
                    component.destroy();
                }
            }
            this.components.clear();
            
            // Remove event listeners
            this.eventDispatcher.clear();
            
            // Remove renderer from DOM
            if (this.renderer && this.renderer.domElement.parentElement) {
                this.renderer.domElement.parentElement.removeChild(
                    this.renderer.domElement
                );
            }
            
            // Clear scene
            while (this.scene.children.length > 0) {
                this.scene.remove(this.scene.children[0]);
            }
            
            console.log('Application destroyed');
        }
    },
    
    // ============ EXAMPLES ============
    
    /**
     * Quick start example
     * @param {HTMLElement|string} container - Container element
     */
    async quickStart(container = '#app') {
        console.log('🚀 DSRT Quick Start');
        
        // Initialize engine
        const app = await this.init({
            container,
            renderer: 'webgl'
        });
        
        // Create a cube
        const cube = this.createCube({
            color: 0x00ff00,
            position: new this.Vec3(0, 0, 0)
        });
        app.add(cube);
        
        // Add some lighting
        const ambientLight = new this.AmbientLight(0xffffff, 0.5);
        const directionalLight = new this.DirectionalLight(0xffffff, 0.8);
        directionalLight.position.set(5, 10, 7);
        
        app.add(ambientLight);
        app.add(directionalLight);
        
        // Position camera
        app.camera.position.z = 5;
        
        // Animation
        app.on('frame', ({ delta }) => {
            cube.rotation.x += delta;
            cube.rotation.y += delta * 0.5;
        });
        
        console.log('✅ Quick start complete!');
        return app;
    },
    
    /**
     * 3D Model viewer example
     * @param {HTMLElement|string} container - Container element
     * @param {string} modelUrl - Model URL
     */
    async modelViewer(container = '#app', modelUrl) {
        console.log('🎨 DSRT Model Viewer');
        
        const app = await this.init({ container });
        
        // Load model
        try {
            const model = await this.loadModel(modelUrl);
            app.add(model);
            console.log(`✅ Model loaded: ${modelUrl}`);
        } catch (error) {
            console.error(`❌ Failed to load model: ${error.message}`);
            
            // Fallback to cube
            const cube = this.createCube({ color: 0xff0000 });
            app.add(cube);
        }
        
        // Setup lighting
        const ambientLight = new this.AmbientLight(0x404040);
        const directionalLight = new this.DirectionalLight(0xffffff, 0.8);
        directionalLight.position.set(1, 1, 1);
        
        app.add(ambientLight);
        app.add(directionalLight);
        
        // Camera controls
        app.camera.position.z = 5;
        
        // Auto-rotation
        app.on('frame', ({ delta }) => {
            app.scene.rotation.y += delta * 0.2;
        });
        
        return app;
    },
    
    /**
     * Particle system example
     * @param {HTMLElement|string} container - Container element
     */
    async particleDemo(container = '#app') {
        console.log('✨ DSRT Particle System');
        
        const app = await this.init({ container });
        
        // Create particle system
        const particleCount = 1000;
        const positions = new Float32Array(particleCount * 3);
        
        for (let i = 0; i < particleCount; i++) {
            const i3 = i * 3;
            positions[i3] = (Math.random() - 0.5) * 10;
            positions[i3 + 1] = (Math.random() - 0.5) * 10;
            positions[i3 + 2] = (Math.random() - 0.5) * 10;
        }
        
        const geometry = new this.BufferGeometry();
        geometry.setAttribute('position', new this.BufferAttribute(positions, 3));
        
        const material = new this.PointsMaterial({
            color: 0xffffff,
            size: 0.1,
            transparent: true,
            opacity: 0.8
        });
        
        const particles = new this.Points(geometry, material);
        app.add(particles);
        
        // Animation
        app.on('frame', ({ elapsed }) => {
            const positions = particles.geometry.attributes.position.array;
            
            for (let i = 0; i < particleCount; i++) {
                const i3 = i * 3;
                positions[i3 + 1] += Math.sin(elapsed + i) * 0.01;
            }
            
            particles.geometry.attributes.position.needsUpdate = true;
        });
        
        return app;
    }
};

// ==================== GLOBAL EXPORT ====================

// Export for ES6 modules
export default DSRT;

// Export for CommonJS
if (typeof module !== 'undefined' && module.exports) {
    module.exports = DSRT;
}

// Export for browser global
if (typeof window !== 'undefined') {
    window.DSRT = DSRT;
}
