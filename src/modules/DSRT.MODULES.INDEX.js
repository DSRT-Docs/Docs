/**
 * DSRT.MODULES.INDEX.js - Main Entry Point for Module Management System
 * Complete implementation for managing 150+ modules in a large project
 */

// Import semua komponen
import { 
    ModuleCategory,
    ModuleState, 
    LoadPriority, 
    DefaultConfig,
    ErrorMessages,
    EssentialModules,
    LogLevels,
    PerformanceConstants,
    ModuleTypes 
} from './DSRT.MODULES.CONSTANTS.js';

import { DSRTModule } from './DSRT.MODULES.MODULE.js';
import { ModuleRegistry } from './DSRT.MODULES.REGISTRY.js';
import { pathResolver } from './DSRT.MODULES.PATH_RESOLVER.js';
import { 
    generateCompleteModuleMap,
    generateModuleMapByCategory,
    getEssentialModules,
    getCoreModules 
} from './DSRT.MODULES.MODULE_MAP.js';

// ==================== GLOBAL REGISTRY INSTANCE ====================

// Create global registry instance
const DSRTModules = ModuleRegistry;

// Initialize with default configuration
DSRTModules.initialize({
    ...DefaultConfig,
    logLevel: 'info',
    autoLoadCore: true,
    lazyLoad: false
});

// Register all modules from the complete map
DSRTModules.registerBatch(generateCompleteModuleMap());

// ==================== CONVENIENCE FUNCTIONS ====================

/**
 * Quick load a module with error handling
 * @param {string} name - Module name
 * @param {Object} options - Load options
 * @returns {Promise} Module exports
 */
export async function loadModule(name, options = {}) {
    try {
        return await DSRTModules.load(name, options);
    } catch (error) {
        console.error(`Failed to load module ${name}:`, error);
        throw error;
    }
}

/**
 * Load multiple modules with progress tracking
 * @param {Array} names - Module names
 * @param {Object} options - Load options
 * @returns {Promise} Results object
 */
export async function loadModules(names, options = {}) {
    const results = {
        loaded: [],
        failed: [],
        total: names.length
    };
    
    for (const name of names) {
        try {
            const exports = await loadModule(name, options);
            results.loaded.push({ name, exports });
        } catch (error) {
            results.failed.push({ name, error: error.message });
            
            if (!options.continueOnError) {
                throw error;
            }
        }
    }
    
    return results;
}

/**
 * Get a module export with type checking
 * @param {string} name - Module name
 * @param {string} exportName - Export name (optional)
 * @returns {any} Export value
 */
export function getExport(name, exportName = null) {
    if (exportName) {
        return DSRTModules.getExport(name, exportName);
    }
    return DSRTModules.getDefaultExport(name);
}

/**
 * Check if module is loaded
 * @param {string} name - Module name
 * @returns {boolean} Whether module is loaded
 */
export function isModuleLoaded(name) {
    return DSRTModules.isLoaded(name);
}

/**
 * Get module information
 * @param {string} name - Module name
 * @returns {Object} Module information
 */
export function getModuleInfo(name) {
    return DSRTModules.getModuleInfo(name);
}

/**
 * Initialize the module system with custom configuration
 * @param {Object} config - Custom configuration
 * @param {boolean} preloadEssentials - Whether to preload essential modules
 * @returns {Promise} Initialization result
 */
export async function initModuleSystem(config = {}, preloadEssentials = true) {
    // Apply configuration
    if (config) {
        DSRTModules.setConfig(config);
    }
    
    // Preload essentials if requested
    if (preloadEssentials) {
        const results = await DSRTModules.preloadEssentials();
        
        // Log results
        const successCount = results.results.success.length;
        const totalCount = EssentialModules.length;
        
        console.log(`Module system initialized: ${successCount}/${totalCount} essential modules loaded`);
        
        return results;
    }
    
    return { success: true, message: 'Module system initialized' };
}

/**
 * Load a complete feature set (e.g., all math modules)
 * @param {string} feature - Feature name or category
 * @param {Object} options - Load options
 * @returns {Promise} Load results
 */
