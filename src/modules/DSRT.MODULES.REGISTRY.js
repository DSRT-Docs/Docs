/**
 * DSRT.MODULES.REGISTRY.js - Enhanced Module Registry for Large Project
 */

import { 
    ModuleState, 
    LoadPriority, 
    DefaultConfig,
    ErrorMessages,
    EssentialModules,
    LogLevels,
    LogLevelValues,
    PerformanceConstants,
    ModuleCategory 
} from './DSRT.MODULES.CONSTANTS.js';
import { DSRTModule, setModuleRegistry } from './DSRT.MODULES.MODULE.js';
import { pathResolver } from './DSRT.MODULES.PATH_RESOLVER.js';

// Set module registry reference
setModuleRegistry({ getModule: (name) => ModuleRegistry.getModule(name) });

// ==================== MODULE REGISTRY ====================
export class ModuleRegistry {
    static modules = new Map();
    static config = { ...DefaultConfig };
    static bundles = new Map();
    static aliases = new Map();
    static hooks = {
        preLoad: new Set(),
        postLoad: new Set(),
        preUnload: new Set(),
        postUnload: new Set(),
        onError: new Set()
    };
    
    // Performance tracking
    static performance = {
        totalLoadTime: 0,
        totalModulesLoaded: 0,
        peakMemoryUsage: 0,
        startTime: Date.now()
    };
    
    // Cache management
    static cache = {
        enabled: true,
        entries: new Map(),
        hits: 0,
        misses: 0,
        size: 0
    };
    
    // ============ INITIALIZATION ============
    
    static initialize(config = {}) {
        this.setConfig(config);
        this._setupPerformanceMonitoring();
        this._setupCacheCleanup();
        
        // Register built-in modules
        this._registerBuiltInModules();
        
        this._log('info', '🚀 Module Registry initialized');
        return this;
    }
    
    static _setupPerformanceMonitoring() {
        // Setup memory monitoring
        if (this.config.performanceTracking) {
            setInterval(() => this._monitorPerformance(), 
                PerformanceConstants.MEMORY_CHECK_INTERVAL);
        }
    }
    
    static _setupCacheCleanup() {
        // Setup cache cleanup
        if (this.config.cacheModules) {
            setInterval(() => this._cleanupCache(), 
                PerformanceConstants.CACHE_CLEANUP_INTERVAL);
        }
    }
    
    static _registerBuiltInModules() {
        // Register essential utility modules
        const builtInModules = {
            'core/utils/EventDispatcher': {
                version: '1.0.0',
                description: 'Event system for DSRT',
                priority: LoadPriority.CORE_ESSENTIAL,
                isCore: true,
                isEssential: true
            },
            'core/utils/Clock': {
                version: '1.0.0',
                description: 'High-resolution timer',
                priority: LoadPriority.CORE_ESSENTIAL,
                isCore: true,
                isEssential: true
            },
            'math/utils/MathHelpers': {
                version: '1.0.0',
                description: 'Mathematical helper functions',
                priority: LoadPriority.CORE_ESSENTIAL,
                isCore: true,
                isEssential: true
            }
        };
        
        this.registerBatch(builtInModules);
    }
    
    // ============ REGISTRATION METHODS ============
    
    static register(name, config = {}) {
        const normalizedName = pathResolver.normalizeName(name);
        
        // Check if already registered
        if (this.modules.has(normalizedName)) {
            const existing = this.modules.get(normalizedName);
            
            // Check if we should update
            if (config.forceUpdate || existing.state === ModuleState.ERROR) {
                this._log('warn', `Updating module: ${normalizedName}`);
                this.unregister(normalizedName);
            } else {
                this._log('debug', `Module already registered: ${normalizedName}`);
                return existing;
            }
        }
        
        // Create and register module
        const module = new DSRTModule(normalizedName, {
            ...config,
            filePath: config.filePath || pathResolver.resolve(normalizedName)
        });
        
        this.modules.set(normalizedName, module);
        module.state = ModuleState.REGISTERED;
        
        // Add to cache if enabled
        if (this.config.cacheModules && config.cache !== false) {
            this.cache.entries.set(normalizedName, {
                module,
                lastAccess: Date.now(),
                accessCount: 0
            });
            this.cache.size++;
        }
        
        this._log('info', `📦 Module registered: ${normalizedName} v${module.version}`);
        
        // Auto-load if core and autoLoadCore is enabled
        if (module._isCore && this.config.autoLoadCore && !this.config.lazyLoad) {
            setTimeout(() => {
                module.load().catch(err => {
                    this._log('error', `Auto-load failed for core module ${normalizedName}:`, err.message);
                });
            }, 0);
        }
        
        return module;
    }
    
