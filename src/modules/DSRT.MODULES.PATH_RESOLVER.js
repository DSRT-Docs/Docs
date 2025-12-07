/**
 * DSRT.MODULES.PATH_RESOLVER.js - Advanced Path Resolution
 * Handles complex module path resolution for the large project structure
 */

import { PathMappings } from './DSRT.MODULES.CONSTANTS.js';

export class PathResolver {
    constructor(basePath = './src/') {
        this.basePath = basePath;
        this.cache = new Map();
        this.aliases = new Map();
        
        // Common aliases
        this.registerAliases();
    }
    
    /**
     * Register common path aliases
     */
    registerAliases() {
        // Math aliases
        this.aliases.set('Vec2', 'math/vectors/Vec2');
        this.aliases.set('Vec3', 'math/vectors/Vec3');
        this.aliases.set('Vec4', 'math/vectors/Vec4');
        this.aliases.set('Mat4', 'math/matrices/Mat4');
        this.aliases.set('Quat', 'math/rotation/Quat');
        
        // Core aliases
        this.aliases.set('Object3D', 'core/objects/Object3D');
        this.aliases.set('Scene', 'core/objects/Scene');
        this.aliases.set('Geometry', 'core/geometry/BufferGeometry');
        this.aliases.set('Material', 'rendering/materials/Material');
        
        // Renderer aliases
        this.aliases.set('WebGLRenderer', 'renderers/webgl/WebGLRenderer');
        this.aliases.set('CanvasRenderer', 'renderers/canvas/CanvasRenderer');
    }
    
    /**
     * Resolve module name to full path
     * @param {string} moduleName - Module name/path
     * @returns {string} Full file path
     */
    resolve(moduleName) {
        // Check cache first
        if (this.cache.has(moduleName)) {
            return this.cache.get(moduleName);
        }
        
        // Check for alias
        if (this.aliases.has(moduleName)) {
            moduleName = this.aliases.get(moduleName);
        }
        
        let resolvedPath = this._resolvePath(moduleName);
        
        // Cache the result
        this.cache.set(moduleName, resolvedPath);
        
        return resolvedPath;
    }
    
    /**
     * Internal path resolution logic
     * @param {string} moduleName - Module name
     * @returns {string} Resolved path
     */
    _resolvePath(moduleName) {
        // Check for direct mapping
        for (const [prefix, basePath] of Object.entries(PathMappings)) {
            if (moduleName.startsWith(prefix)) {
                const remaining = moduleName.substring(prefix.length);
                const cleanRemaining = remaining.startsWith('/') ? remaining.substring(1) : remaining;
                return `${basePath}${cleanRemaining}.js`;
            }
        }
        
        // Handle special cases
        if (moduleName.includes('ShaderChunks/')) {
            return `./src/rendering/materials/shaders/ShaderChunks/${moduleName.split('/').pop().replace('.glsl', '')}.glsl`;
        }
        
        if (moduleName.includes('ShaderMaterials/')) {
            return `./src/rendering/materials/shaders/ShaderMaterials/${moduleName.split('/').pop()}`;
        }
        
        // Try to guess based on pattern
        const parts = moduleName.split('/');
        
        if (parts.length === 1) {
            // Single name, try to find in common locations
            const possiblePaths = [
                `${this.basePath}core/utils/${moduleName}.js`,
                `${this.basePath}math/utils/${moduleName}.js`,
                `${this.basePath}utils/${moduleName}.js`,
                `${this.basePath}${moduleName}.js`
            ];
            
            // Return first plausible path
            return possiblePaths[0];
        }
        
        // Default: assume it's a direct path
        return `${this.basePath}${moduleName}.js`;
    }
    
    /**
     * Register custom alias
     * @param {string} alias - Alias name
     * @param {string} target - Target module path
     */
    registerAlias(alias, target) {
        this.aliases.set(alias, target);
        this.cache.clear(); // Clear cache as aliases changed
    }
    
    /**
     * Register custom path mapping
     * @param {string} prefix - Module prefix
     * @param {string} path - Base path
     */
    registerMapping(prefix, path) {
        PathMappings[prefix] = path;
        this.cache.clear();
    }
    
    /**
     * Clear resolution cache
     */
    clearCache() {
        this.cache.clear();
    }
    
    /**
     * Get all registered aliases
     * @returns {Map} Aliases map
     */
    getAliases() {
        return new Map(this.aliases);
    }
    
    /**
     * Get all path mappings
     * @returns {Object} Path mappings
     */
    getMappings() {
        return { ...PathMappings };
    }
    
    /**
     * Check if path exists (simulated - in real implementation would check filesystem)
     * @param {string} path - Path to check
     * @returns {Promise<boolean>} True if path likely exists
     */
    async pathExists(path) {
        // In a real implementation, this would check the filesystem
        // For now, we assume all paths are valid
        return true;
    }
    
    /**
     * Normalize module name
     * @param {string} moduleName - Module name to normalize
     * @returns {string} Normalized module name
     */
    normalizeName(moduleName) {
        // Remove leading/trailing slashes
        moduleName = moduleName.replace(/^\/+|\/+$/g, '');
        
        // Replace multiple slashes with single
        moduleName = moduleName.replace(/\/+/g, '/');
        
        // Replace backslashes with forward slashes
        moduleName = moduleName.replace(/\\/g, '/');
        
        // Remove .js extension if present
        moduleName = moduleName.replace(/\.js$/, '');
        
        return moduleName;
    }
}

// Singleton instance
export const pathResolver = new PathResolver();
export default pathResolver;
