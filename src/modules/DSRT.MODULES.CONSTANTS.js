/**
 * DSRT.MODULES.CONSTANTS.js - Constants for Module Management System
 * Updated for comprehensive project structure
 */

// ==================== MODULE CATEGORIES ====================
export const ModuleCategory = {
    MATH: 'math',
    CORE: 'core',
    RENDERING: 'rendering',
    RENDERERS: 'renderers',
    SCENES: 'scenes',
    LOADERS: 'loaders',
    ANIMATION: 'animation',
    AUDIO: 'audio',
    PHYSICS: 'physics',
    UI: 'ui',
    UTILS: 'utils'
};

// ==================== MODULE STATES ====================
export const ModuleState = {
    UNREGISTERED: 0,
    REGISTERED: 1,
    LOADING: 2,
    LOADED: 3,
    ERROR: 4,
    DISABLED: 5
};

// ==================== LOAD PRIORITIES ====================
export const LoadPriority = {
    CORE_ESSENTIAL: 0,     // Must load first (Event system, Math types)
    MATH_FOUNDATION: 1,    // Core math (Vectors, Matrices, Quaternions)
    GEOMETRY_BASIC: 2,     // Basic geometry primitives
    UTILITIES_BASIC: 3,    // Basic utilities
    RENDERING_CORE: 4,     // Core rendering abstractions
    SCENE_MANAGEMENT: 5,   // Scene and object management
    RENDERER_SPECIFIC: 6,  // Renderer implementations
    ADVANCED_FEATURES: 7,  // Advanced features
    PLUGINS: 8            // Optional plugins and extensions
};

// ==================== PATH MAPPINGS ====================
export const PathMappings = {
    // Core Math
    'math/vectors': './src/core/math/vectors/',
    'math/matrices': './src/core/math/matrices/',
    'math/geometry': './src/core/math/geometry/',
    'math/coordinates': './src/core/math/coordinates/',
    'math/rotation': './src/core/math/rotation/',
    'math/colour': './src/core/math/colour/',
    'math/curves': './src/core/math/curves/',
    'math/physics': './src/core/math/physics/',
    'math/utils': './src/core/math/utils/',
    'math/interpolants': './src/core/math/interpolants/',
    'math/Frustum3D': './src/core/math/Frustum3D.js',
    
    // Core Objects
    'core/objects': './src/core/objects/',
    'core/geometry': './src/core/geometry/',
    'core/utils': './src/core/utils/',
    
    // Rendering
    'rendering/materials': './src/rendering/materials/',
    'rendering/materials/uniforms': './src/rendering/materials/uniforms/',
    'rendering/materials/shaders': './src/rendering/materials/shaders/',
    'rendering/cameras': './src/rendering/cameras/',
    'rendering/lights': './src/rendering/lights/',
    'rendering/textures': './src/rendering/textures/',
    'rendering/render-targets': './src/rendering/render-targets/',
    'rendering/post-processing': './src/rendering/post-processing/',
    'rendering/effects': './src/rendering/effects/',
    
    // Renderers
    'renderers': './src/renderers/',
    'renderers/webgl': './src/renderers/webgl/',
    'renderers/webgpu': './src/renderers/webgpu/',
    'renderers/canvas': './src/renderers/canvas/',
    'renderers/svg': './src/renderers/svg/',
    'renderers/common': './src/renderers/common/',
    'renderers/shared': './src/renderers/shared/',
    
    // Scenes
    'scenes': './src/scenes/',
    
    // Loaders
    'loaders': './src/loaders/',
    
    // Animation
    'animation': './src/animation/',
    
    // Audio
    'audio': './src/audio/',
    
    // Physics
    'physics': './src/physics/',
    
    // UI
    'ui': './src/ui/',
    
    // Utils
    'utils': './src/utils/'
};

