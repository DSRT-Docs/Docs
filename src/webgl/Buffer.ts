// src/webgl/Buffer.ts
export class VertexBuffer {
  private buffer: WebGLBuffer;
  
  constructor(
    private gl: WebGL2RenderingContext,
    data: Float32Array,
    usage: number = gl.STATIC_DRAW
  ) {
    this.buffer = this.createBuffer(data, usage);
  }

  private createBuffer(data: Float32Array, usage: number): WebGLBuffer {
    const buffer = this.gl.createBuffer();
    if (!buffer) {
      throw new Error('Failed to create vertex buffer');
    }

    this.gl.bindBuffer(this.gl.ARRAY_BUFFER, buffer);
    this.gl.bufferData(this.gl.ARRAY_BUFFER, data, usage);
    this.gl.bindBuffer(this.gl.ARRAY_BUFFER, null);

    return buffer;
  }

  bind(): void {
    this.gl.bindBuffer(this.gl.ARRAY_BUFFER, this.buffer);
  }

  unbind(): void {
    this.gl.bindBuffer(this.gl.ARRAY_BUFFER, null);
  }

  updateData(data: Float32Array, offset: number = 0): void {
    this.bind();
    this.gl.bufferSubData(this.gl.ARRAY_BUFFER, offset, data);
    this.unbind();
  }

  destroy(): void {
    this.gl.deleteBuffer(this.buffer);
  }
}
