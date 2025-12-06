// src/gpu/interfaces/IDevice.ts
/**
 * GPU Device abstraction interface
 * Supports both WebGL and WebGPU backends
 */
export interface IDevice {
  readonly id: string;
  readonly type: 'webgl' | 'webgpu';
  readonly capabilities: DeviceCapabilities;
  
  // Resource creation
  createBuffer(desc: BufferDescriptor): Promise<IBuffer>;
  createTexture(desc: TextureDescriptor): Promise<ITexture>;
  createShader(desc: ShaderDescriptor): Promise<IShader>;
  createPipeline(desc: PipelineDescriptor): Promise<IPipeline>;
  
  // Command execution
  createCommandEncoder(): ICommandEncoder;
  submit(commands: ICommandEncoder): void;
  
  // Resource management
  beginFrame(): void;
  endFrame(): void;
  
  // Memory management
  getMemoryInfo(): DeviceMemoryInfo;
  
  // Security
  enableSecurityFeatures(level: SecurityLevel): void;
  validateResource(resource: unknown): ValidationResult;
}

export interface DeviceCapabilities {
  maxTextureSize: number;
  maxTextureUnits: number;
  maxUniformBufferBindings: number;
  supportsComputeShaders: boolean;
  supportsStorageTextures: boolean;
  maxColorAttachments: number;
  timestampQuerySupport: boolean;
  occlusionQuerySupport: boolean;
}

export interface DeviceMemoryInfo {
  total: number;
  used: number;
  bufferMemory: number;
  textureMemory: number;
}

export enum SecurityLevel {
  BASIC = 'basic',
  STANDARD = 'standard',
  PARANOID = 'paranoid'
}
