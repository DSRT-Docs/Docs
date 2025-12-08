// Modular Loader (10KB + dynamic)
class ModularEngine {
  constructor() {
    this.modules = new Map();
    this.loadedModules = new Set();
  }

  async loadModule(moduleName) {
    if (this.loadedModules.has(moduleName)) {
      return this.modules.get(moduleName);
    }

    let moduleExports;
    
    switch(moduleName) {
      case 'math':
        moduleExports = await import('../INDEX_PER_MODULE/CORE_ENGINE/math.index.js');
        break;
        
      case 'core':
        moduleExports = await import('../INDEX_PER_MODULE/CORE_ENGINE/index.js');
        break;
        
      case 'renderer':
        moduleExports = await import('../INDEX_PER_MODULE/RENDERING_SYSTEM/index.js');
        break;
        
      case 'webgl':
        moduleExports = await import('../INDEX_PER_MODULE/RENDERING_SYSTEM/webgl.index.js');
        break;
        
      case 'webgpu':
        moduleExports = await import('../INDEX_PER_MODULE/RENDERING_SYSTEM/webgpu.index.js');
        break;
        
      case 'shaders':
        moduleExports = await import('../INDEX_PER_MODULE/RENDERING_SYSTEM/shaders.index.js');
        break;
        
      case 'animation':
        moduleExports = await import('../INDEX_PER_MODULE/ANIMATION_SYSTEM/index.js');
        break;
        
      case 'physics':
        moduleExports = await import('../INDEX_PER_MODULE/PHYSICS_SYSTEM/index.js');
        break;
        
      case 'audio':
        moduleExports = await import('../INDEX_PER_MODULE/AUDIO_SYSTEM/index.js');
        break;
        
      case 'input':
        moduleExports = await import('../INDEX_PER_MODULE/INPUT_SYSTEM/index.js');
        break;
        
      case 'framework':
        moduleExports = await import('../INDEX_PER_MODULE/FRAMEWORK_LAYER/index.js');
        break;
        
      case 'ecs':
        moduleExports = await import('../INDEX_PER_MODULE/FRAMEWORK_LAYER/ecs.index.js');
        break;
        
      case 'game':
        moduleExports = await import('../INDEX_PER_MODULE/GAME_LOGIC/index.js');
        break;
        
      case 'ui':
        moduleExports = await import('../INDEX_PER_MODULE/UI_SYSTEM/index.js');
        break;
        
      case 'networking':
        moduleExports = await import('../INDEX_PER_MODULE/NETWORKING/index.js');
        break;
        
      case 'scripting':
        moduleExports = await import('../INDEX_PER_MODULE/SCRIPTING/index.js');
        break;
        
      case 'tools':
        moduleExports = await import('../INDEX_PER_MODULE/TOOLS/index.js');
        break;
        
      case 'extensions':
        moduleExports = await import('../INDEX_PER_MODULE/EXTENSIONS/index.js');
        break;
        
      case 'postprocessing':
        moduleExports = await import('../../src/EXTENSIONS_LAYER/POSTPROCESSING/PostProcessor.js');
        break;
        
      case 'controls':
        moduleExports = await import('../../src/EXTENSIONS_LAYER/CONTROLS_SYSTEM/OrbitControls.js');
        break;
        
      case 'helpers':
        moduleExports = await import('../../src/EXTENSIONS_LAYER/HELPERS_SYSTEM/AxesHelper.js');
        break;
        
      case 'loaders':
        moduleExports = await import('../../src/EXTENSIONS_LAYER/LOADERS_SYSTEM/GLTFLoader.js');
        break;
        
      case 'experimental':
        moduleExports = await import('../../src/EXPERIMENTAL_LAYER/RAYTRACING_SYSTEM/RayTracingRenderer.js');
        break;
        
      default:
        throw new Error(`Module "${moduleName}" not found`);
    }

    this.modules.set(moduleName, moduleExports);
    this.loadedModules.add(moduleName);
    
    return moduleExports;
  }

  async loadBundle(bundleName) {
    switch(bundleName) {
      case 'core':
        return this.loadModule('math')
          .then(() => this.loadModule('core'));
        
      case '3d':
        return this.loadModule('math')
          .then(() => this.loadModule('core'))
          .then(() => this.loadModule('renderer'))
          .then(() => this.loadModule('animation'))
          .then(() => this.loadModule('extensions'));
        
      case 'game':
        return this.loadModule('math')
          .then(() => this.loadModule('core'))
          .then(() => this.loadModule('renderer'))
          .then(() => this.loadModule('framework'))
          .then(() => this.loadModule('game'))
          .then(() => this.loadModule('ui'));
        
      case 'full':
        return Promise.all([
          this.loadModule('math'),
          this.loadModule('core'),
          this.loadModule('renderer'),
          this.loadModule('animation'),
          this.loadModule('physics'),
          this.loadModule('audio'),
          this.loadModule('input'),
          this.loadModule('framework'),
          this.loadModule('game'),
          this.loadModule('ui'),
          this.loadModule('networking'),
          this.loadModule('scripting'),
          this.loadModule('extensions')
        ]);
        
      case 'editor':
        return this.loadBundle('full')
          .then(() => this.loadModule('tools'));
        
      case 'server':
        return this.loadModule('math')
          .then(() => this.loadModule('framework'))
          .then(() => this.loadModule('game'))
          .then(() => this.loadModule('networking'));
        
      case 'client':
        return this.loadModule('math')
          .then(() => this.loadModule('core'))
          .then(() => this.loadModule('renderer'))
          .then(() => this.loadModule('animation'))
          .then(() => this.loadModule('audio'))
          .then(() => this.loadModule('input'))
          .then(() => this.loadModule('ui'))
          .then(() => this.loadModule('networking'));
          
      default:
        throw new Error(`Bundle "${bundleName}" not found`);
    }
  }

  getModule(moduleName) {
    if (!this.modules.has(moduleName)) {
      throw new Error(`Module "${moduleName}" not loaded. Call loadModule() first.`);
    }
    return this.modules.get(moduleName);
  }

  unloadModule(moduleName) {
    if (this.modules.has(moduleName)) {
      this.modules.delete(moduleName);
      this.loadedModules.delete(moduleName);
      
      // Trigger garbage collection hint
      if (typeof global.gc !== 'undefined') {
        global.gc();
      }
    }
  }

  getLoadedModules() {
    return Array.from(this.loadedModules);
  }

  getMemoryUsage() {
    const moduleCount = this.loadedModules.size;
    const estimatedSize = moduleCount * 50; // KB per module (rata-rata)
    
    return {
      loadedModules: moduleCount,
      estimatedSizeKB: estimatedSize,
      estimatedSizeMB: (estimatedSize / 1024).toFixed(2)
    };
  }
}

// Buat instance singleton
const modularEngine = new ModularEngine();

// Export class dan instance
export { ModularEngine };
export default modularEngine;
