/**
 * DSRT Engine - Public Branded Engine API
 * @module DSRT/Engine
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
 * Public API for DSRT Engine with full branding.
 * This is the main class that users interact with.
 * 
 * @example
 * // Create DSRT Engine instance
 * import { Engine } from 'dsrt-engine';
 * 
 * const engine = new Engine({
 *   name: 'MyGame',
 *   canvas: '#game-canvas',
 *   width: 800,
 *   height: 600,
 *   debug: true
 * });
 * 
 * // Initialize
 * await engine.initialize();
 * 
 * // Start engine
 * engine.start();
 * 
 * // Access brand info
 * console.log(Engine.BRAND); // 'DSRT Engine'
 * console.log(Engine.VERSION); // '1.0.0'
 * 
 * @tutorial getting-started
 */

// Brand marker - DO NOT REMOVE
// @dsrt-engine:module-id=engine.public
// @dsrt-engine:module-version=1.0.0
// @dsrt-engine:build-date=20240101

import { BrandedBase } from '../core/BrandedBase.js';
import { BRAND, BUILD, ENV } from '../brand/constants.js';
import { BrandedEngineCore } from '../internal/core/BrandedEngineCore.js';

/**
 * DSRT Engine Public API
 * @class Engine
 * @extends BrandedBase
 */
export class Engine extends BrandedBase {
    /**
     * DSRT Engine Brand
     * @static
     * @type {string}
     */
    static BRAND = BRAND.NAME;
    
    /**
     * DSRT Engine Version
     * @static
     * @type {string}
     */
    static VERSION = BRAND.VERSION;
    
    /**
     * DSRT Engine Build
     * @static
     * @type {string}
     */
    static BUILD = BUILD.BUILD;
    
    /**
     * Create DSRT Engine instance
     * @constructor
     * @param {Object} config - Engine configuration
     */
    constructor(config = {}) {
        super('Engine', {
            autoInitialize: false,
            debug: config.debug || BUILD.DEVELOPMENT
        });
        
        // Create internal engine core
        this._core = new BrandedEngineCore(config);
        
        // Public API
        this.scenes = this._core.container.get('sceneManager');
        this.assets = this._core.container.get('assetManager');
        this.input = this._core.container.get('inputManager');
        
        // Expose core systems
        this.events = this._core.eventBus;
        this.config = this._core.config;
        this.modules = this._core.container;
        
        // State
        this.isRunning = false;
        this.isPaused = false;
        
        // Initialize public API
        this._initPublicAPI();
    }
    
    /**
     * Initialize public API
     * @private
     */
    _initPublicAPI() {
        // Bind public methods
        this.start = this.start.bind(this);
        this.stop = this.stop.bind(this);
        this.pause = this.pause.bind(this);
        this.resume = this.resume.bind(this);
        this.update = this.update.bind(this);
        this.render = this.render.bind(this);
        
        // Setup public properties
        Object.defineProperty(this, 'version', {
            get: () => BRAND.VERSION,
            enumerable: true,
            configurable: false
        });
        
        Object.defineProperty(this, 'brand', {
            get: () => BRAND.NAME,
            enumerable: true,
            configurable: false
        });
        
        Object.defineProperty(this, 'fps', {
            get: () => this._core.getStats().fps,
            enumerable: true,
            configurable: false
        });
        
        Object.defineProperty(this, 'stats', {
            get: () => this.getStats(),
            enumerable: true,
            configurable: false
        });
    }
    
    /**
     * Called during initialization
     * @override
     * @protected
     */
    async onInitialize() {
        // Initialize core
        await this._core.initialize();
        
        // Setup event forwarding
        this._setupEventForwarding();
        
        // Log initialization
        this._log(`DSRT Engine v${BRAND.VERSION} ready`);
        
        // Emit ready event
        this.events.emit('engine:ready', {
            engine: this,
            brand: BRAND,
            timestamp: Date.now()
        });
    }
    
