/**
 * DSRT Engine - Branded Engine Core
 * @module DSRT/internal/core/BrandedEngineCore
 * @version 1.0.0
 * @build 20240101
 * @revision 001
 * 
 * @copyright Copyright © 2024 DSRT Engine Team
 * @license MIT License
 * @author DSRT Engine Team <team@dsrt-engine.dev>
 * 
 * @see {@link https://docs.dsrt-engine.dev|Documentation}
 * @see {@link https://api.dsrt-engine.dev|API Reference}
 * @see {@link https://examples.dsrt-engine.dev|Examples}
 * 
 * @description
 * Core engine implementation with full DSRT branding.
 * Extends BrandedBase for consistent branding across all engine classes.
 * 
 * @example
 * // Create engine core
 * const engine = new BrandedEngineCore({
 *   name: 'MyGame',
 *   debug: true
 * });
 * 
 * // Initialize
 * await engine.initialize();
 * 
 * // Start engine
 * engine.start();
 * 
 * @tutorial engine-core
 */

// Brand marker - DO NOT REMOVE
// @dsrt-engine:module-id=core.engine-core
// @dsrt-engine:module-version=1.0.0
// @dsrt-engine:build-date=20240101

import { BrandedBase } from '../../core/BrandedBase.js';
import { BRAND, BUILD, ENV } from '../../brand/constants.js';
import { EventBus } from './EventBus.js';
import { Container } from './Container.js';
import { ModuleLoader } from './ModuleLoader.js';
import { Config } from './Config.js';

/**
 * Branded Engine Core
 * @class BrandedEngineCore
 * @extends BrandedBase
 */
export class BrandedEngineCore extends BrandedBase {
    /**
     * Create DSRT Engine Core
     * @constructor
     * @param {Object} config - Engine configuration
     */
    constructor(config = {}) {
        super('BrandedEngineCore', {
            autoInitialize: false,
            debug: config.debug || BUILD.DEVELOPMENT
        });
        
        // Core systems
        this.config = new Config(config);
        this.container = new Container();
        this.eventBus = new EventBus();
        this.moduleLoader = new ModuleLoader(this);
        
        // Brand registry
        this.brandRegistry = new Map();
        this.moduleRegistry = new Map();
        this.pluginRegistry = new Map();
        
        // Engine state
        this._isRunning = false;
        this._isPaused = false;
        this._startTime = 0;
        this._frameCount = 0;
        
        // Performance tracking
        this._fps = 0;
        this._deltaTime = 0;
        this._lastFrameTime = 0;
        
        // Initialize brand
        this._initBrand();
    }
    
    /**
     * Initialize brand
     * @private
     */
    _initBrand() {
        // Register brand in container
        this.container.register('brand', BRAND);
        this.container.register('build', BUILD);
        this.container.register('env', ENV);
        
        // Add brand to registry
        this.brandRegistry.set('core', {
            name: BRAND.NAME,
            version: BRAND.VERSION,
            engine: this
        });
        
        // Display brand logo
        if (this.config.get('engine.showBrand', true)) {
            this._showBrandLogo();
        }
    }
    
    /**
     * Show brand logo
     * @private
     */
    _showBrandLogo() {
        const logo = `
╔══════════════════════════════════════════════════════════════════╗
║                                                                  ║
║    ██████╗ ███████╗██████╗ ████████╗    ███████╗███╗   ██╗       ║
║    ██╔══██╗██╔════╝██╔══██╗╚══██╔══╝    ██╔════╝████╗  ██║       ║
║    ██║  ██║███████╗██████╔╝   ██║       █████╗  ██╔██╗ ██║       ║
║    ██║  ██║╚════██║██╔══██╗   ██║       ██╔══╝  ██║╚██╗██║       ║
║    ██████╔╝███████║██║  ██║   ██║       ███████╗██║ ╚████║       ║
║    ╚═════╝ ╚══════╝╚═╝  ╚═╝   ╚═╝       ╚══════╝╚═╝  ╚═══╝       ║
║                                                                  ║
║                     P O W E R F U L · M O D U L A R · S I M P L E║
║                              v${BRAND.VERSION} - Build ${BUILD.BUILD}                 ║
╚══════════════════════════════════════════════════════════════════╝
        `.trim();
        
        console.log(`%c${logo}`, 
            'color: #4F46E5; font-family: monospace; font-weight: bold;'
        );
        
        console.log(`%c🚀 ${BRAND.NAME} v${BRAND.VERSION} initialized`, 
            'color: #10B981; font-weight: bold;'
        );
        
        console.log(`%c📦 Build: ${BUILD.BUILD} | Mode: ${BUILD.MODE} | Platform: ${ENV.PLATFORM}`, 
            'color: #6B7280;'
        );
    }
    
