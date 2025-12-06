// src/graphics/Renderer.ts
import { WebGLContext } from '../webgl/WebGLContext';
import { Shader } from '../webgl/Shader';
import { VertexBuffer } from '../webgl/Buffer';
import { IndexBuffer } from '../webgl/IndexBuffer';

export class Renderer {
  private glContext: WebGLContext;
  private currentShader: Shader | null = null;

  constructor(canvas: HTMLCanvasElement) {
    this.glContext = new WebGLContext(canvas);
  }

  beginFrame(clearColor: [number, number, number, number] = [0, 0, 0, 1]): void {
    this.glContext.clear(clearColor);
  }

  endFrame(): void {
    // Swap buffers (handled automatically by browser)
  }

  setShader(shader: Shader): void {
    shader.use();
    this.currentShader = shader;
  }

  drawMesh(
    vertexBuffer: VertexBuffer,
    indexBuffer: IndexBuffer,
    vertexSize: number = 3, // x, y, z
    primitiveType: number = this.glContext.gl.TRIANGLES
  ): void {
    const gl = this.glContext.gl;

    vertexBuffer.bind();
    indexBuffer.bind();

    // Set up vertex attributes (simplified - in practice, use VAO)
    gl.vertexAttribPointer(0, vertexSize, gl.FLOAT, false, 0, 0);
    gl.enableVertexAttribArray(0);

    gl.drawElements(
      primitiveType,
      indexBuffer.getCount(),
      gl.UNSIGNED_SHORT,
      0
    );

    gl.disableVertexAttribArray(0);
    vertexBuffer.unbind();
    indexBuffer.unbind();
  }

  drawArrays(
    vertexBuffer: VertexBuffer,
    vertexCount: number,
    primitiveType: number = this.glContext.gl.TRIANGLES
  ): void {
    const gl = this.glContext.gl;

    vertexBuffer.bind();
    
    gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0);
    gl.enableVertexAttribArray(0);

    gl.drawArrays(primitiveType, 0, vertexCount);

    gl.disableVertexAttribArray(0);
    vertexBuffer.unbind();
  }

  resize(width: number, height: number): void {
    this.glContext.resize(width, height);
  }

  get gl(): WebGL2RenderingContext {
    return this.glContext.gl;
  }

  destroy(): void {
    // Cleanup resources
  }
}