    static registerBatch(modulesConfig, options = {}) {
        const results = {
            success: [],
            failed: [],
            skipped: []
        };
        
        const batchId = `batch_${Date.now()}`;
        this._log('info', `Starting batch registration: ${batchId} (${Object.keys(modulesConfig).length} modules)`);
        
        for (const [name, config] of Object.entries(modulesConfig)) {
            try {
                // Skip if already registered and not forcing update
                if (this.modules.has(name) && !options.force) {
                    results.skipped.push({ name, reason: 'Already registered' });
                    continue;
                }
                
                const module = this.register(name, config);
                results.success.push({ name, module });
                
            } catch (error) {
                results.failed.push({ name, error: error.message });
                this._log('error', `Failed to register module ${name}: ${error.message}`);
            }
        }
        
        this._log('info', `Batch ${batchId} complete: ${results.success.length} success, ${results.failed.length} failed, ${results.skipped.length} skipped`);
        return results;
    }
    
    static unregister(name) {
        const normalizedName = pathResolver.normalizeName(name);
        const module = this.modules.get(normalizedName);
        
        if (!module) {
            return false;
        }
        
        // Unload if loaded
        if (module.state === ModuleState.LOADED) {
            module.unload(true).catch(() => {});
        }
        
        // Remove from registry
        this.modules.delete(normalizedName);
        
        // Remove from cache
        this.cache.entries.delete(normalizedName);
        
        this._log('info', `🗑️ Module unregistered: ${normalizedName}`);
        return true;
    }
    
    // ============ LOADING METHODS ============
    
    static async load(name, options = {}) {
        const normalizedName = pathResolver.normalizeName(name);
        
        // Check cache first
        if (options.cache !== false && this.cache.enabled) {
            const cached = this._getFromCache(normalizedName);
            if (cached) {
                this.cache.hits++;
                return cached.exports;
            }
            this.cache.misses++;
        }
        
        // Get or register module
        let module = this.getModule(normalizedName);
        if (!module) {
            // Try to auto-register if enabled
            if (this.config.autoRegister) {
                module = this.register(normalizedName, { autoRegistered: true });
            } else {
                throw new Error(ErrorMessages.MODULE_NOT_FOUND(normalizedName));
            }
        }
        
        // Call pre-load hooks
        await this._callHooks('preLoad', module);
        
        // Load module
        const exports = await module.load(options.force, options);
        
        // Update performance stats
        this.performance.totalLoadTime += module.loadTime;
        this.performance.totalModulesLoaded++;
        
        // Call post-load hooks
        await this._callHooks('postLoad', module, exports);
        
        return exports;
    }
    
    static async loadMultiple(names, options = {}) {
        const results = {
            success: [],
            failed: [],
            skipped: []
        };
        
        const loadPromises = names.map(async (name) => {
            try {
                const exports = await this.load(name, options);
                results.success.push({ name, exports });
                return exports;
            } catch (error) {
                results.failed.push({ name, error: error.message });
                
                // Skip failed modules if continueOnError is true
                if (!options.continueOnError) {
                    throw error;
                }
                
                return null;
            }
        });
        
        try {
            const exports = await Promise.all(loadPromises);
            return { results, exports: exports.filter(e => e !== null) };
        } catch (error) {
            return { results, exports: [], error };
        }
    }
    
    static async loadCategory(category, options = {}) {
        const modules = Array.from(this.modules.values())
            .filter(m => m.category === category && m.state !== ModuleState.LOADED);
        
        const names = modules.map(m => m.name);
        return await this.loadMultiple(names, options);
    }
    
    static async loadByPriority(priorityLevel, options = {}) {
        const modules = Array.from(this.modules.values())
            .filter(m => m.priority === priorityLevel && m.state !== ModuleState.LOADED);
        
        const names = modules.map(m => m.name);
        return await this.loadMultiple(names, options);
    }
    
