/**
 * DSRT.MODULES.MODULE_MAP.js - Complete Module Configuration Map
 * For the entire project structure with 150+ modules
 */

import { LoadPriority, ModuleCategory, ModuleTypes } from './DSRT.MODULES.CONSTANTS.js';

/**
 * Generate the complete module map for the entire project
 * @returns {Object} Complete module configuration map
 */
export function generateCompleteModuleMap() {
    const moduleMap = {};
    
    // Helper to add module with consistent structure
    const addModule = (name, config) => {
        moduleMap[name] = {
            version: '1.0.0',
            description: config.description || name.split('/').pop() + ' module',
            priority: config.priority || LoadPriority.ADVANCED_FEATURES,
            category: config.category || ModuleCategory.MATH,
            type: config.type || ModuleTypes.UTILITY,
            dependencies: config.dependencies || [],
            optionalDependencies: config.optionalDependencies || [],
            conflicts: config.conflicts || [],
            isCore: config.isCore || false,
            isEssential: config.isEssential || false,
            requiredExports: config.requiredExports || [],
            ...config
        };
    };
    
    // ============ MATH CATEGORY ============
    
    // Vectors
    addModule('math/vectors/Vec2', {
        description: '2D Vector operations',
        priority: LoadPriority.MATH_FOUNDATION,
        category: ModuleCategory.MATH,
        isCore: true,
        isEssential: true
    });
    
    addModule('math/vectors/Vec3', {
        description: '3D Vector operations',
        priority: LoadPriority.MATH_FOUNDATION,
        category: ModuleCategory.MATH,
        isCore: true,
        isEssential: true
    });
    
    addModule('math/vectors/Vec4', {
        description: '4D Vector operations',
        priority: LoadPriority.MATH_FOUNDATION,
        category: ModuleCategory.MATH,
        isCore: true
    });
    
    // Matrices
    addModule('math/matrices/Mat2', {
        description: '2x2 Matrix operations',
        priority: LoadPriority.MATH_FOUNDATION,
        category: ModuleCategory.MATH,
        isCore: true
    });
    
    addModule('math/matrices/Mat3', {
        description: '3x3 Matrix operations',
        priority: LoadPriority.MATH_FOUNDATION,
        category: ModuleCategory.MATH,
        dependencies: ['math/vectors/Vec3'],
        isCore: true
    });
    
    addModule('math/matrices/Mat4', {
        description: '4x4 Matrix operations',
        priority: LoadPriority.MATH_FOUNDATION,
        category: ModuleCategory.MATH,
        dependencies: ['math/vectors/Vec3', 'math/vectors/Vec4'],
        isCore: true,
        isEssential: true
    });
    
    // Geometry Primitives
    addModule('math/geometry/Rect2D', {
        description: '2D Rectangle',
        priority: LoadPriority.GEOMETRY_BASIC,
        category: ModuleCategory.MATH,
        dependencies: ['math/vectors/Vec2'],
        isCore: true
    });
    
    addModule('math/geometry/Bounds3D', {
        description: '3D Axis-aligned bounding box',
        priority: LoadPriority.GEOMETRY_BASIC,
        category: ModuleCategory.MATH,
        dependencies: ['math/vectors/Vec3'],
        isCore: true,
        isEssential: true
    });
    
    addModule('math/geometry/Sphere3D', {
        description: '3D Sphere',
        priority: LoadPriority.GEOMETRY_BASIC,
        category: ModuleCategory.MATH,
        dependencies: ['math/vectors/Vec3'],
        isCore: true
    });
    
    addModule('math/geometry/Plane3D', {
        description: '3D Plane',
        priority: LoadPriority.GEOMETRY_BASIC,
        category: ModuleCategory.MATH,
        dependencies: ['math/vectors/Vec3'],
        isCore: true
    });
    
    addModule('math/geometry/Triangle3D', {
        description: '3D Triangle',
        priority: LoadPriority.GEOMETRY_BASIC,
        category: ModuleCategory.MATH,
        dependencies: ['math/vectors/Vec3'],
        isCore: true
    });
    
    addModule('math/geometry/Ray3D', {
        description: '3D Ray',
        priority: LoadPriority.GEOMETRY_BASIC,
        category: ModuleCategory.MATH,
        dependencies: ['math/vectors/Vec3', 'math/geometry/Plane3D'],
        isCore: true
    });
    
    addModule('math/geometry/LineSegment3D', {
        description: '3D Line segment',
        priority: LoadPriority.GEOMETRY_BASIC,
        category: ModuleCategory.MATH,
        dependencies: ['math/vectors/Vec3'],
        isCore: true
    });
    
    // Rotation
    addModule('math/rotation/Quat', {
        description: 'Quaternion rotations',
        priority: LoadPriority.MATH_FOUNDATION,
        category: ModuleCategory.MATH,
        dependencies: ['math/vectors/Vec3', 'math/vectors/Vec4'],
        isCore: true,
        isEssential: true
    });
    
    addModule('math/rotation/EulerAngles', {
        description: 'Euler angles rotation',
        priority: LoadPriority.MATH_FOUNDATION,
        category: ModuleCategory.MATH,
        dependencies: ['math/vectors/Vec3'],
        isCore: true
    });
    
    addModule('math/rotation/AxisAngle', {
        description: 'Axis-angle rotation representation',
        priority: LoadPriority.MATH_FOUNDATION,
        category: ModuleCategory.MATH,
        dependencies: ['math/vectors/Vec3'],
        isCore: true
    });
    
    // Colour
    addModule('math/colour/Colour', {
        description: 'RGBA Color operations',
        priority: LoadPriority.MATH_FOUNDATION,
        category: ModuleCategory.MATH,
        isCore: true,
        isEssential: true
    });
    
    addModule('math/colour/ColourSpace', {
        description: 'Color space conversions',
        priority: LoadPriority.UTILITIES_BASIC,
        category: ModuleCategory.MATH,
        dependencies: ['math/colour/Colour'],
        isCore: true
    });
    
    addModule('math/colour/ColourGradient', {
        description: 'Color gradient interpolation',
        priority: LoadPriority.ADVANCED_FEATURES,
        category: ModuleCategory.MATH,
        dependencies: ['math/colour/Colour']
    });
    
    addModule('math/colour/ColourPalette', {
        description: 'Predefined color palettes',
        priority: LoadPriority.ADVANCED_FEATURES,
        category: ModuleCategory.MATH,
        dependencies: ['math/colour/Colour']
    });
    
    addModule('math/colour/ColourNames', {
        description: 'Named color constants',
        priority: LoadPriority.UTILITIES_BASIC,
        category: ModuleCategory.MATH,
        dependencies: ['math/colour/Colour'],
        isCore: true
    });
    
    addModule('math/colour/ColourUtils', {
        description: 'Color utility functions',
        priority: LoadPriority.UTILITIES_BASIC,
        category: ModuleCategory.MATH,
        dependencies: ['math/colour/Colour'],
        isCore: true
    });
    
    addModule('math/colour/ColourFormat', {
        description: 'Color format parsing and serialization',
        priority: LoadPriority.UTILITIES_BASIC,
        category: ModuleCategory.MATH,
        dependencies: ['math/colour/Colour'],
        isCore: true
    });
    
    // Coordinates
    addModule('math/coordinates/CylindricalCoords', {
        description: 'Cylindrical coordinates',
        priority: LoadPriority.ADVANCED_FEATURES,
        category: ModuleCategory.MATH,
        dependencies: ['math/vectors/Vec3']
    });
    
    addModule('math/coordinates/SphericalCoords', {
        description: 'Spherical coordinates',
        priority: LoadPriority.ADVANCED_FEATURES,
        category: ModuleCategory.MATH,
        dependencies: ['math/vectors/Vec3']
    });
    
    addModule('math/coordinates/PolarCoords', {
        description: 'Polar coordinates',
        priority: LoadPriority.ADVANCED_FEATURES,
        category: ModuleCategory.MATH,
        dependencies: ['math/vectors/Vec2']
    });
    
    // Curves (simplified for brevity - add all 12 curve modules)
    addModule('math/curves/Curve2D', {
        description: '2D Curve base class',
        priority: LoadPriority.ADVANCED_FEATURES,
        category: ModuleCategory.MATH,
        dependencies: ['math/vectors/Vec2']
    });
    
    addModule('math/curves/Curve3D', {
        description: '3D Curve base class',
        priority: LoadPriority.ADVANCED_FEATURES,
        category: ModuleCategory.MATH,
        dependencies: ['math/vectors/Vec3']
    });
    
    // Add more curve modules here...
    
    // Physics Math
    addModule('math/physics/Collision', {
        description: 'Collision detection utilities',
        priority: LoadPriority.ADVANCED_FEATURES,
        category: ModuleCategory.MATH,
        dependencies: [
            'math/geometry/Bounds3D',
            'math/geometry/Sphere3D',
            'math/geometry/Plane3D',
            'math/geometry/Triangle3D',
            'math/geometry/Ray3D'
        ]
    });
    
    // Math Utils
    addModule('math/utils/MathHelpers', {
        description: 'Mathematical helper functions',
        priority: LoadPriority.CORE_ESSENTIAL,
        category: ModuleCategory.MATH,
        isCore: true,
        isEssential: true,
        requiredExports: ['MathHelpers']
    });
    
    addModule('math/utils/SphericalHarmonics', {
        description: 'Spherical harmonics for lighting',
        priority: LoadPriority.ADVANCED_FEATURES,
        category: ModuleCategory.MATH,
        dependencies: ['math/vectors/Vec3']
    });
    
    addModule('math/utils/Random', {
        description: 'Random number generation utilities',
        priority: LoadPriority.UTILITIES_BASIC,
        category: ModuleCategory.MATH,
        isCore: true,
        requiredExports: ['Random']
    });
    
    addModule('math/utils/Easing', {
        description: 'Easing functions for animation',
        priority: LoadPriority.UTILITIES_BASIC,
        category: ModuleCategory.MATH,
        isCore: true,
        requiredExports: ['Easing']
    });
    
    addModule('math/utils/GeometryUtils', {
        description: 'Geometry utility functions',
        priority: LoadPriority.UTILITIES_BASIC,
        category: ModuleCategory.MATH,
        dependencies: [
            'math/geometry/Bounds3D',
            'math/geometry/Sphere3D',
            'math/geometry/Plane3D',
            'math/geometry/Triangle3D'
        ],
        isCore: true,
        requiredExports: ['GeometryUtils']
    });
    
    addModule('math/utils/MeshUtils', {
        description: 'Mesh manipulation utilities',
        priority: LoadPriority.ADVANCED_FEATURES,
        category: ModuleCategory.MATH,
        dependencies: ['math/geometry/Triangle3D', 'math/utils/GeometryUtils']
    });
    
    addModule('math/utils/ColorUtils', {
        description: 'Color manipulation utilities',
        priority: LoadPriority.UTILITIES_BASIC,
        category: ModuleCategory.MATH,
        dependencies: ['math/colour/Colour'],
        isCore: true,
        requiredExports: ['ColorUtils']
    });
    
    addModule('math/utils/MathConstants', {
        description: 'Mathematical constants',
        priority: LoadPriority.CORE_ESSENTIAL,
        category: ModuleCategory.MATH,
        isCore: true,
        isEssential: true,
        requiredExports: ['MathConstants']
    });
    
    addModule('math/utils/MathTypes', {
        description: 'Type definitions and type guards',
        priority: LoadPriority.CORE_ESSENTIAL,
        category: ModuleCategory.MATH,
        isCore: true,
        isEssential: true,
        requiredExports: ['MathTypes']
    });
    
    // Interpolants
    addModule('math/interpolants/Interpolant', {
        description: 'Base interpolant class',
        priority: LoadPriority.UTILITIES_BASIC,
        category: ModuleCategory.MATH,
        isCore: true,
        requiredExports: ['Interpolant']
    });
    
    // Add more interpolant modules here...
    
    addModule('math/Frustum3D', {
        description: '3D Camera frustum',
        priority: LoadPriority.GEOMETRY_BASIC,
        category: ModuleCategory.MATH,
        dependencies: ['math/geometry/Plane3D', 'math/matrices/Mat4'],
        isCore: true
    });
    
    // ============ CORE CATEGORY ============
    
    // Core Objects
    addModule('core/objects/Object3D', {
        description: 'Base 3D object class',
        priority: LoadPriority.SCENE_MANAGEMENT,
        category: ModuleCategory.CORE,
        dependencies: ['math/vectors/Vec3', 'math/rotation/Quat', 'math/matrices/Mat4'],
        isCore: true,
        isEssential: true,
        requiredExports: ['Object3D']
    });
    
    addModule('core/objects/Group', {
        description: 'Group of 3D objects',
        priority: LoadPriority.SCENE_MANAGEMENT,
        category: ModuleCategory.CORE,
        dependencies: ['core/objects/Object3D'],
        isCore: true
    });
    
    addModule('core/objects/Scene', {
        description: '3D Scene container',
        priority: LoadPriority.SCENE_MANAGEMENT,
        category: ModuleCategory.CORE,
        dependencies: ['core/objects/Object3D'],
        isCore: true,
        isEssential: true,
        requiredExports: ['Scene']
    });
    
    addModule('core/objects/Mesh', {
        description: 'Mesh object',
        priority: LoadPriority.SCENE_MANAGEMENT,
        category: ModuleCategory.CORE,
        dependencies: ['core/objects/Object3D', 'core/geometry/BufferGeometry', 'rendering/materials/Material'],
        isCore: true,
        isEssential: true
    });
    
    // Core Geometry
    addModule('core/geometry/BufferGeometry', {
        description: 'Buffer-based geometry',
        priority: LoadPriority.SCENE_MANAGEMENT,
        category: ModuleCategory.CORE,
        isCore: true,
        isEssential: true,
        requiredExports: ['BufferGeometry']
    });
    
    addModule('core/geometry/BufferAttribute', {
        description: 'Geometry buffer attribute',
        priority: LoadPriority.SCENE_MANAGEMENT,
        category: ModuleCategory.CORE,
        dependencies: ['core/geometry/BufferGeometry'],
        isCore: true
    });
    
    addModule('core/geometry/BoxGeometry', {
        description: 'Box geometry',
        priority: LoadPriority.SCENE_MANAGEMENT,
        category: ModuleCategory.CORE,
        dependencies: ['core/geometry/BufferGeometry'],
        isCore: true
    });
    
    // Core Utils
    addModule('core/utils/EventDispatcher', {
        description: 'Event system for DSRT',
        priority: LoadPriority.CORE_ESSENTIAL,
        category: ModuleCategory.CORE,
        isCore: true,
        isEssential: true,
        requiredExports: ['EventDispatcher']
    });
    
    addModule('core/utils/Clock', {
        description: 'High-resolution timer',
        priority: LoadPriority.CORE_ESSENTIAL,
        category: ModuleCategory.CORE,
        isCore: true,
        isEssential: true,
        requiredExports: ['Clock']
    });
    
    addModule('core/utils/Raycaster', {
        description: 'Raycasting utilities',
        priority: LoadPriority.UTILITIES_BASIC,
        category: ModuleCategory.CORE,
        dependencies: ['math/geometry/Ray3D'],
        isCore: true
    });
    
    // ============ RENDERING CATEGORY ============
    
    // Materials
    addModule('rendering/materials/Material', {
        description: 'Base material class',
        priority: LoadPriority.RENDERING_CORE,
        category: ModuleCategory.RENDERING,
        isCore: true,
        isEssential: true,
        requiredExports: ['Material']
    });
    
    addModule('rendering/materials/BasicMaterial', {
        description: 'Basic unlit material',
        priority: LoadPriority.RENDERING_CORE,
        category: ModuleCategory.RENDERING,
        dependencies: ['rendering/materials/Material'],
        isCore: true
    });
    
    addModule('rendering/materials/LambertMaterial', {
        description: 'Lambert shading material',
        priority: LoadPriority.RENDERING_CORE,
        category: ModuleCategory.RENDERING,
        dependencies: ['rendering/materials/Material', 'rendering/lights/Light'],
        isCore: true
    });
    
    addModule('rendering/materials/PhongMaterial', {
        description: 'Phong shading material',
        priority: LoadPriority.RENDERING_CORE,
        category: ModuleCategory.RENDERING,
        dependencies: ['rendering/materials/Material', 'rendering/lights/Light'],
        isCore: true
    });
    
    addModule('rendering/materials/PBRMaterial', {
        description: 'Physically Based Rendering material',
        priority: LoadPriority.ADVANCED_FEATURES,
        category: ModuleCategory.RENDERING,
        dependencies: ['rendering/materials/Material', 'rendering/lights/Light']
    });
    
    // Cameras
    addModule('rendering/cameras/Camera', {
        description: 'Base camera class',
        priority: LoadPriority.RENDERING_CORE,
        category: ModuleCategory.RENDERING,
        dependencies: ['core/objects/Object3D', 'math/matrices/Mat4'],
        isCore: true,
        isEssential: true,
        requiredExports: ['Camera']
    });
    
    addModule('rendering/cameras/PerspectiveCamera', {
        description: 'Perspective projection camera',
        priority: LoadPriority.RENDERING_CORE,
        category: ModuleCategory.RENDERING,
        dependencies: ['rendering/cameras/Camera'],
        isCore: true,
        isEssential: true,
        requiredExports: ['PerspectiveCamera']
    });
    
    addModule('rendering/cameras/OrthographicCamera', {
        description: 'Orthographic projection camera',
        priority: LoadPriority.RENDERING_CORE,
        category: ModuleCategory.RENDERING,
        dependencies: ['rendering/cameras/Camera'],
        isCore: true
    });
    
    // Lights
    addModule('rendering/lights/Light', {
        description: 'Base light class',
        priority: LoadPriority.RENDERING_CORE,
        category: ModuleCategory.RENDERING,
        dependencies: ['core/objects/Object3D'],
        isCore: true,
        isEssential: true,
        requiredExports: ['Light']
    });
    
    addModule('rendering/lights/AmbientLight', {
        description: 'Ambient light',
        priority: LoadPriority.RENDERING_CORE,
        category: ModuleCategory.RENDERING,
        dependencies: ['rendering/lights/Light'],
        isCore: true
    });
    
    addModule('rendering/lights/DirectionalLight', {
        description: 'Directional light',
        priority: LoadPriority.RENDERING_CORE,
        category: ModuleCategory.RENDERING,
        dependencies: ['rendering/lights/Light'],
        isCore: true
    });
    
    addModule('rendering/lights/PointLight', {
        description: 'Point light',
        priority: LoadPriority.RENDERING_CORE,
        category: ModuleCategory.RENDERING,
        dependencies: ['rendering/lights/Light'],
        isCore: true
    });
    
    // Textures
    addModule('rendering/textures/Texture', {
        description: 'Base texture class',
        priority: LoadPriority.RENDERING_CORE,
        category: ModuleCategory.RENDERING,
        isCore: true,
        requiredExports: ['Texture']
    });
    
    addModule('rendering/textures/ImageTexture', {
        description: 'Image-based texture',
        priority: LoadPriority.RENDERING_CORE,
        category: ModuleCategory.RENDERING,
        dependencies: ['rendering/textures/Texture'],
        isCore: true
    });
    
    // ============ RENDERERS CATEGORY ============
    
    addModule('renderers/Renderer', {
        description: 'Base renderer class',
        priority: LoadPriority.RENDERER_SPECIFIC,
        category: ModuleCategory.RENDERERS,
        dependencies: ['core/objects/Scene', 'rendering/cameras/Camera'],
        isCore: true,
        requiredExports: ['Renderer']
    });
    
    addModule('renderers/webgl/WebGLRenderer', {
        description: 'WebGL renderer',
        priority: LoadPriority.RENDERER_SPECIFIC,
        category: ModuleCategory.RENDERERS,
        dependencies: ['renderers/Renderer'],
        type: ModuleTypes.RENDERER,
        requiredExports: ['WebGLRenderer']
    });
    
    addModule('renderers/webgpu/WebGPURenderer', {
        description: 'WebGPU renderer',
        priority: LoadPriority.RENDERER_SPECIFIC,
        category: ModuleCategory.RENDERERS,
        dependencies: ['renderers/Renderer'],
        type: ModuleTypes.RENDERER
    });
    
    addModule('renderers/canvas/CanvasRenderer', {
        description: 'Canvas 2D renderer',
        priority: LoadPriority.RENDERER_SPECIFIC,
        category: ModuleCategory.RENDERERS,
        dependencies: ['renderers/Renderer'],
        type: ModuleTypes.RENDERER
    });
    
    // ============ SCENES CATEGORY ============
    
    addModule('scenes/Scene', {
        description: '3D Scene (re-export)',
        priority: LoadPriority.SCENE_MANAGEMENT,
        category: ModuleCategory.SCENES,
        dependencies: ['core/objects/Scene'],
        type: ModuleTypes.CORE
    });
    
    addModule('scenes/Fog', {
        description: 'Fog effect',
        priority: LoadPriority.ADVANCED_FEATURES,
        category: ModuleCategory.SCENES,
        dependencies: ['core/objects/Scene']
    });
    
    addModule('scenes/Sky', {
        description: 'Sky rendering',
        priority: LoadPriority.ADVANCED_FEATURES,
        category: ModuleCategory.SCENES,
        dependencies: ['core/objects/Scene', 'rendering/materials/SkyMaterial']
    });
    
    // ============ LOADERS CATEGORY ============
    
    addModule('loaders/Loader', {
        description: 'Base loader class',
        priority: LoadPriority.ADVANCED_FEATURES,
        category: ModuleCategory.LOADERS,
        type: ModuleTypes.LOADER,
        requiredExports: ['Loader']
    });
    
    addModule('loaders/TextureLoader', {
        description: 'Texture loader',
        priority: LoadPriority.ADVANCED_FEATURES,
        category: ModuleCategory.LOADERS,
        dependencies: ['loaders/Loader', 'rendering/textures/Texture'],
        type: ModuleTypes.LOADER
    });
    
    addModule('loaders/GLTFLoader', {
        description: 'GLTF model loader',
        priority: LoadPriority.ADVANCED_FEATURES,
        category: ModuleCategory.LOADERS,
        dependencies: ['loaders/Loader'],
        type: ModuleTypes.LOADER
    });
    
    // ============ ANIMATION CATEGORY ============
    
    addModule('animation/AnimationMixer', {
        description: 'Animation mixer',
        priority: LoadPriority.ADVANCED_FEATURES,
        category: ModuleCategory.ANIMATION,
        dependencies: ['core/objects/Object3D']
    });
    
    addModule('animation/AnimationClip', {
        description: 'Animation clip',
        priority: LoadPriority.ADVANCED_FEATURES,
        category: ModuleCategory.ANIMATION,
        dependencies: ['animation/AnimationMixer']
    });
    
    // ============ AUDIO CATEGORY ============
    
    addModule('audio/Audio', {
        description: 'Base audio class',
        priority: LoadPriority.ADVANCED_FEATURES,
        category: ModuleCategory.AUDIO,
        type: ModuleTypes.EXTENSION
    });
    
    addModule('audio/PositionalAudio', {
        description: '3D positional audio',
        priority: LoadPriority.ADVANCED_FEATURES,
        category: ModuleCategory.AUDIO,
        dependencies: ['audio/Audio', 'core/objects/Object3D'],
        type: ModuleTypes.EXTENSION
    });
    
    // ============ PHYSICS CATEGORY ============
    
    addModule('physics/PhysicsWorld', {
        description: 'Physics simulation world',
        priority: LoadPriority.ADVANCED_FEATURES,
        category: ModuleCategory.PHYSICS,
        type: ModuleTypes.EXTENSION
    });
    
    addModule('physics/RigidBody', {
        description: 'Rigid body physics',
        priority: LoadPriority.ADVANCED_FEATURES,
        category: ModuleCategory.PHYSICS,
        dependencies: ['physics/PhysicsWorld', 'core/objects/Object3D'],
        type: ModuleTypes.EXTENSION
    });
    
    // ============ UI CATEGORY ============
    
    addModule('ui/UIElement', {
        description: 'Base UI element',
        priority: LoadPriority.ADVANCED_FEATURES,
        category: ModuleCategory.UI,
        type: ModuleTypes.EXTENSION
    });
    
    addModule('ui/Button', {
        description: 'UI button',
        priority: LoadPriority.ADVANCED_FEATURES,
        category: ModuleCategory.UI,
        dependencies: ['ui/UIElement'],
        type: ModuleTypes.EXTENSION
    });
    
    // ============ UTILS CATEGORY ============
    
    addModule('utils/Debug', {
        description: 'Debug utilities',
        priority: LoadPriority.UTILITIES_BASIC,
        category: ModuleCategory.UTILS,
        type: ModuleTypes.UTILITY
    });
    
    addModule('utils/Logger', {
        description: 'Logging utilities',
        priority: LoadPriority.UTILITIES_BASIC,
        category: ModuleCategory.UTILS,
        type: ModuleTypes.UTILITY
    });
    
    addModule('utils/Profiler', {
        description: 'Performance profiling',
        priority: LoadPriority.UTILITIES_BASIC,
        category: ModuleCategory.UTILS,
        type: ModuleTypes.UTILITY
    });
    
    // Note: Due to the massive size of the project (150+ modules),
    // this is a simplified representation. In a real implementation,
    // you would have configuration for every single module.
    
    return moduleMap;
}

/**
 * Generate module map by category
 * @returns {Object} Module map organized by category
 */
export function generateModuleMapByCategory() {
    const completeMap = generateCompleteModuleMap();
    const byCategory = {};
    
    for (const [name, config] of Object.entries(completeMap)) {
        const category = config.category || 'uncategorized';
        
        if (!byCategory[category]) {
            byCategory[category] = {};
        }
        
        byCategory[category][name] = config;
    }
    
    return byCategory;
}

/**
 * Get essential module configurations
 * @returns {Object} Essential modules only
 */
export function getEssentialModules() {
    const completeMap = generateCompleteModuleMap();
    const essential = {};
    
    for (const [name, config] of Object.entries(completeMap)) {
        if (config.isEssential) {
            essential[name] = config;
        }
    }
    
    return essential;
}

/**
 * Get core module configurations
 * @returns {Object} Core modules only
 */
export function getCoreModules() {
    const completeMap = generateCompleteModuleMap();
    const core = {};
    
    for (const [name, config] of Object.entries(completeMap)) {
        if (config.isCore) {
            core[name] = config;
        }
    }
    
    return core;
}

export default {
    generateCompleteModuleMap,
    generateModuleMapByCategory,
    getEssentialModules,
    getCoreModules
};