    /**
     * Setup event forwarding
     * @private
     */
    _setupEventForwarding() {
        // Forward core events to public events
        const eventsToForward = [
            'engine:start',
            'engine:stop',
            'engine:pause',
            'engine:resume',
            'engine:update',
            'engine:render',
            'engine:error',
            'module:registered',
            'scene:created',
            'asset:loaded'
        ];
        
        eventsToForward.forEach(eventName => {
            this._core.eventBus.on(eventName, (...args) => {
                this.events.emit(eventName, ...args);
            });
        });
    }
    
    /**
     * Start engine
     * @method start
     * @returns {Engine}
     */
    start() {
        this._validate();
        
        if (this.isRunning) {
            this._warn('Engine already running');
            return this;
        }
        
        this._core.start();
        this.isRunning = true;
        this.isPaused = false;
        
        return this;
    }
    
    /**
     * Stop engine
     * @method stop
     * @returns {Engine}
     */
    stop() {
        if (!this.isRunning) return this;
        
        this._core.stop();
        this.isRunning = false;
        this.isPaused = false;
        
        return this;
    }
    
    /**
     * Pause engine
     * @method pause
     * @returns {Engine}
     */
    pause() {
        if (!this.isRunning || this.isPaused) return this;
        
        this._core.pause();
        this.isPaused = true;
        
        return this;
    }
    
    /**
     * Resume engine
     * @method resume
     * @returns {Engine}
     */
    resume() {
        if (!this.isRunning || !this.isPaused) return this;
        
        this._core.resume();
        this.isPaused = false;
        
        return this;
    }
    
    /**
     * Update engine
     * @method update
     * @param {number} deltaTime - Time since last update
     */
    update(deltaTime) {
        this._core.update(deltaTime);
    }
    
    /**
     * Render frame
     * @method render
     */
    render() {
        this._core.render();
    }
    
    /**
     * Load module
     * @method loadModule
     * @param {string} name - Module name
     * @param {Object} module - Module instance
     * @param {Object} [options] - Module options
     * @returns {Engine}
     */
    loadModule(name, module, options = {}) {
        this._core.registerModule(name, module, options);
        return this;
    }
    
    /**
     * Get module
     * @method getModule
     * @param {string} name - Module name
     * @returns {Object|null}
     */
    getModule(name) {
        return this._core.getModule(name);
    }
    
    /**
     * Get engine information
     * @method getInfo
     * @returns {Object}
     */
    getInfo() {
        return {
            brand: BRAND.NAME,
            version: BRAND.VERSION,
            build: BUILD.BUILD,
            mode: BUILD.MODE,
            initialized: this._initialized,
            running: this.isRunning,
            paused: this.isPaused,
            modules: Array.from(this._core.moduleRegistry.keys()),
            url: BRAND.URLS.WEBSITE,
            copyright: BRAND.COPYRIGHT
        };
    }
    
    /**
     * Get engine stats
     * @method getStats
     * @returns {Object}
     */
    getStats() {
        return this._core.getStats();
    }
    
    /**
     * Get brand information
     * @method getBrandInfo
     * @returns {Object}
     */
    getBrandInfo() {
        return this._core.getBrandInfo();
    }
    
    /**
     * Show brand logo
     * @method showLogo
     * @returns {Engine}
     */
    showLogo() {
        this._core._showBrandLogo();
        return this;
    }
    
    /**
     * Export debug information
     * @method exportDebug
     * @returns {Object}
     */
    exportDebug() {
        return this._core.exportDebugInfo();
    }
    
    /**
     * Static method to create engine instance
     * @static
     * @param {Object} config - Engine configuration
     * @returns {Engine}
     */
    static create(config = {}) {
        return new Engine(config);
    }
    
    /**
     * Check if value is DSRT Engine instance
     * @static
     * @param {*} value - Value to check
     * @returns {boolean}
     */
    static isEngine(value) {
        return value && value._brand === 'DSRT' && value._className === 'Engine';
    }
    
    /**
     * Get global DSRT object
     * @static
     * @returns {Object}
     */
    static get global() {
        if (typeof window !== 'undefined' && window.DSRT) {
            return window.DSRT;
        }
        if (typeof global !== 'undefined' && global.DSRT) {
            return global.DSRT;
        }
        return null;
    }
}
