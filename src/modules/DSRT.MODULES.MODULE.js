/**
 * DSRT.MODULES.MODULE.js - Enhanced Module Class for Large Project Structure
 */

import { 
    ModuleState, 
    LoadPriority,
    ErrorMessages,
    PerformanceConstants,
    ModuleTypes 
} from './DSRT.MODULES.CONSTANTS.js';
import { pathResolver } from './DSRT.MODULES.PATH_RESOLVER.js';

export class DSRTModule {
    constructor(name, config = {}) {
        this.name = name;
        this.state = ModuleState.UNREGISTERED;
        this.config = config;
        this.exports = null;
        this.error = null;
        this.loadPromise = null;
        
        // Enhanced metadata
        this.id = config.id || this._generateId();
        this.version = config.version || '1.0.0';
        this.description = config.description || '';
        this.author = config.author || 'DSRT Team';
        this.license = config.license || 'MIT';
        this.priority = config.priority || LoadPriority.UTILITIES_BASIC;
        this.category = config.category || this._inferCategory(name);
        this.type = config.type || ModuleTypes.UTILITY;
        
        // Enhanced dependencies
        this.dependencies = config.dependencies || [];
        this.optionalDependencies = config.optionalDependencies || [];
        this.peerDependencies = config.peerDependencies || [];
        this.devDependencies = config.devDependencies || [];
        this.conflicts = config.conflicts || [];
        this.replaces = config.replaces || [];
        
        // Lifecycle hooks
        this.onLoad = config.onLoad || null;
        this.onUnload = config.onUnload || null;
        this.onError = config.onError || null;
        this.onBeforeLoad = config.onBeforeLoad || null;
        this.onAfterLoad = config.onAfterLoad || null;
        
        // Performance tracking
        this.loadTime = 0;
        this.memoryUsage = 0;
        this.callCount = 0;
        this.lastUsed = 0;
        this.loadHistory = [];
        this.errorHistory = [];
        
        // Internal state
        this._dependents = new Set();
        this._dependencyMap = new Map();
        this._optionalDependencyMap = new Map();
        this._isCore = config.isCore || false;
        this._isEssential = config.isEssential || false;
        this._filePath = config.filePath || '';
        this._checksum = config.checksum || '';
        this._lastChecksum = '';
        this._loadAttempts = 0;
        this._maxLoadAttempts = config.maxLoadAttempts || 3;
        
        // Hot reload support
        this._hotReloadEnabled = config.hotReload || false;
        this._hotReloadCallbacks = new Set();
        
        // Bundle support
        this._bundleId = config.bundleId || null;
        this._isBundled = config.isBundled || false;
        
        // Security
        this._signature = config.signature || null;
        this._integrity = config.integrity || null;
        
        console.debug(`📦 Module created: ${this.name} (${this.id})`);
    }
    
    async load(force = false, options = {}) {
        // Check load timeout
        const timeout = options.timeout || PerformanceConstants.LOAD_TIMEOUT;
        const loadController = new AbortController();
        const timeoutId = setTimeout(() => loadController.abort(), timeout);
        
        try {
            return await this._loadWithTimeout(force, loadController.signal);
        } catch (error) {
            if (error.name === 'AbortError') {
                throw new Error(`Module load timeout: ${this.name} (${timeout}ms)`);
            }
            throw error;
        } finally {
            clearTimeout(timeoutId);
        }
    }
    
    async _loadWithTimeout(force, signal) {
        // Check signal
        if (signal.aborted) {
            throw new Error('Load aborted');
        }
        
        // Return cached if already loaded
        if (this.state === ModuleState.LOADED && !force) {
            this._updateUsage();
            return this.exports;
        }
        
        // Check if disabled
        if (this.state === ModuleState.DISABLED) {
            throw new Error(ErrorMessages.MODULE_DISABLED(this.name));
        }
        
        // Check max load attempts
        if (this._loadAttempts >= this._maxLoadAttempts) {
            this.state = ModuleState.ERROR;
            throw new Error(`Module ${this.name} failed to load after ${this._maxLoadAttempts} attempts`);
        }
        
        // Already loading
        if (this.state === ModuleState.LOADING) {
            return this.loadPromise;
        }
        
        // Start loading
        this.state = ModuleState.LOADING;
        this._loadAttempts++;
        this.loadPromise = this._loadInternal(force, signal);
        
        try {
            this.exports = await this.loadPromise;
            this.state = ModuleState.LOADED;
            this._updateUsage();
            this._recordLoadSuccess();
            
            // Call lifecycle hooks
            await this._callLifecycleHooks();
            
            console.log(`✅ Module loaded: ${this.name} v${this.version} (${this.loadTime.toFixed(2)}ms)`);
            
        } catch (error) {
            this.state = ModuleState.ERROR;
            this.error = error;
            this._recordLoadError(error);
            
            // Call error hook
            if (this.onError && typeof this.onError === 'function') {
                await this.onError(error);
            }
            
            console.error(`❌ Module failed: ${this.name}`, error);
            throw error;
        }
        
        return this.exports;
    }
    
