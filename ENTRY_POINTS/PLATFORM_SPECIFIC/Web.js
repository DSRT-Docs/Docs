// Web platform
export * from '../BUNDLED_ENTRIES/Engine3D.js';
// Include WebGL, WebAudio, etc

// Web-specific extensions
export { default as WebXRManager } from '../../src/EXTENSIONS_LAYER/VR_SYSTEM/WebXRManager.js';
export { default as WebVRManager } from '../../src/EXTENSIONS_LAYER/VR_SYSTEM/WebVRManager.js';
export { default as WebAudioManager } from '../../src/CORE_ENGINE/AUDIO_SYSTEM/WebAudioManager.js';
export { default as WebGLDetector } from '../../src/CORE_ENGINE/RENDERER_SYSTEM/WEBGL_RENDERER/WebGLDetector.js';

// Browser-specific utilities
export class BrowserUtils {
  static isMobile() {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
  }
  
  static isTouchDevice() {
    return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  }
  
  static isFullscreenSupported() {
    return document.fullscreenEnabled || 
           document.webkitFullscreenEnabled || 
           document.mozFullScreenEnabled || 
           document.msFullscreenEnabled;
  }
  
  static requestFullscreen(element = document.documentElement) {
    if (element.requestFullscreen) {
      return element.requestFullscreen();
    } else if (element.webkitRequestFullscreen) {
      return element.webkitRequestFullscreen();
    } else if (element.mozRequestFullScreen) {
      return element.mozRequestFullScreen();
    } else if (element.msRequestFullscreen) {
      return element.msRequestFullscreen();
    }
    return Promise.reject(new Error('Fullscreen not supported'));
  }
  
  static exitFullscreen() {
    if (document.exitFullscreen) {
      return document.exitFullscreen();
    } else if (document.webkitExitFullscreen) {
      return document.webkitExitFullscreen();
    } else if (document.mozCancelFullScreen) {
      return document.mozCancelFullScreen();
    } else if (document.msExitFullscreen) {
      return document.msExitFullscreen();
    }
    return Promise.reject(new Error('Fullscreen not supported'));
  }
  
  static getBrowserInfo() {
    const ua = navigator.userAgent;
    let browser = 'Unknown';
    let version = 'Unknown';
    
    if (ua.indexOf('Chrome') > -1 && ua.indexOf('Edge') === -1) {
      browser = 'Chrome';
      version = ua.match(/Chrome\/([0-9.]+)/)[1];
    } else if (ua.indexOf('Firefox') > -1) {
      browser = 'Firefox';
      version = ua.match(/Firefox\/([0-9.]+)/)[1];
    } else if (ua.indexOf('Safari') > -1 && ua.indexOf('Chrome') === -1) {
      browser = 'Safari';
      version = ua.match(/Version\/([0-9.]+)/)[1];
    } else if (ua.indexOf('Edge') > -1) {
      browser = 'Edge';
      version = ua.match(/Edge\/([0-9.]+)/)[1];
    } else if (ua.indexOf('MSIE') > -1 || ua.indexOf('Trident/') > -1) {
      browser = 'Internet Explorer';
      version = ua.match(/(MSIE |rv:)([0-9.]+)/)[2];
    }
    
    return { browser, version, userAgent: ua };
  }
  
  static getScreenInfo() {
    return {
      width: window.screen.width,
      height: window.screen.height,
      availWidth: window.screen.availWidth,
      availHeight: window.screen.availHeight,
      colorDepth: window.screen.colorDepth,
      pixelDepth: window.screen.pixelDepth,
      orientation: window.screen.orientation ? window.screen.orientation.type : 'landscape-primary',
      devicePixelRatio: window.devicePixelRatio || 1
    };
  }
  
  static getNetworkInfo() {
    const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    
    if (connection) {
      return {
        effectiveType: connection.effectiveType,
        downlink: connection.downlink,
        rtt: connection.rtt,
        saveData: connection.saveData,
        type: connection.type
      };
    }
    
    return {
      effectiveType: 'unknown',
      downlink: 0,
      rtt: 0,
      saveData: false,
      type: 'unknown'
    };
  }
}

export class WebStorage {
  static setItem(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (e) {
      console.error('LocalStorage error:', e);
      return false;
    }
  }
  
  static getItem(key) {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : null;
    } catch (e) {
      console.error('LocalStorage error:', e);
      return null;
    }
  }
  
  static removeItem(key) {
    try {
      localStorage.removeItem(key);
      return true;
    } catch (e) {
      console.error('LocalStorage error:', e);
      return false;
    }
  }
  
  static clear() {
    try {
      localStorage.clear();
      return true;
    } catch (e) {
      console.error('LocalStorage error:', e);
      return false;
    }
  }
  
  static getQuota() {
    if ('storage' in navigator && 'estimate' in navigator.storage) {
      return navigator.storage.estimate();
    }
    return Promise.resolve({ quota: 0, usage: 0 });
  }
}

// Web performance monitoring
export class WebPerformance {
  static getMetrics() {
    const metrics = {};
    
    // Navigation timing
    if (performance.getEntriesByType) {
      const navEntries = performance.getEntriesByType('navigation');
      if (navEntries.length > 0) {
        const nav = navEntries[0];
        metrics.navigation = {
          dns: nav.domainLookupEnd - nav.domainLookupStart,
          tcp: nav.connectEnd - nav.connectStart,
          request: nav.responseStart - nav.requestStart,
          response: nav.responseEnd - nav.responseStart,
          domLoaded: nav.domContentLoadedEventEnd - nav.domContentLoadedEventStart,
          load: nav.loadEventEnd - nav.loadEventStart,
          total: nav.duration
        };
      }
    }
    
    // Memory (Chrome only)
    if (performance.memory) {
      metrics.memory = {
        usedJSHeapSize: performance.memory.usedJSHeapSize,
        totalJSHeapSize: performance.memory.totalJSHeapSize,
        jsHeapSizeLimit: performance.memory.jsHeapSizeLimit
      };
    }
    
    // Paint timing
    if (performance.getEntriesByType) {
      const paintEntries = performance.getEntriesByType('paint');
      paintEntries.forEach(entry => {
        metrics[entry.name] = entry.startTime;
      });
    }
    
    return metrics;
  }
  
  static startMonitoring(interval = 1000) {
    const metrics = {
      fps: 0,
      frameTime: 0,
      memory: 0,
      drawCalls: 0,
      triangles: 0
    };
    
    let frameCount = 0;
    let lastTime = performance.now();
    
    const update = () => {
      const currentTime = performance.now();
      frameCount++;
      
      if (currentTime - lastTime >= 1000) {
        metrics.fps = frameCount;
        frameCount = 0;
        lastTime = currentTime;
        
        if (performance.memory) {
          metrics.memory = performance.memory.usedJSHeapSize / (1024 * 1024);
        }
      }
      
      requestAnimationFrame(update);
    };
    
    update();
    
    return {
      getMetrics: () => ({ ...metrics }),
      stop: () => {}
    };
  }
}
