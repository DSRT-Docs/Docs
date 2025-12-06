// Core Engine
export { GraphicsEngine } from './core/Engine';
export { Application } from './core/Application';
export { Time } from './core/Time';

// Math Library
export { Vector2, Vector3, Vector4 } from './math/Vector';
export { Matrix3, Matrix4 } from './math/Matrix';
export { Quaternion } from './math/Quaternion';

// WebGL Abstractions
export { WebGLContext } from './webgl/WebGLContext';
export { Shader } from './webgl/Shader';
export { VertexBuffer, VertexArray } from './webgl/Buffer';
export { IndexBuffer } from './webgl/IndexBuffer';
export { Texture } from './webgl/Texture';
export { FrameBuffer } from './webgl/FrameBuffer';

// Graphics Components
export { Renderer } from './graphics/Renderer';
export { Camera, PerspectiveCamera, OrthographicCamera } from './graphics/Camera';
export { Mesh } from './graphics/Mesh';
export { Material } from './graphics/Material';
export { Geometry } from './graphics/Geometry';

// Utilities
export { Logger } from './utils/Logger';
export { AssetLoader } from './utils/AssetLoader';
export { EventEmitter } from './utils/EventEmitter';

// Factory functions and constants
export * from './constants';

// Main initialization function
export async function createEngine(canvas: HTMLCanvasElement): Promise<GraphicsEngine> {
  const engine = new GraphicsEngine(canvas);
  await engine.initialize();
  return engine;
}

// Version info
export const VERSION = '0.1.0';
export const AUTHOR = 'Your Name';