    async _loadInternal(force, signal) {
        const startTime = performance.now();
        
        try {
            // Call beforeLoad hook
            if (this.onBeforeLoad && typeof this.onBeforeLoad === 'function') {
                await this.onBeforeLoad(this);
            }
            
            // 1. Check integrity if enabled
            if (this._integrity && !await this._checkIntegrity()) {
                throw new Error(`Integrity check failed for module: ${this.name}`);
            }
            
            // 2. Check conflicts and replacements
            await this._checkConflictsAndReplacements();
            
            // 3. Load dependencies with signal support
            await this._loadDependencies(force, signal);
            
            // 4. Load the module itself
            const moduleExports = await this._loadModuleFile(signal);
            
            // 5. Validate exports
            this._validateExports(moduleExports);
            
            // 6. Calculate load time
            this.loadTime = performance.now() - startTime;
            
            return moduleExports;
            
        } catch (error) {
            this.loadTime = performance.now() - startTime;
            throw error;
        }
    }
    
    async _loadDependencies(force, signal) {
        const dependencyPromises = [];
        const loadedDependencies = new Map();
        
        // Load required dependencies
        for (const depName of this.dependencies) {
            if (signal.aborted) {
                throw new Error('Dependency loading aborted');
            }
            
            const depModule = ModuleRegistry.getModule(depName);
            if (!depModule) {
                throw new Error(ErrorMessages.DEPENDENCY_NOT_FOUND(depName, this.name));
            }
            
            const loadPromise = depModule.load(force).then(exports => {
                loadedDependencies.set(depName, exports);
                this._dependencyMap.set(depName, depModule);
                depModule._addDependent(this.name);
                return exports;
            });
            
            dependencyPromises.push(loadPromise);
        }
        
        // Load optional dependencies (don't fail if missing)
        for (const depName of this.optionalDependencies) {
            if (signal.aborted) {
                throw new Error('Optional dependency loading aborted');
            }
            
            const depModule = ModuleRegistry.getModule(depName);
            if (depModule) {
                const loadPromise = depModule.load(force).then(exports => {
                    loadedDependencies.set(depName, exports);
                    this._optionalDependencyMap.set(depName, depModule);
                    depModule._addDependent(this.name);
                    return exports;
                }).catch(err => {
                    console.warn(`Optional dependency failed: ${depName} for ${this.name}`, err);
                    return null;
                });
                
                dependencyPromises.push(loadPromise);
            }
        }
        
        // Wait for all dependencies with timeout
        await Promise.all(dependencyPromises);
        
        // Store loaded dependencies for later use
        this._loadedDependencies = loadedDependencies;
    }
    
    async _checkConflictsAndReplacements() {
        // Check conflicts
        for (const conflictName of this.conflicts) {
            const conflictModule = ModuleRegistry.getModule(conflictName);
            if (conflictModule && conflictModule.state === ModuleState.LOADED) {
                throw new Error(ErrorMessages.MODULE_CONFLICT(this.name, conflictName));
            }
        }
        
        // Handle replacements
        for (const replaceName of this.replaces) {
            const replaceModule = ModuleRegistry.getModule(replaceName);
            if (replaceModule && replaceModule.state === ModuleState.LOADED) {
                console.warn(`Module ${this.name} replaces ${replaceName}, unloading old module`);
                try {
                    await replaceModule.unload(true);
                } catch (error) {
                    console.warn(`Failed to unload replaced module ${replaceName}:`, error);
                }
            }
        }
    }
    
    async _loadModuleFile(signal) {
        // Check for custom loader
        if (this.config.loader && typeof this.config.loader === 'function') {
            return await this.config.loader(this, signal);
        }
        
        // Check for bundled module
        if (this._isBundled && this._bundleId) {
            return await this._loadFromBundle(this._bundleId);
        }
        
        // Determine file path
        const filePath = this._filePath || pathResolver.resolve(this.name);
        
        // Check signal
        if (signal.aborted) {
            throw new Error('Module file loading aborted');
        }
        
        try {
            // Dynamic import with integrity
            const importOptions = {};
            if (this._integrity) {
                importOptions.integrity = this._integrity;
            }
            
            const module = await import(filePath + `?t=${Date.now()}`); // Cache busting
            return module;
            
        } catch (error) {
            // Try alternative path resolution
            const altPath = this._getAlternativePath();
            if (altPath && altPath !== filePath) {
                try {
                    console.warn(`Retrying module ${this.name} at alternative path: ${altPath}`);
                    const module = await import(altPath + `?t=${Date.now()}`);
                    return module;
                } catch (altError) {
                    throw new Error(ErrorMessages.FAILED_IMPORT(this.name, `${filePath}, ${altPath}`, error.message));
                }
            }
            
            throw new Error(ErrorMessages.FAILED_IMPORT(this.name, filePath, error.message));
        }
    }
    
