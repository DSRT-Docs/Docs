// src/core/Engine.ts
import { Renderer } from '../graphics/Renderer';
import { Shader } from '../webgl/Shader';
import { VertexBuffer } from '../webgl/Buffer';
import { IndexBuffer } from '../webgl/IndexBuffer';
import { PerspectiveCamera } from '../graphics/Camera';

export class GraphicsEngine {
  private renderer: Renderer;
  private camera: PerspectiveCamera;
  private shader: Shader;
  private isRunning: boolean = false;
  private lastTime: number = 0;

  constructor(private canvas: HTMLCanvasElement) {
    this.renderer = new Renderer(canvas);
    this.camera = new PerspectiveCamera(60, canvas.width / canvas.height);
    
    // Default shader
    this.shader = new Shader(
      this.renderer.gl,
      `#version 300 es
       layout(location = 0) in vec3 aPosition;
       uniform mat4 uViewProjection;
       
       void main() {
         gl_Position = uViewProjection * vec4(aPosition, 1.0);
       }`,
      `#version 300 es
       precision highp float;
       out vec4 fragColor;
       
       void main() {
         fragColor = vec4(1.0, 0.5, 0.2, 1.0);
       }`
    );
  }

  async initialize(): Promise<void> {
    // Load assets, setup scene
    this.setupEventListeners();
    this.resize();
  }

  private setupEventListeners(): void {
    window.addEventListener('resize', () => this.resize());
  }

  resize(): void {
    const width = this.canvas.clientWidth;
    const height = this.canvas.clientHeight;
    this.renderer.resize(width, height);
    this.camera.projectionMatrix = Matrix4.perspective(60, width / height, 0.1, 1000);
  }

  start(): void {
    this.isRunning = true;
    this.lastTime = performance.now();
    this.gameLoop();
  }

  stop(): void {
    this.isRunning = false;
  }

  private gameLoop(): void {
    if (!this.isRunning) return;

    const currentTime = performance.now();
    const deltaTime = (currentTime - this.lastTime) / 1000;
    this.lastTime = currentTime;

    this.update(deltaTime);
    this.render();

    requestAnimationFrame(() => this.gameLoop());
  }

  private update(deltaTime: number): void {
    // Update game logic here
    // this.camera.position.x += deltaTime * 0.1;
    this.camera.updateViewMatrix();
  }

  private render(): void {
    this.renderer.beginFrame([0.1, 0.1, 0.1, 1.0]);
    
    this.renderer.setShader(this.shader);
    this.shader.setUniformMatrix4fv('uViewProjection', this.camera.getViewProjectionMatrix());
    
    // Render objects here
    // this.renderer.drawMesh(vertexBuffer, indexBuffer);
    
    this.renderer.endFrame();
  }

  destroy(): void {
    this.stop();
    // Cleanup all resources
  }
}
