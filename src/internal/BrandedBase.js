/**
 * DSRT Engine - Branded Base Class
 * @module DSRT/core/BrandedBase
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
 * Base class with DSRT branding for all engine classes.
 * Provides consistent branding, versioning, and error handling.
 * 
 * @example
 * // Extend BrandedBase
 * class MyComponent extends BrandedBase {
 *   constructor() {
 *     super('MyComponent');
 *   }
 * }
 * 
 * const instance = new MyComponent();
 * console.log(instance.brand); // 'DSRT'
 * console.log(instance.version); // '1.0.0'
 * 
 * @tutorial creating-custom-classes
 */

// Brand marker - DO NOT REMOVE
// @dsrt-engine:module-id=core.branded-base
// @dsrt-engine:module-version=1.0.0
// @dsrt-engine:build-date=20240101

import { BRAND, BUILD } from '../brand/constants.js';

/**
 * Base class for all DSRT Engine classes
 * @class BrandedBase
 * @abstract
 */
export class BrandedBase {
    /**
     * Create a new branded instance
     * @constructor
     * @param {string} className - Name of the class
     * @param {Object} [options] - Class options
     */
    constructor(className, options = {}) {
        // Brand identification
        this._brand = 'DSRT';
        this._version = BRAND.VERSION;
        this._build = BUILD.BUILD;
        this._className = className;
        
        // Instance ID
        this._id = this._generateId();
        this._createdAt = Date.now();
        
        // Options
        this._options = Object.assign({}, this._defaultOptions(), options);
        
        // State
        this._initialized = false;
        this._destroyed = false;
        
        // Log creation in development
        if (BUILD.DEVELOPMENT) {
            console.log(`%cDSRT%c ${this._className} created (id: ${this._id})`, 
                'background: #4F46E5; color: white; padding: 2px 6px; border-radius: 3px; font-weight: bold;',
                'color: inherit;'
            );
        }
        
        // Auto-initialize if specified
        if (this._options.autoInitialize !== false) {
            this.initialize();
        }
    }
    
    /**
     * Default options
     * @private
     * @returns {Object}
     */
    _defaultOptions() {
        return {
            autoInitialize: true,
            debug: BUILD.DEVELOPMENT,
            logLevel: 'info'
        };
    }
    
    /**
     * Generate unique ID
     * @private
     * @returns {string}
     */
    _generateId() {
        return `${this._className.toLowerCase()}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    }
    
    /**
     * Initialize the instance
     * @method initialize
     * @returns {BrandedBase}
     */
    initialize() {
        if (this._initialized) {
            this._warn('Already initialized');
            return this;
        }
        
        try {
            this._initialized = true;
            this.onInitialize();
            
            if (BUILD.DEVELOPMENT) {
                console.log(`%cDSRT%c ${this._className} initialized (id: ${this._id})`, 
                    'background: #10B981; color: white; padding: 2px 6px; border-radius: 3px; font-weight: bold;',
                    'color: inherit;'
                );
            }
        } catch (error) {
            this._error('Failed to initialize', error);
            throw error;
        }
        
        return this;
    }
    
    /**
     * Called during initialization
     * @protected
     */
    onInitialize() {
        // Override in subclasses
    }
    
    /**
     * Destroy the instance
     * @method destroy
     */
    destroy() {
        if (this._destroyed) {
            this._warn('Already destroyed');
            return;
        }
        
        try {
            this.onDestroy();
            this._destroyed = true;
            
            if (BUILD.DEVELOPMENT) {
                console.log(`%cDSRT%c ${this._className} destroyed (id: ${this._id})`, 
                    'background: #EF4444; color: white; padding: 2px 6px; border-radius: 3px; font-weight: bold;',
                    'color: inherit;'
                );
            }
        } catch (error) {
            this._error('Failed to destroy', error);
        }
    }
    
    /**
     * Called during destruction
     * @protected
     */
    onDestroy() {
        // Override in subclasses
    }
    
    /**
     * Log branded message
     * @protected
     * @param {...*} args - Arguments to log
     */
    _log(...args) {
        if (this._options.debug) {
            console.log(`%cDSRT%c ${this._className} (${this._id}):`, 
                'background: #4F46E5; color: white; padding: 2px 6px; border-radius: 3px; font-weight: bold;',
                'color: inherit;',
                ...args
            );
        }
    }
    
    /**
     * Log branded warning
     * @protected
     * @param {...*} args - Arguments to log
     */
    _warn(...args) {
        console.warn(`%cDSRT Warning%c ${this._className} (${this._id}):`, 
            'background: #F59E0B; color: white; padding: 2px 6px; border-radius: 3px; font-weight: bold;',
            'color: inherit;',
            ...args
        );
    }
    
    /**
     * Log branded error
     * @protected
     * @param {...*} args - Arguments to log
     */
    _error(...args) {
        console.error(`%cDSRT Error%c ${this._className} (${this._id}):`, 
            'background: #EF4444; color: white; padding: 2px 6px; border-radius: 3px; font-weight: bold;',
            'color: inherit;',
            ...args
        );
    }
    
    /**
     * Throw branded error
     * @protected
     * @param {string} message - Error message
     * @param {Error} [originalError] - Original error
     * @throws {Error}
     */
    _throw(message, originalError) {
        const error = new Error(`[DSRT ${this._className}] ${message}`);
        error.brand = this._brand;
        error.className = this._className;
        error.instanceId = this._id;
        error.originalError = originalError;
        
        if (originalError) {
            error.stack = originalError.stack;
        }
        
        throw error;
    }
    
    /**
     * Check if instance is valid
     * @protected
     * @throws {Error} If instance is destroyed
     */
    _validate() {
        if (this._destroyed) {
            this._throw('Instance has been destroyed');
        }
        
        if (!this._initialized) {
            this._warn('Instance not initialized');
        }
    }
    
    /**
     * Get brand information
     * @property {Object} brandInfo
     */
    get brandInfo() {
        return {
            brand: this._brand,
            version: this._version,
            build: this._build,
            className: this._className,
            instanceId: this._id,
            createdAt: this._createdAt,
            initialized: this._initialized,
            destroyed: this._destroyed
        };
    }
    
    /**
     * Get instance ID
     * @property {string} id
     */
    get id() {
        return this._id;
    }
    
    /**
     * Get class name
     * @property {string} className
     */
    get className() {
        return this._className;
    }
    
    /**
     * Check if instance is initialized
     * @property {boolean} isInitialized
     */
    get isInitialized() {
        return this._initialized;
    }
    
    /**
     * Check if instance is destroyed
     * @property {boolean} isDestroyed
     */
    get isDestroyed() {
        return this._destroyed;
    }
    
    /**
     * Static brand getter
     * @static
     * @property {string} brand
     */
    static get brand() {
        return 'DSRT';
    }
    
    /**
     * Static version getter
     * @static
     * @property {string} version
     */
    static get version() {
        return BRAND.VERSION;
    }
    
    /**
     * Static build getter
     * @static
     * @property {string} build
     */
    static get build() {
        return BUILD.BUILD;
    }
    
    /**
     * Create instance with options
     * @static
     * @param {Object} options - Instance options
     * @returns {BrandedBase}
     */
    static create(options = {}) {
        return new this(options);
    }
    
    /**
     * Check if value is instance of BrandedBase
     * @static
     * @param {*} value - Value to check
     * @returns {boolean}
     */
    static isBranded(value) {
        return value && value._brand === 'DSRT';
    }
    }