    /**
     * Called during initialization
     * @override
     * @protected
     */
    onInitialize() {
        // Register core services
        this._registerCoreServices();
        
        // Setup event system
        this._setupEventSystem();
        
        // Load core modules
        this.moduleLoader.loadCoreModules().catch(error => {
            this._error('Failed to load core modules:', error);
        });
        
        // Setup performance tracking
        this._setupPerformanceTracking();
    }
    
    /**
     * Register core services
     * @private
     */
    _registerCoreServices() {
        this.container.register('config', this.config);
        this.container.register('eventBus', this.eventBus);
        this.container.register('moduleLoader', this.moduleLoader);
        this.container.register('engine', this);
        
        this._log('Core services registered');
    }
    
    /**
     * Setup event system
     * @private
     */
    _setupEventSystem() {
        this.eventBus.on('engine:start', () => {
            this._log('Engine started');
        });
        
        this.eventBus.on('engine:stop', () => {
            this._log('Engine stopped');
        });
        
        this.eventBus.on('engine:error', (error) => {
            this._error('Engine error:', error);
        });
        
        // Add branded events
        this.eventBus.on('brand:registered', (data) => {
            this._log(`Brand registered: ${data.name}`);
        });
        
        this._log('Event system setup complete');
    }
    
    /**
     * Setup performance tracking
     * @private
     */
    _setupPerformanceTracking() {
        if (!this.config.get('engine.showStats', true)) return;
        
        const stats = {
            fps: 0,
            frameTime: 0,
            memory: 0,
            drawCalls: 0
        };
        
        // Update stats every second
        setInterval(() => {
            this.eventBus.emit('engine:stats', stats);
        }, 1000);
    }
    
    /**
     * Start engine
     * @method start
     * @returns {BrandedEngineCore}
     */
    start() {
        this._validate();
        
        if (this._isRunning) {
            this._warn('Engine already running');
            return this;
        }
        
        this._isRunning = true;
        this._startTime = Date.now();
        
        // Emit start event
        this.eventBus.emit('engine:start', {
            time: this._startTime,
            brand: BRAND
        });
        
        // Start game loop
        this._startGameLoop();
        
        return this;
    }
    
    /**
     * Start game loop
     * @private
     */
    _startGameLoop() {
        const gameLoop = (timestamp) => {
            if (!this._isRunning) return;
            
            // Calculate delta time
            this._deltaTime = (timestamp - this._lastFrameTime) / 1000;
            this._lastFrameTime = timestamp;
            
            // Cap delta time
            if (this._deltaTime > 0.1) {
                this._deltaTime = 0.1;
            }
            
            // Update engine
            if (!this._isPaused) {
                this.update(this._deltaTime);
            }
            
            // Render frame
            this.render();
            
            // Request next frame
            requestAnimationFrame(gameLoop);
        };
        
        // Start loop
        requestAnimationFrame((timestamp) => {
            this._lastFrameTime = timestamp;
            gameLoop(timestamp);
        });
    }
    
    /**
     * Update engine
     * @method update
     * @param {number} deltaTime - Time since last update
     */
    update(deltaTime) {
        // Update all modules
        for (const [name, module] of this.moduleRegistry) {
            if (module.update) {
                module.update(deltaTime);
            }
        }
        
        // Emit update event
        this.eventBus.emit('engine:update', {
            deltaTime,
            frameCount: this._frameCount,
            time: Date.now()
        });
        
        this._frameCount++;
    }
    
