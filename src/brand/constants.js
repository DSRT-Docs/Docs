/**
 * DSRT Engine Brand Constants
 * @module DSRT/brand
 */

// Brand Identity Constants
export const BRAND = Object.freeze({
    // Primary brand info
    NAME: 'DSRT Engine',
    TAGLINE: 'Powerful. Modular. Simple.',
    VERSION: '1.0.0',
    BUILD: '20240101',
    REVISION: '001',
    
    // Author information
    AUTHOR: {
        NAME: 'DSRT Engine Team',
        EMAIL: 'team@dsrt-engine.dev',
        WEBSITE: 'https://dsrt-engine.dev',
        GITHUB: 'https://github.com/dsrt-engine',
        TWITTER: '@dsrt_engine'
    },
    
    // Copyright
    COPYRIGHT: `Copyright © ${new Date().getFullYear()} DSRT Engine Team`,
    LICENSE: 'MIT License',
    
    // Brand colors
    COLORS: {
        PRIMARY: '#4F46E5',
        SECONDARY: '#7C3AED',
        ACCENT: '#10B981',
        DARK: '#111827',
        LIGHT: '#F9FAFB'
    },
    
    // URLs
    URLS: {
        WEBSITE: 'https://dsrt-engine.dev',
        DOCS: 'https://docs.dsrt-engine.dev',
        API: 'https://api.dsrt-engine.dev',
        EXAMPLES: 'https://examples.dsrt-engine.dev',
        PLAYGROUND: 'https://play.dsrt-engine.dev'
    },
    
    // Social
    SOCIAL: {
        GITHUB: 'https://github.com/dsrt-engine',
        TWITTER: 'https://twitter.com/dsrt_engine',
        DISCORD: 'https://discord.gg/dsrt',
        YOUTUBE: 'https://youtube.com/@dsrtengine'
    },
    
    // Feature flags
    FEATURES: {
        ENABLED: true,
        DEBUG: false,
        EXPERIMENTAL: false,
        DEPRECATED: []
    }
});

// Build Constants
export const BUILD = Object.freeze({
    MODE: process.env.NODE_ENV || 'development',
    TARGET: 'web',
    PLATFORM: 'browser',
    ENGINE: 'DSRT',
    
    // Build info
    TIMESTAMP: Date.now(),
    COMMIT_HASH: process.env.COMMIT_HASH || 'local',
    BRANCH: process.env.BRANCH || 'main',
    
    // Performance flags
    PRODUCTION: process.env.NODE_ENV === 'production',
    DEVELOPMENT: process.env.NODE_ENV === 'development',
    TEST: process.env.NODE_ENV === 'test'
});

// Environment Constants
export const ENV = Object.freeze({
    // Browser detection
    IS_BROWSER: typeof window !== 'undefined',
    IS_NODE: typeof global !== 'undefined',
    IS_WORKER: typeof importScripts !== 'undefined',
    
    // Feature detection
    HAS_WEBGL: false, // Will be set at runtime
    HAS_WEBGL2: false,
    HAS_WEB_AUDIO: false,
    HAS_GAMEPAD: false,
    HAS_TOUCH: false,
    
    // Platform detection
    IS_MOBILE: false,
    IS_TABLET: false,
    IS_DESKTOP: false,
    
    // Browser info
    BROWSER: {
        NAME: '',
        VERSION: '',
        ENGINE: ''
    }
});

// Initialize environment detection
if (typeof window !== 'undefined') {
    ENV.HAS_WEBGL = !!window.WebGLRenderingContext;
    ENV.HAS_WEBGL2 = !!window.WebGL2RenderingContext;
    ENV.HAS_WEB_AUDIO = !!window.AudioContext || !!window.webkitAudioContext;
    ENV.HAS_GAMEPAD = !!navigator.getGamepads;
    ENV.HAS_TOUCH = 'ontouchstart' in window;
    
    // Detect platform
    const userAgent = navigator.userAgent.toLowerCase();
    ENV.IS_MOBILE = /mobile|android|iphone|ipad|ipod/.test(userAgent);
    ENV.IS_TABLET = /tablet|ipad/.test(userAgent);
    ENV.IS_DESKTOP = !ENV.IS_MOBILE && !ENV.IS_TABLET;
    
    // Detect browser
    if (userAgent.indexOf('chrome') > -1) {
        ENV.BROWSER.NAME = 'Chrome';
    } else if (userAgent.indexOf('firefox') > -1) {
        ENV.BROWSER.NAME = 'Firefox';
    } else if (userAgent.indexOf('safari') > -1) {
        ENV.BROWSER.NAME = 'Safari';
    } else if (userAgent.indexOf('edge') > -1) {
        ENV.BROWSER.NAME = 'Edge';
    }
}