    _getAlternativePath() {
        // Try to find alternative path based on common patterns
        const parts = this.name.split('/');
        
        if (parts[0] === 'math') {
            // Try core/math instead
            return `./src/core/math/${parts.slice(1).join('/')}.js`;
        }
        
        if (parts[0] === 'core') {
            // Try without core prefix
            return `./src/${parts.slice(1).join('/')}.js`;
        }
        
        return null;
    }
    
    async _loadFromBundle(bundleId) {
        // This would load from a pre-bundled file
        // Implementation depends on your bundling strategy
        console.log(`Loading ${this.name} from bundle ${bundleId}`);
        
        // For now, throw error - implement based on your bundler
        throw new Error('Bundle loading not implemented');
    }
    
    async _checkIntegrity() {
        if (!this._integrity) return true;
        
        // In a real implementation, you would verify the module's integrity
        // This could involve checking cryptographic signatures or hashes
        
        // For now, return true (implement based on your security requirements)
        return true;
    }
    
    _validateExports(exports) {
        if (!exports || typeof exports !== 'object') {
            throw new Error(ErrorMessages.INVALID_EXPORTS(this.name));
        }
        
        // Check for required exports if specified
        if (this.config.requiredExports) {
            for (const exportName of this.config.requiredExports) {
                if (!(exportName in exports)) {
                    throw new Error(ErrorMessages.MISSING_EXPORT(this.name, exportName));
                }
            }
        }
        
        // Check for default export if required
        if (this.config.requiresDefault && !exports.default) {
            throw new Error(`Module ${this.name} requires a default export`);
        }
        
        return true;
    }
    
    async _callLifecycleHooks() {
        // Call onLoad hook
        if (this.onLoad && typeof this.onLoad === 'function') {
            await this.onLoad(this.exports);
        }
        
        // Call onAfterLoad hook
        if (this.onAfterLoad && typeof this.onAfterLoad === 'function') {
            await this.onAfterLoad(this.exports);
        }
        
        // Notify hot reload callbacks
        if (this._hotReloadEnabled) {
            this._notifyHotReload();
        }
    }
    
    async unload(force = false) {
        if (this.state !== ModuleState.LOADED) {
            return true;
        }
        
        // Check if any dependents are loaded
        if (this._dependents.size > 0 && !force) {
            const dependentNames = Array.from(this._dependents).join(', ');
            throw new Error(ErrorMessages.HAS_DEPENDENTS(this.name, this._dependents.size, dependentNames));
        }
        
        // Call onUnload hook
        if (this.onUnload && typeof this.onUnload === 'function') {
            await this.onUnload(this.exports);
        }
        
        // Clear exports and state
        this.exports = null;
        this.state = ModuleState.REGISTERED;
        this.loadTime = 0;
        this._loadedDependencies = null;
        
        // Remove from dependency maps
        for (const [depName, depModule] of this._dependencyMap) {
            depModule._removeDependent(this.name);
        }
        for (const [depName, depModule] of this._optionalDependencyMap) {
            depModule._removeDependent(this.name);
        }
        
        this._dependencyMap.clear();
        this._optionalDependencyMap.clear();
        
        console.log(`🗑️ Module unloaded: ${this.name}`);
        return true;
    }
    
    // ==================== HOT RELOAD SUPPORT ====================
    
    enableHotReload() {
        this._hotReloadEnabled = true;
    }
    
    disableHotReload() {
        this._hotReloadEnabled = false;
    }
    
    onHotReload(callback) {
        this._hotReloadCallbacks.add(callback);
        return () => this._hotReloadCallbacks.delete(callback);
    }
    
