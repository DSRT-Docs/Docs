// src/webgl/IndexBuffer.ts
export class IndexBuffer {
  private buffer: WebGLBuffer;
  private count: number;

  constructor(
    private gl: WebGL2RenderingContext,
    indices: Uint16Array | Uint32Array,
    usage: number = gl.STATIC_DRAW
  ) {
    this.buffer = this.createBuffer(indices, usage);
    this.count = indices.length;
  }

  private createBuffer(indices: Uint16Array | Uint32Array, usage: number): WebGLBuffer {
    const buffer = this.gl.createBuffer();
    if (!buffer) {
      throw new Error('Failed to create index buffer');
    }

    this.gl.bindBuffer(this.gl.ELEMENT_ARRAY_BUFFER, buffer);
    
    if (indices instanceof Uint16Array) {
      this.gl.bufferData(this.gl.ELEMENT_ARRAY_BUFFER, indices, usage);
    } else {
      this.gl.bufferData(this.gl.ELEMENT_ARRAY_BUFFER, indices, usage);
    }
    
    this.gl.bindBuffer(this.gl.ELEMENT_ARRAY_BUFFER, null);

    return buffer;
  }

  bind(): void {
    this.gl.bindBuffer(this.gl.ELEMENT_ARRAY_BUFFER, this.buffer);
  }

  unbind(): void {
    this.gl.bindBuffer(this.gl.ELEMENT_ARRAY_BUFFER, null);
  }

  getCount(): number {
    return this.count;
  }

  destroy(): void {
    this.gl.deleteBuffer(this.buffer);
  }
}