export async function loadFeature(feature, options = {}) {
    const featureSets = {
        'math-foundation': [
            'math/vectors/Vec2',
            'math/vectors/Vec3',
            'math/vectors/Vec4',
            'math/matrices/Mat3',
            'math/matrices/Mat4',
            'math/rotation/Quat',
            'math/colour/Colour'
        ],
        'core-3d': [
            'core/objects/Object3D',
            'core/objects/Scene',
            'core/geometry/BufferGeometry',
            'rendering/materials/Material',
            'rendering/cameras/PerspectiveCamera',
            'rendering/lights/DirectionalLight'
        ],
        'webgl-renderer': [
            'renderers/webgl/WebGLRenderer',
            'renderers/webgl/WebGLMaterials',
            'renderers/webgl/WebGLGeometries',
            'renderers/webgl/WebGLTextures'
        ],
        'physics-basic': [
            'physics/PhysicsWorld',
            'physics/RigidBody',
            'physics/CollisionShape',
            'math/physics/Collision'
        ]
    };
    
    const modules = featureSets[feature] || DSRTModules.getModulesByCategory(feature).map(m => m.name);
    
    if (modules.length === 0) {
        throw new Error(`Unknown feature or category: ${feature}`);
    }
    
    return await loadModules(modules, options);
}

/**
 * Hot reload a module (development only)
 * @param {string} name - Module name
 * @returns {Promise} Reload result
 */
export async function hotReloadModule(name) {
    const module = DSRTModules.getModule(name);
    if (!module) {
        throw new Error(`Module not found: ${name}`);
    }
    
    if (!module._hotReloadEnabled) {
        console.warn(`Hot reload not enabled for module: ${name}`);
        module.enableHotReload();
    }
    
    return await module.hotReload();
}

/**
 * Get system statistics
 * @returns {Object} System statistics
 */
export function getSystemStats() {
    return DSRTModules.getStats();
}

/**
 * Export dependency graph for visualization
 * @returns {Object} Dependency graph
 */
export function getDependencyGraph() {
    return DSRTModules.getDependencyGraph();
}

/**
 * Validate all module dependencies
 * @returns {Object} Validation results
 */
export function validateDependencies() {
    return DSRTModules.validateDependencies();
}

// ==================== DEVELOPMENT UTILITIES ====================

/**
 * Development helper: List all available modules
 * @param {string} filter - Filter by category or type
 * @returns {Array} List of module information
 */
export function listModules(filter = null) {
    const modules = DSRTModules.getAllModules();
    
    if (filter) {
        return modules
            .filter(module => 
                module.category === filter || 
                module.type === filter || 
                module.name.includes(filter)
            )
            .map(module => ({
                name: module.name,
                category: module.category,
                type: module.type,
                state: module.state,
                priority: module.priority,
                loaded: module.state === ModuleState.LOADED
            }));
    }
    
    return modules.map(module => ({
        name: module.name,
        category: module.category,
        type: module.type,
        state: module.state,
        loaded: module.state === ModuleState.LOADED
    }));
}

/**
 * Development helper: Get module load order
 * @returns {Array} Load order
 */
export function getLoadOrder() {
    return DSRTModules.getLoadOrder();
}

// ==================== GLOBAL EXPORTS ====================

// Export constants
export { 
    ModuleCategory,
    ModuleState, 
    LoadPriority, 
    DefaultConfig,
    ErrorMessages,
    EssentialModules,
    LogLevels,
    PerformanceConstants,
    ModuleTypes 
};

// Export classes
export { DSRTModule, ModuleRegistry, pathResolver };

// Export module map utilities
export { 
    generateCompleteModuleMap,
    generateModuleMapByCategory,
    getEssentialModules,
    getCoreModules 
};

// Export utility functions
export {
    loadModule,
    loadModules,
    getExport,
    isModuleLoaded,
    getModuleInfo,
    initModuleSystem,
    loadFeature,
    hotReloadModule,
    getSystemStats,
    getDependencyGraph,
    validateDependencies,
    listModules,
    getLoadOrder
};

// Export the main registry instance as default
export default DSRTModules;