    static async preloadEssentials() {
        this._log('info', '🚀 Preloading essential modules...');
        
        const results = await this.loadMultiple(EssentialModules, {
            continueOnError: true,
            timeout: 10000
        });
        
        const successCount = results.results.success.length;
        const totalCount = EssentialModules.length;
        
        this._log('info', `✅ Preloaded ${successCount}/${totalCount} essential modules`);
        return results;
    }
    
    // ============ MODULE MANAGEMENT ============
    
    static getModule(name) {
        const normalizedName = pathResolver.normalizeName(name);
        
        // Check aliases
        if (this.aliases.has(normalizedName)) {
            const aliasTarget = this.aliases.get(normalizedName);
            return this.modules.get(aliasTarget) || null;
        }
        
        return this.modules.get(normalizedName) || null;
    }
    
    static getExport(name, exportName) {
        const module = this.getModule(name);
        if (!module || module.state !== ModuleState.LOADED) {
            throw new Error(`Module ${name} not loaded`);
        }
        
        if (!module.exports[exportName]) {
            throw new Error(`Export ${exportName} not found in module ${name}`);
        }
        
        return module.exports[exportName];
    }
    
    static getDefaultExport(name) {
        const module = this.getModule(name);
        if (!module || module.state !== ModuleState.LOADED) {
            throw new Error(`Module ${name} not loaded`);
        }
        
        if (!module.exports.default) {
            throw new Error(`Default export not found in module ${name}`);
        }
        
        return module.exports.default;
    }
    
    static isLoaded(name) {
        const module = this.getModule(name);
        return module ? module.state === ModuleState.LOADED : false;
    }
    
    static isLoading(name) {
        const module = this.getModule(name);
        return module ? module.state === ModuleState.LOADING : false;
    }
    
    static async unload(name, force = false) {
        const module = this.getModule(name);
        if (!module) {
            throw new Error(ErrorMessages.MODULE_NOT_FOUND(name));
        }
        
        // Call pre-unload hooks
        await this._callHooks('preUnload', module);
        
        const result = await module.unload(force);
        
        // Call post-unload hooks
        await this._callHooks('postUnload', module);
        
        return result;
    }
    
    static async unloadCategory(category, force = false) {
        const modules = Array.from(this.modules.values())
            .filter(m => m.category === category && m.state === ModuleState.LOADED);
        
        const results = [];
        for (const module of modules) {
            try {
                await module.unload(force);
                results.push({ name: module.name, success: true });
            } catch (error) {
                results.push({ name: module.name, success: false, error: error.message });
            }
        }
        
        return results;
    }
    
    static async unloadUnused(maxAge = 5 * 60 * 1000) {
        const now = Date.now();
        const unloaded = [];
        
        for (const [name, module] of this.modules) {
            if (module.state === ModuleState.LOADED && 
                module._dependents.size === 0 &&
                (now - module.lastUsed) > maxAge &&
                !module._isCore && 
                !module._isEssential) {
                
                try {
                    await module.unload();
                    unloaded.push(name);
                } catch (error) {
                    this._log('warn', `Failed to unload unused module ${name}: ${error.message}`);
                }
            }
        }
        
        this._log('info', `🗑️ Unloaded ${unloaded.length} unused modules`);
        return unloaded;
    }
    
    // ============ CACHE MANAGEMENT ============
    
    static _getFromCache(name) {
        if (!this.cache.enabled) return null;
        
        const cached = this.cache.entries.get(name);
        if (cached) {
            cached.lastAccess = Date.now();
            cached.accessCount++;
            return cached.module;
        }
        
        return null;
    }
    
    static clearCache() {
        for (const [name, module] of this.modules) {
            if (module.state === ModuleState.LOADED) {
                module.exports = null;
                module.state = ModuleState.REGISTERED;
            }
        }
        
        this.cache.entries.clear();
        this.cache.hits = 0;
        this.cache.misses = 0;
        this.cache.size = 0;
        
        this._log('info', '🧹 Module cache cleared');
    }
    