// ==================== ESSENTIAL MODULES ====================
export const EssentialModules = [
    // Level 0: Core essentials
    'core/utils/EventDispatcher',
    'core/utils/Clock',
    'math/utils/MathConstants',
    'math/utils/MathTypes',
    'math/utils/MathHelpers',
    
    // Level 1: Foundation math
    'math/vectors/Vec2',
    'math/vectors/Vec3',
    'math/vectors/Vec4',
    'math/matrices/Mat2',
    'math/matrices/Mat3',
    'math/matrices/Mat4',
    'math/rotation/Quat',
    'math/rotation/EulerAngles',
    'math/colour/Colour',
    
    // Level 2: Basic geometry
    'math/geometry/Rect2D',
    'math/geometry/Bounds3D',
    'math/geometry/Sphere3D',
    'math/geometry/Plane3D',
    'math/geometry/Triangle3D',
    
    // Level 3: Core objects
    'core/objects/Object3D',
    'core/objects/Group',
    'core/objects/Scene',
    'core/geometry/BufferGeometry',
    'core/geometry/BufferAttribute',
    
    // Level 4: Basic rendering
    'rendering/materials/Material',
    'rendering/materials/BasicMaterial',
    'rendering/cameras/Camera',
    'rendering/cameras/PerspectiveCamera',
    'rendering/lights/Light',
    'rendering/lights/AmbientLight',
    'rendering/textures/Texture'
];

// ==================== DEFAULT CONFIG ====================
export const DefaultConfig = {
    basePath: './src/',
    autoLoadCore: true,
    lazyLoad: false,
    cacheModules: true,
    maxCacheSize: 200,
    logLevel: 'info',
    performanceTracking: true,
    enableHotReload: false,
    enablePrecompilation: false,
    bundleThreshold: 50
};

// ==================== ERROR MESSAGES ====================
export const ErrorMessages = {
    MODULE_NOT_FOUND: (name) => `Module not registered: ${name}`,
    MODULE_ERROR_STATE: (name, error) => `Module ${name} is in error state: ${error}`,
    MODULE_DISABLED: (name) => `Module ${name} is disabled`,
    DEPENDENCY_NOT_FOUND: (depName, name) => `Required dependency not found: ${depName} (for ${name})`,
    MODULE_CONFLICT: (name, conflictName) => `Module conflict: ${name} conflicts with loaded module ${conflictName}`,
    INVALID_EXPORTS: (name) => `Module ${name} must export an object`,
    MISSING_EXPORT: (name, exportName) => `Module ${name} missing required export: ${exportName}`,
    FAILED_IMPORT: (name, path, error) => `Failed to import module file: ${path} - ${error}`,
    FAILED_LOAD: (name, error) => `Failed to load module ${name}: ${error}`,
    HAS_DEPENDENTS: (name, count, names) => `Cannot unload ${name}: has ${count} dependents (${names})`,
    CIRCULAR_DEPENDENCY: (cycle) => `Circular dependency detected: ${cycle}`,
    INVALID_PATH: (name) => `Cannot determine path for module: ${name}`,
    MAX_CACHE_EXCEEDED: (size, max) => `Module cache size ${size} exceeds maximum ${max}`
};

// ==================== LOG LEVELS ====================
export const LogLevels = {
    DEBUG: 'debug',
    INFO: 'info',
    WARN: 'warn',
    ERROR: 'error',
    SILENT: 'silent'
};

export const LogLevelValues = {
    debug: 0,
    info: 1,
    warn: 2,
    error: 3,
    silent: 4
};

// ==================== PERFORMANCE CONSTANTS ====================
export const PerformanceConstants = {
    LOAD_TIMEOUT: 30000, // 30 seconds
    UNLOAD_TIMEOUT: 5000, // 5 seconds
    MEMORY_CHECK_INTERVAL: 60000, // 1 minute
    CACHE_CLEANUP_INTERVAL: 300000, // 5 minutes
    PROFILING_SAMPLE_RATE: 0.1 // 10% of module loads
};

// ==================== MODULE TYPES ====================
export const ModuleTypes = {
    CORE: 'core',
    EXTENSION: 'extension',
    PLUGIN: 'plugin',
    SHADER: 'shader',
    LOADER: 'loader',
    RENDERER: 'renderer',
    UTILITY: 'utility'
};

export default {
    ModuleCategory,
    ModuleState,
    LoadPriority,
    PathMappings,
    EssentialModules,
    DefaultConfig,
    ErrorMessages,
    LogLevels,
    LogLevelValues,
    PerformanceConstants,
    ModuleTypes
};
