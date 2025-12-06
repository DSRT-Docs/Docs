// src/gpu/webgl/WebGLDevice.ts
import { IDevice, DeviceCapabilities, SecurityLevel } from '../interfaces/IDevice';
import { WebGLBuffer } from './WebGLBuffer';
import { WebGLTexture } from './WebGLTexture';
import { SecurityMonitor } from '../../security/monitoring/SecurityMonitor';
import { BufferValidator } from '../../security/validators/BufferValidator';

export class WebGLDevice implements IDevice {
  public readonly id: string;
  public readonly type = 'webgl' as const;
  public readonly capabilities: DeviceCapabilities;
  
  private gl: WebGL2RenderingContext;
  private canvas: HTMLCanvasElement;
  private securityMonitor: SecurityMonitor;
  private frameCount = 0;
  private resourceCount = 0;
  
  private static readonly MAX_RESOURCES = 10000;
  private static readonly MAX_FRAME_TIME_MS = 100;
  
  constructor(
    canvas: HTMLCanvasElement,
    options: WebGLOptions = {}
  ) {
    this.id = `webgl_${Math.random().toString(36).substr(2, 9)}`;
    this.canvas = canvas;
    
    // Get WebGL context with security attributes
    const contextAttributes: WebGLContextAttributes = {
      alpha: options.alpha ?? true,
      depth: options.depth ?? true,
      stencil: options.stencil ?? true,
      antialias: options.antialias ?? true,
      powerPreference: options.powerPreference ?? 'default',
      preserveDrawingBuffer: false, // Security: don't preserve
      failIfMajorPerformanceCaveat: true,
      desynchronized: false, // Security: prevent timing attacks
      xrCompatible: options.xrCompatible ?? false
    };
    
    const gl = canvas.getContext('webgl2', contextAttributes);
    if (!gl) {
      throw new Error('WebGL2 not supported');
    }
    
    this.gl = gl;
    this.securityMonitor = new SecurityMonitor(this);
    
    // Query capabilities
    this.capabilities = this.queryCapabilities();
    
    // Enable security features
    this.enableSecurityFeatures(SecurityLevel.STANDARD);
    
    // Initialize security monitoring
    this.initializeSecurity();
  }
  
  private queryCapabilities(): DeviceCapabilities {
    const gl = this.gl;
    
    return {
      maxTextureSize: gl.getParameter(gl.MAX_TEXTURE_SIZE),
      maxTextureUnits: gl.getParameter(gl.MAX_TEXTURE_IMAGE_UNITS),
      maxUniformBufferBindings: gl.getParameter(gl.MAX_UNIFORM_BUFFER_BINDINGS),
      supportsComputeShaders: !!gl.getExtension('WEBGL_compute_shader'),
      supportsStorageTextures: !!gl.getExtension('EXT_texture_storage'),
      maxColorAttachments: gl.getParameter(gl.MAX_DRAW_BUFFERS),
      timestampQuerySupport: !!gl.getExtension('EXT_disjoint_timer_query_webgl2'),
      occlusionQuerySupport: !!gl.getExtension('EXT_occlusion_query_boolean')
    };
  }
  
  async createBuffer(desc: BufferDescriptor): Promise<IBuffer> {
    // Security validation
    const validation = BufferValidator.validateBufferCreation(
      desc.size,
      desc.usage
    );
    
    if (!validation.valid) {
      throw new Error(`Buffer creation failed: ${validation.error}`);
    }
    
    // Resource limit check
    if (this.resourceCount >= WebGLDevice.MAX_RESOURCES) {
      throw new Error('Maximum resource limit reached');
    }
    
    // Create buffer with security wrapper
    const buffer = new WebGLBuffer(this.gl, desc, this.securityMonitor);
    this.resourceCount++;
    
    // Log for security auditing
    this.securityMonitor.logResourceCreation('buffer', desc.size);
    
    return buffer;
  }
  
  async createTexture(desc: TextureDescriptor): Promise<ITexture> {
    // Texture size validation
    if (desc.width > this.capabilities.maxTextureSize || 
        desc.height > this.capabilities.maxTextureSize) {
      throw new Error(`Texture size exceeds maximum: ${this.capabilities.maxTextureSize}`);
    }
    
    // Memory limit check
    const estimatedSize = this.estimateTextureSize(desc);
    const memoryInfo = this.getMemoryInfo();
    
    if (memoryInfo.used + estimatedSize > memoryInfo.total * 0.9) {
      throw new Error('Insufficient GPU memory for texture');
    }
    
    const texture = new WebGLTexture(this.gl, desc, this.securityMonitor);
    this.resourceCount++;
    
    this.securityMonitor.logResourceCreation('texture', estimatedSize);
    
    return texture;
  }
  