    static _cleanupCache() {
        if (!this.config.cacheModules) return;
        
        const now = Date.now();
        const maxAge = 10 * 60 * 1000; // 10 minutes
        const maxSize = this.config.maxCacheSize;
        
        let removed = 0;
        
        // Remove old entries
        for (const [name, entry] of this.cache.entries) {
            if (now - entry.lastAccess > maxAge) {
                this.cache.entries.delete(name);
                removed++;
            }
        }
        
        // If still over size limit, remove least recently used
        if (this.cache.size > maxSize) {
            const entries = Array.from(this.cache.entries.entries())
                .sort((a, b) => a[1].lastAccess - b[1].lastAccess);
            
            const toRemove = entries.slice(0, this.cache.size - maxSize);
            for (const [name] of toRemove) {
                this.cache.entries.delete(name);
                removed++;
            }
        }
        
        if (removed > 0) {
            this._log('debug', `🧹 Cache cleanup removed ${removed} entries`);
        }
    }
    
    // ============ BUNDLE MANAGEMENT ============
    
    static registerBundle(bundleId, modules) {
        this.bundles.set(bundleId, {
            id: bundleId,
            modules: new Set(modules),
            loaded: false
        });
        
        // Mark modules as bundled
        for (const moduleName of modules) {
            const module = this.getModule(moduleName);
            if (module) {
                module._isBundled = true;
                module._bundleId = bundleId;
            }
        }
        
        this._log('info', `📦 Bundle registered: ${bundleId} (${modules.length} modules)`);
    }
    
    static async loadBundle(bundleId) {
        const bundle = this.bundles.get(bundleId);
        if (!bundle) {
            throw new Error(`Bundle not found: ${bundleId}`);
        }
        
        this._log('info', `📦 Loading bundle: ${bundleId}`);
        
        const results = await this.loadMultiple(Array.from(bundle.modules), {
            continueOnError: true
        });
        
        bundle.loaded = true;
        return results;
    }
    
    // ============ ALIAS MANAGEMENT ============
    
    static registerAlias(alias, target) {
        const normalizedAlias = pathResolver.normalizeName(alias);
        const normalizedTarget = pathResolver.normalizeName(target);
        
        this.aliases.set(normalizedAlias, normalizedTarget);
        this._log('debug', `Alias registered: ${normalizedAlias} -> ${normalizedTarget}`);
    }
    
    static removeAlias(alias) {
        const normalizedAlias = pathResolver.normalizeName(alias);
        return this.aliases.delete(normalizedAlias);
    }
    
    static getAliasTarget(alias) {
        const normalizedAlias = pathResolver.normalizeName(alias);
        return this.aliases.get(normalizedAlias);
    }
    
    // ============ HOOK MANAGEMENT ============
    
    static addHook(type, callback) {
        if (this.hooks[type]) {
            this.hooks[type].add(callback);
            return () => this.hooks[type].delete(callback);
        }
        throw new Error(`Invalid hook type: ${type}`);
    }
    
    static async _callHooks(type, module, data = null) {
        if (!this.hooks[type]) return;
        
        for (const hook of this.hooks[type]) {
            try {
                await hook(module, data);
            } catch (error) {
                this._log('error', `Hook ${type} error for module ${module.name}:`, error.message);
            }
        }
    }
    
    // ============ DEPENDENCY MANAGEMENT ============
    
    static getDependencyGraph() {
        const graph = {};
        
        for (const [name, module] of this.modules) {
            graph[name] = {
                dependencies: [...module.dependencies],
                optionalDependencies: [...module.optionalDependencies],
                dependents: [...module._dependents],
                state: module.state,
                category: module.category,
                type: module.type
            };
        }
        
        return graph;
    }
    
    static findCircularDependencies() {
        const circular = [];
        const visited = new Set();
        const stack = new Set();
        const path = [];
        
        const dfs = (moduleName) => {
            if (stack.has(moduleName)) {
                const cycleStart = path.indexOf(moduleName);
                circular.push(path.slice(cycleStart).concat(moduleName));
                return;
            }
            
            if (visited.has(moduleName)) return;
            
            visited.add(moduleName);
            stack.add(moduleName);
            path.push(moduleName);
            
            const module = this.modules.get(moduleName);
            if (module) {
                for (const dep of module.dependencies) {
                    dfs(dep);
                }
            }
            
            stack.delete(moduleName);
            path.pop();
        };
        
        for (const moduleName of this.modules.keys()) {
            dfs(moduleName);
        }
        
        return circular;
    }
    
