/**
 * DSRT Engine Global Namespace
 * @namespace DSRT
 * @global
 */

import { BRAND, BUILD, ENV } from './brand/constants.js';

// Global DSRT namespace
const DSRT = {};

// Export to global scope
if (typeof window !== 'undefined') {
    window.DSRT = DSRT;
}

if (typeof global !== 'undefined') {
    global.DSRT = DSRT;
}

// Brand information
DSRT.BRAND = BRAND;
DSRT.BUILD = BUILD;
DSRT.ENV = ENV;

// Version info
DSRT.version = BRAND.VERSION;
DSRT.revision = BRAND.REVISION;

// Feature detection
DSRT.hasWebGL = ENV.HAS_WEBGL;
DSRT.hasWebGL2 = ENV.HAS_WEBGL2;
DSRT.hasWebAudio = ENV.HAS_WEB_AUDIO;

// Platform detection
DSRT.isMobile = ENV.IS_MOBILE;
DSRT.isTablet = ENV.IS_TABLET;
DSRT.isDesktop = ENV.IS_DESKTOP;

// Development utilities
DSRT.Dev = {
    /**
     * Log branded message
     * @param {...*} args - Arguments to log
     */
    log(...args) {
        if (BUILD.DEVELOPMENT) {
            console.log(`%cDSRT%c`, 
                'background: #4F46E5; color: white; padding: 2px 6px; border-radius: 3px; font-weight: bold;',
                'color: inherit;',
                ...args
            );
        }
    },
    
    /**
     * Log warning
     * @param {...*} args - Arguments to log
     */
    warn(...args) {
        console.warn(`%cDSRT Warning%c`, 
            'background: #F59E0B; color: white; padding: 2px 6px; border-radius: 3px; font-weight: bold;',
            'color: inherit;',
            ...args
        );
    },
    
    /**
     * Log error
     * @param {...*} args - Arguments to log
     */
    error(...args) {
        console.error(`%cDSRT Error%c`, 
            'background: #EF4444; color: white; padding: 2px 6px; border-radius: 3px; font-weight: bold;',
            'color: inherit;',
            ...args
        );
    },
    
    /**
     * Log success
     * @param {...*} args - Arguments to log
     */
    success(...args) {
        console.log(`%cDSRT Success%c`, 
            'background: #10B981; color: white; padding: 2px 6px; border-radius: 3px; font-weight: bold;',
            'color: inherit;',
            ...args
        );
    },
    
    /**
     * Log performance info
     * @param {string} label - Performance label
     * @param {number} time - Time in ms
     */
    perf(label, time) {
        if (BUILD.DEVELOPMENT) {
            const color = time < 16 ? '#10B981' : time < 33 ? '#F59E0B' : '#EF4444';
            console.log(`%cDSRT Perf%c ${label}: ${time.toFixed(2)}ms`, 
                `background: ${color}; color: white; padding: 2px 6px; border-radius: 3px; font-weight: bold;`,
                'color: inherit;'
            );
        }
    },
    
    /**
     * Assert condition
     * @param {boolean} condition - Condition to assert
     * @param {string} message - Error message
     */
    assert(condition, message) {
        if (!condition) {
            throw new Error(`DSRT Assertion failed: ${message}`);
        }
    },
    
    /**
     * Deprecation warning
     * @param {string} oldMethod - Old method name
     * @param {string} newMethod - New method name
     * @param {string} version - Version where it will be removed
     */
    deprecate(oldMethod, newMethod, version) {
        console.warn(`%cDSRT Deprecation%c ${oldMethod} is deprecated. Use ${newMethod} instead. Will be removed in v${version}.`, 
            'background: #F59E0B; color: white; padding: 2px 6px; border-radius: 3px; font-weight: bold;',
            'color: inherit;'
        );
    }
};

// Brand utilities
DSRT.Utils = {
    /**
     * Get brand logo ASCII art
     * @returns {string}
     */
    getLogo() {
        return `
╔══════════════════════════════════════════════════════════════════╗
║                                                                  ║
║    ██████╗ ███████╗██████╗ ████████╗    ███████╗███╗   ██╗       ║
║    ██╔══██╗██╔════╝██╔══██╗╚══██╔══╝    ██╔════╝████╗  ██║       ║
║    ██║  ██║███████╗██████╔╝   ██║       █████╗  ██╔██╗ ██║       ║
║    ██║  ██║╚════██║██╔══██╗   ██║       ██╔══╝  ██║╚██╗██║       ║
║    ██████╔╝███████║██║  ██║   ██║       ███████╗██║ ╚████║       ║
║    ╚═════╝ ╚══════╝╚═╝  ╚═╝   ╚═╝       ╚══════╝╚═╝  ╚═══╝       ║
║                                                                  ║
║                     P O W E R F U L · M O D U L A R · S I M P L E║
║                              v${BRAND.VERSION} - Build ${BUILD.BUILD}                 ║
╚══════════════════════════════════════════════════════════════════╝
        `.trim();
    },
    
    /**
     * Get brand info as JSON
     * @returns {Object}
     */
    getInfo() {
        return {
            brand: BRAND,
            build: BUILD,
            environment: ENV,
            timestamp: Date.now()
        };
    },
    
    /**
     * Check if feature is enabled
     * @param {string} feature - Feature name
     * @returns {boolean}
     */
    hasFeature(feature) {
        return BRAND.FEATURES[feature] === true;
    }
};

// Global error handler with branding
DSRT.onError = function(error, context = {}) {
    DSRT.Dev.error(`Uncaught error in ${context.module || 'DSRT Engine'}:`, error);
    
    // Emit error event
    if (typeof DSRT.Events !== 'undefined') {
        DSRT.Events.emit('engine:error', { error, context });
    }
    
    // In development, throw the error
    if (BUILD.DEVELOPMENT) {
        throw error;
    }
    
    return error;
};

// Apply global error handler
if (typeof window !== 'undefined') {
    window.addEventListener('error', (event) => {
        DSRT.onError(event.error, { type: 'window', event });
    });
    
    window.addEventListener('unhandledrejection', (event) => {
        DSRT.onError(event.reason, { type: 'promise', event });
    });
}

// Export DSRT globally
export default DSRT;