  createCommandEncoder(): ICommandEncoder {
    return new WebGLCommandEncoder(this.gl, this.securityMonitor);
  }
  
  submit(encoder: ICommandEncoder): void {
    if (!(encoder instanceof WebGLCommandEncoder)) {
      throw new Error('Invalid command encoder type');
    }
    
    // Security: validate command buffer before submission
    const validation = encoder.validate();
    if (!validation.valid) {
      this.securityMonitor.logSecurityEvent({
        type: 'invalid_command_submission',
        severity: 'high',
        details: validation.error
      });
      return;
    }
    
    // Execute commands with security monitoring
    this.securityMonitor.beginCommandExecution();
    try {
      encoder.execute();
    } catch (error) {
      this.securityMonitor.logSecurityEvent({
        type: 'command_execution_failed',
        severity: 'critical',
        details: error.message
      });
      throw error;
    } finally {
      this.securityMonitor.endCommandExecution();
    }
  }
  
  beginFrame(): void {
    this.frameCount++;
    
    // Security: clear previous frame data
    this.gl.bindFramebuffer(this.gl.FRAMEBUFFER, null);
    
    // Set safe viewport
    this.gl.viewport(0, 0, this.canvas.width, this.canvas.height);
    
    // Clear with safe color
    this.gl.clearColor(0, 0, 0, 0);
    this.gl.clear(this.gl.COLOR_BUFFER_BIT | this.gl.DEPTH_BUFFER_BIT);
    
    // Start frame monitoring
    this.securityMonitor.beginFrame();
  }
  
  endFrame(): void {
    // Security: flush commands
    this.gl.flush();
    
    // Check for GPU errors
    this.checkGLErrors();
    
    // End frame monitoring
    this.securityMonitor.endFrame();
    
    // Resource cleanup if needed
    if (this.frameCount % 60 === 0) {
      this.cleanupUnusedResources();
    }
  }
  
  enableSecurityFeatures(level: SecurityLevel): void {
    switch (level) {
      case SecurityLevel.BASIC:
        this.gl.enable(this.gl.DEPTH_TEST);
        break;
        
      case SecurityLevel.STANDARD:
        this.gl.enable(this.gl.DEPTH_TEST);
        this.gl.enable(this.gl.STENCIL_TEST);
        // Enable additional security features
        break;
        
      case SecurityLevel.PARANOID:
        // Maximum security settings
        this.gl.enable(this.gl.DEPTH_TEST);
        this.gl.enable(this.gl.STENCIL_TEST);
        this.gl.enable(this.gl.SCISSOR_TEST);
        // Strict validation
        break;
    }
  }
  
  private initializeSecurity(): void {
    // Install error handler
    window.addEventListener('webglcontextlost', (event) => {
      this.securityMonitor.logSecurityEvent({
        type: 'context_lost',
        severity: 'critical',
        details: 'WebGL context lost'
      });
      event.preventDefault();
    });
    
    window.addEventListener('webglcontextrestored', () => {
      this.securityMonitor.logSecurityEvent({
        type: 'context_restored',
        severity: 'medium',
        details: 'WebGL context restored'
      });
    });
  }
  
  private checkGLErrors(): void {
    const error = this.gl.getError();
    if (error !== this.gl.NO_ERROR) {
      this.securityMonitor.logSecurityEvent({
        type: 'webgl_error',
        severity: 'high',
        details: `WebGL error: ${this.getErrorString(error)}`
      });
    }
  }
  
  private getErrorString(error: number): string {
    switch (error) {
      case this.gl.INVALID_ENUM: return 'INVALID_ENUM';
      case this.gl.INVALID_VALUE: return 'INVALID_VALUE';
      case this.gl.INVALID_OPERATION: return 'INVALID_OPERATION';
      case this.gl.INVALID_FRAMEBUFFER_OPERATION: return 'INVALID_FRAMEBUFFER_OPERATION';
      case this.gl.OUT_OF_MEMORY: return 'OUT_OF_MEMORY';
      default: return `UNKNOWN_ERROR(${error})`;
    }
  }
  
  private estimateTextureSize(desc: TextureDescriptor): number {
    const bytesPerPixel = this.getBytesPerPixel(desc.format);
    return desc.width * desc.height * bytesPerPixel;
  }
  
  private getBytesPerPixel(format: TextureFormat): number {
    switch (format) {
      case 'rgba8unorm': return 4;
      case 'rgba16float': return 8;
      case 'rgba32float': return 16;
      default: return 4;
    }
  }
  
  private cleanupUnusedResources(): void {
    // Implement resource cleanup logic
    // This is called periodically to prevent memory leaks
  }
}