    static getLoadOrder() {
        const order = [];
        const visited = new Set();
        const temp = new Set();
        
        const visit = (moduleName) => {
            if (temp.has(moduleName)) {
                throw new Error(ErrorMessages.CIRCULAR_DEPENDENCY(moduleName));
            }
            
            if (visited.has(moduleName)) return;
            
            temp.add(moduleName);
            
            const module = this.modules.get(moduleName);
            if (module) {
                // Sort dependencies by priority
                const deps = [...module.dependencies].sort((a, b) => {
                    const modA = this.modules.get(a);
                    const modB = this.modules.get(b);
                    return (modB?.priority || 0) - (modA?.priority || 0);
                });
                
                for (const dep of deps) {
                    visit(dep);
                }
            }
            
            temp.delete(moduleName);
            visited.add(moduleName);
            order.push(moduleName);
        };
        
        // Start with modules that have no dependencies
        const independentModules = Array.from(this.modules.keys())
            .filter(name => {
                const module = this.modules.get(name);
                return module && module.dependencies.length === 0;
            })
            .sort((a, b) => {
                const modA = this.modules.get(a);
                const modB = this.modules.get(b);
                return (modA?.priority || 0) - (modB?.priority || 0);
            });
        
        for (const moduleName of independentModules) {
            if (!visited.has(moduleName)) {
                visit(moduleName);
            }
        }
        
        // Then visit remaining modules
        for (const moduleName of this.modules.keys()) {
            if (!visited.has(moduleName)) {
                visit(moduleName);
            }
        }
        
        return order.reverse();
    }
    
    static validateDependencies() {
        const errors = [];
        const warnings = [];
        
        for (const [name, module] of this.modules) {
            // Check required dependencies exist
            for (const depName of module.dependencies) {
                if (!this.modules.has(depName)) {
                    errors.push(`Module ${name}: Required dependency ${depName} not registered`);
                }
            }
            
            // Check conflicts
            for (const conflictName of module.conflicts) {
                const conflictModule = this.modules.get(conflictName);
                if (conflictModule && conflictModule.state === ModuleState.LOADED) {
                    errors.push(`Module ${name} conflicts with loaded module ${conflictName}`);
                }
            }
            
            // Check for unused dependencies
            if (module.state === ModuleState.LOADED) {
                for (const depName of module.dependencies) {
                    const depModule = this.modules.get(depName);
                    if (depModule && depModule._dependents.size === 1 && 
                        depModule._dependents.has(name)) {
                        warnings.push(`Module ${name} may have unused dependency: ${depName}`);
                    }
                }
            }
        }
        
        // Check circular dependencies
        const circular = this.findCircularDependencies();
        if (circular.length > 0) {
            errors.push(`Circular dependencies detected: ${circular.map(c => c.join(' -> ')).join('; ')}`);
        }
        
        return {
            valid: errors.length === 0,
            errors,
            warnings,
            circularDependencies: circular
        };
    }
    
    // ============ UTILITY METHODS ============
    
    static getAllModules() {
        return Array.from(this.modules.values());
    }
    
    static getModulesByCategory(category) {
        return Array.from(this.modules.values())
            .filter(m => m.category === category);
    }
    
    static getModulesByType(type) {
        return Array.from(this.modules.values())
            .filter(m => m.type === type);
    }
    
    static getLoadedModules() {
        return Array.from(this.modules.values())
            .filter(m => m.state === ModuleState.LOADED);
    }
    
    static getModuleCount() {
        return this.modules.size;
    }
    
    static getModuleInfo(name) {
        const module = this.getModule(name);
        return module ? module.getInfo() : null;
    }
    
    static getAllModuleInfo() {
        const info = {};
        for (const [name, module] of this.modules) {
            info[name] = module.getInfo();
        }
        return info;
    }
    