    /**
     * Render frame
     * @method render
     */
    render() {
        // Emit render event
        this.eventBus.emit('engine:render', {
            frameCount: this._frameCount,
            time: Date.now()
        });
    }
    
    /**
     * Register module with branding
     * @method registerModule
     * @param {string} name - Module name
     * @param {Object} module - Module instance
     * @param {Object} [branding] - Module branding
     * @returns {BrandedEngineCore}
     */
    registerModule(name, module, branding = {}) {
        // Add brand info to module
        module._brand = 'DSRT';
        module._moduleName = name;
        module._registeredAt = Date.now();
        
        // Add to registries
        this.moduleRegistry.set(name, module);
        this.container.register(`module.${name}`, module);
        
        // Register brand
        this.brandRegistry.set(`module.${name}`, {
            name: branding.name || name,
            version: branding.version || BRAND.VERSION,
            author: branding.author || BRAND.AUTHOR.NAME,
            description: branding.description || `DSRT Engine Module: ${name}`
        });
        
        // Emit event
        this.eventBus.emit('module:registered', {
            name,
            module,
            branding,
            timestamp: Date.now()
        });
        
        this._log(`Module registered: ${name}`);
        
        return this;
    }
    
    /**
     * Get module by name
     * @method getModule
     * @param {string} name - Module name
     * @returns {Object|null}
     */
    getModule(name) {
        return this.moduleRegistry.get(name) || null;
    }
    
    /**
     * Get all modules
     * @method getModules
     * @returns {Map<string, Object>}
     */
    getModules() {
        return new Map(this.moduleRegistry);
    }
    
    /**
     * Get brand info
     * @method getBrandInfo
     * @returns {Object}
     */
    getBrandInfo() {
        return {
            engine: this.brandRegistry.get('core'),
            modules: Array.from(this.brandRegistry.entries())
                .filter(([key]) => key.startsWith('module.'))
                .map(([key, value]) => ({
                    name: key.replace('module.', ''),
                    ...value
                })),
            plugins: Array.from(this.pluginRegistry.values()).map(plugin => ({
                name: plugin.name,
                version: plugin.version,
                author: plugin.author
            }))
        };
    }
    
    /**
     * Get engine stats
     * @method getStats
     * @returns {Object}
     */
    getStats() {
        const now = Date.now();
        const uptime = (now - this._startTime) / 1000;
        
        return {
            brand: BRAND.NAME,
            version: BRAND.VERSION,
            build: BUILD.BUILD,
            mode: BUILD.MODE,
            platform: ENV.PLATFORM,
            running: this._isRunning,
            paused: this._isPaused,
            initialized: this._initialized,
            uptime: uptime,
            frameCount: this._frameCount,
            fps: this._fps,
            deltaTime: this._deltaTime,
            modules: this.moduleRegistry.size,
            plugins: this.pluginRegistry.size,
            memory: performance.memory ? {
                used: performance.memory.usedJSHeapSize,
                total: performance.memory.totalJSHeapSize
            } : null
        };
    }
    
    /**
     * Export branded info for debugging
     * @method exportDebugInfo
     * @returns {Object}
     */
    exportDebugInfo() {
        return {
            engine: this.brandInfo,
            config: this.config.getAll(),
            modules: Array.from(this.moduleRegistry.entries()).map(([name, module]) => ({
                name,
                type: module.constructor.name,
                branded: module._brand === 'DSRT'
            })),
            performance: this.getStats(),
            environment: ENV,
            build: BUILD
        };
    }
    
    /**
     * Destroy engine
     * @override
     */
    destroy() {
        // Stop engine first
        this.stop();
        
        // Destroy all modules
        for (const [name, module] of this.moduleRegistry) {
            if (module.destroy) {
                try {
                    module.destroy();
                } catch (error) {
                    this._error(`Error destroying module ${name}:`, error);
                }
            }
        }
        
        // Clear registries
        this.moduleRegistry.clear();
        this.brandRegistry.clear();
        this.pluginRegistry.clear();
        
        // Call parent destroy
        super.destroy();
    }
}
