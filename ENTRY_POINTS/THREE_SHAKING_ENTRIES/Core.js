// Core objects
export { Object3D, Scene, Camera, Mesh, Group } from '../INDEX_PER_MODULE/CORE_ENGINE/objects.index.js';

// Named exports untuk tree shaking
export { default as Object3D } from '../../src/CORE_ENGINE/OBJECT_SYSTEM/Object3D.js';
export { default as Scene } from '../../src/CORE_ENGINE/SCENE_SYSTEM/Scene.js';
export { default as Camera } from '../../src/CORE_ENGINE/CAMERA_SYSTEM/Camera.js';
export { default as PerspectiveCamera } from '../../src/CORE_ENGINE/CAMERA_SYSTEM/PerspectiveCamera.js';
export { default as OrthographicCamera } from '../../src/CORE_ENGINE/CAMERA_SYSTEM/OrthographicCamera.js';
export { default as Mesh } from '../../src/CORE_ENGINE/RENDERABLE_OBJECTS/Mesh.js';
export { default as Group } from '../../src/CORE_ENGINE/OBJECT_SYSTEM/Group.js';
export { default as Transform } from '../../src/CORE_ENGINE/OBJECT_SYSTEM/Transform.js';
export { default as BufferGeometry } from '../../src/CORE_ENGINE/GEOMETRY_SYSTEM/BufferGeometry.js';
export { default as Material } from '../../src/CORE_ENGINE/MATERIAL_SYSTEM/Material.js';
export { default as EventDispatcher } from '../../src/CORE_ENGINE/UTILITIES_SYSTEM/EventDispatcher.js';
export { default as Raycaster } from '../../src/CORE_ENGINE/UTILITIES_SYSTEM/Raycaster.js';
export { default as Clock } from '../../src/CORE_ENGINE/UTILITIES_SYSTEM/Clock.js';