    static getStats() {
        const stats = {
            total: this.modules.size,
            loaded: 0,
            loading: 0,
            error: 0,
            disabled: 0,
            registered: 0,
            
            // Performance
            totalLoadTime: this.performance.totalLoadTime,
            averageLoadTime: this.performance.totalModulesLoaded > 0 ? 
                this.performance.totalLoadTime / this.performance.totalModulesLoaded : 0,
            uptime: Date.now() - this.performance.startTime,
            
            // Cache
            cacheHits: this.cache.hits,
            cacheMisses: this.cache.misses,
            cacheHitRate: this.cache.hits + this.cache.misses > 0 ? 
                this.cache.hits / (this.cache.hits + this.cache.misses) : 0,
            cacheSize: this.cache.size,
            
            // Categories
            byCategory: {},
            byType: {},
            byPriority: {}
        };
        
        // Count by state
        for (const module of this.modules.values()) {
            switch (module.state) {
                case ModuleState.LOADED: stats.loaded++; break;
                case ModuleState.LOADING: stats.loading++; break;
                case ModuleState.ERROR: stats.error++; break;
                case ModuleState.DISABLED: stats.disabled++; break;
                case ModuleState.REGISTERED: stats.registered++; break;
            }
            
            // Count by category
            if (!stats.byCategory[module.category]) {
                stats.byCategory[module.category] = 0;
            }
            stats.byCategory[module.category]++;
            
            // Count by type
            if (!stats.byType[module.type]) {
                stats.byType[module.type] = 0;
            }
            stats.byType[module.type]++;
            
            // Count by priority
            if (!stats.byPriority[module.priority]) {
                stats.byPriority[module.priority] = 0;
            }
            stats.byPriority[module.priority]++;
        }
        
        return stats;
    }
    
    static setConfig(newConfig) {
        Object.assign(this.config, newConfig);
        
        // Update cache settings
        this.cache.enabled = this.config.cacheModules;
        
        this._log('info', '⚙️ Module registry configuration updated');
    }
    
    static reset() {
        // Unload all modules
        const unloadPromises = [];
        for (const module of this.modules.values()) {
            if (module.state === ModuleState.LOADED) {
                unloadPromises.push(module.unload(true).catch(() => {}));
            }
        }
        
        // Wait for unloads to complete
        Promise.allSettled(unloadPromises).then(() => {
            // Clear registry
            this.modules.clear();
            this.bundles.clear();
            this.aliases.clear();
            this.clearCache();
            
            // Reset performance stats
            this.performance = {
                totalLoadTime: 0,
                totalModulesLoaded: 0,
                peakMemoryUsage: 0,
                startTime: Date.now()
            };
            
            // Clear hooks
            for (const hookType in this.hooks) {
                this.hooks[hookType].clear();
            }
            
            this._log('info', '🔄 Module registry reset');
        });
    }
    
    // ============ PERFORMANCE MONITORING ============
    
    static _monitorPerformance() {
        // Track memory usage (simulated)
        const totalMemory = Array.from(this.modules.values())
            .reduce((sum, module) => sum + module.memoryUsage, 0);
        
        this.performance.peakMemoryUsage = Math.max(
            this.performance.peakMemoryUsage,
            totalMemory
        );
        
        // Log performance stats periodically
        if (this.config.logLevel === 'debug') {
            const stats = this.getStats();
            this._log('debug', `Performance: ${stats.loaded} modules loaded, ` +
                `Cache hit rate: ${(stats.cacheHitRate * 100).toFixed(1)}%, ` +
                `Avg load time: ${stats.averageLoadTime.toFixed(2)}ms`);
        }
    }
    
    // ============ PRIVATE HELPERS ============
    
    static _log(level, message, data = null) {
        const currentLevel = LogLevelValues[this.config.logLevel] || LogLevelValues.info;
        const messageLevel = LogLevelValues[level] || LogLevelValues.info;
        
        if (messageLevel >= currentLevel) {
            const timestamp = new Date().toISOString().substr(11, 8);
            const prefix = `[${timestamp}] [ModuleRegistry]`;
            
            const logMessage = data ? `${message} ${JSON.stringify(data, null, 2)}` : message;
            
            switch (level) {
                case 'debug':
                    console.debug(`${prefix} 🔍 ${logMessage}`);
                    break;
                case 'info':
                    console.log(`${prefix} ℹ️ ${logMessage}`);
                    break;
                case 'warn':
                    console.warn(`${prefix} ⚠️ ${logMessage}`);
                    break;
                case 'error':
                    console.error(`${prefix} ❌ ${logMessage}`);
                    break;
            }
        }
    }
}

// Auto-initialize
ModuleRegistry.initialize();