    async hotReload() {
        if (!this._hotReloadEnabled) {
            throw new Error(`Hot reload not enabled for module: ${this.name}`);
        }
        
        console.log(`🔄 Hot reloading module: ${this.name}`);
        
        // Save current state
        const oldExports = this.exports;
        const oldDependents = new Set(this._dependents);
        
        try {
            // Unload module
            await this.unload(true);
            
            // Reload module
            await this.load(true);
            
            // Notify dependents
            for (const dependent of oldDependents) {
                const depModule = ModuleRegistry.getModule(dependent);
                if (depModule && depModule._hotReloadEnabled) {
                    depModule._notifyDependencyUpdated(this.name);
                }
            }
            
            return true;
            
        } catch (error) {
            console.error(`Failed to hot reload module ${this.name}:`, error);
            
            // Try to restore old state
            this.exports = oldExports;
            this.state = ModuleState.LOADED;
            
            throw error;
        }
    }
    
    _notifyHotReload() {
        for (const callback of this._hotReloadCallbacks) {
            try {
                callback(this.exports);
            } catch (error) {
                console.error(`Hot reload callback error for ${this.name}:`, error);
            }
        }
    }
    
    _notifyDependencyUpdated(dependencyName) {
        // Notify module that a dependency has been updated
        if (this._hotReloadEnabled) {
            console.log(`📦 Dependency ${dependencyName} updated for ${this.name}`);
            // Module can decide how to handle dependency updates
        }
    }
    
    // ==================== UTILITY METHODS ====================
    
    _addDependent(moduleName) {
        this._dependents.add(moduleName);
    }
    
    _removeDependent(moduleName) {
        this._dependents.delete(moduleName);
    }
    
    _updateUsage() {
        this.lastUsed = Date.now();
        this.callCount++;
    }
    
    _recordLoadSuccess() {
        this.loadHistory.push({
            timestamp: Date.now(),
            success: true,
            loadTime: this.loadTime,
            memoryUsage: this.memoryUsage
        });
        
        // Keep only last 100 entries
        if (this.loadHistory.length > 100) {
            this.loadHistory.shift();
        }
    }
    
    _recordLoadError(error) {
        this.errorHistory.push({
            timestamp: Date.now(),
            error: error.message,
            stack: error.stack
        });
        
        // Keep only last 50 errors
        if (this.errorHistory.length > 50) {
            this.errorHistory.shift();
        }
    }
    
    _generateId() {
        return 'mod_' + Date.now().toString(36) + Math.random().toString(36).substr(2, 9);
    }
    
    _inferCategory(name) {
        const parts = name.split('/');
        if (parts.length > 0) {
            return parts[0];
        }
        return 'unknown';
    }
    
    // ==================== PUBLIC API ====================
    
    getInfo() {
        return {
            id: this.id,
            name: this.name,
            state: this.state,
            version: this.version,
            description: this.description,
            category: this.category,
            type: this.type,
            priority: this.priority,
            isCore: this._isCore,
            isEssential: this._isEssential,
            
            // Dependencies
            dependencies: [...this.dependencies],
            optionalDependencies: [...this.optionalDependencies],
            conflicts: [...this.conflicts],
            replaces: [...this.replaces],
            
            // Usage stats
            dependents: [...this._dependents],
            loadTime: this.loadTime,
            memoryUsage: this.memoryUsage,
            callCount: this.callCount,
            lastUsed: this.lastUsed,
            loadAttempts: this._loadAttempts,
            
            // Hot reload
            hotReloadEnabled: this._hotReloadEnabled,
            
            // Bundle info
            isBundled: this._isBundled,
            bundleId: this._bundleId,
            
            // Error info
            error: this.error ? this.error.message : null,
            errorCount: this.errorHistory.length,
            loadHistoryLength: this.loadHistory.length,
            
            // File info
            filePath: this._filePath || pathResolver.resolve(this.name),
            checksum: this._checksum,
            integrity: this._integrity ? 'yes' : 'no'
        };
    }
    
    getDetailedInfo() {
        const info = this.getInfo();
        return {
            ...info,
            loadHistory: [...this.loadHistory],
            errorHistory: [...this.errorHistory],
            hotReloadCallbacks: this._hotReloadCallbacks.size,
            dependencyCount: this._dependencyMap.size,
            optionalDependencyCount: this._optionalDependencyMap.size
        };
    }
    
    isAvailable() {
        return this.state === ModuleState.LOADED || 
               this.state === ModuleState.REGISTERED ||
               this.state === ModuleState.LOADING;
    }
    
    reset() {
        this._loadAttempts = 0;
        this.errorHistory = [];
        this.loadHistory = [];
        this.error = null;
        
        if (this.state === ModuleState.ERROR) {
            this.state = ModuleState.REGISTERED;
        }
    }
    
    setPriority(priority) {
        if (Object.values(LoadPriority).includes(priority)) {
            this.priority = priority;
            return true;
        }
        return false;
    }
}

// Export the ModuleRegistry reference (circular dependency handled by import)
let ModuleRegistry;
export function setModuleRegistry(registry) {
    ModuleRegistry = registry;
}
