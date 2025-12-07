/**
 * MathConstants.js - Mathematical constants
 * Priority: CRITICAL
 * Dependencies: None
 */

export const MathConstants = {
    // ==================== FUNDAMENTAL CONSTANTS ====================
    
    /** Pi (π) - Ratio of circle circumference to diameter */
    PI: Math.PI,
    
    /** Tau (τ) - 2π, the circle constant */
    TAU: Math.PI * 2,
    
    /** Euler's number (e) - Base of natural logarithm */
    E: Math.E,
    
    /** Golden ratio (φ) */
    PHI: (1 + Math.sqrt(5)) / 2,
    
    /** Square root of 2 */
    SQRT2: Math.SQRT2,
    
    /** Square root of 1/2 */
    SQRT1_2: Math.SQRT1_2,
    
    /** Natural logarithm of 2 */
    LN2: Math.LN2,
    
    /** Natural logarithm of 10 */
    LN10: Math.LN10,
    
    /** Base 2 logarithm of e */
    LOG2E: Math.LOG2E,
    
    /** Base 10 logarithm of e */
    LOG10E: Math.LOG10E,
    
    // ==================== PHYSICAL CONSTANTS ====================
    
    /** Speed of light in vacuum (m/s) */
    SPEED_OF_LIGHT: 299792458,
    
    /** Gravitational constant (m³/kg/s²) */
    GRAVITATIONAL_CONSTANT: 6.67430e-11,
    
    /** Planck constant (J·s) */
    PLANCK_CONSTANT: 6.62607015e-34,
    
    /** Reduced Planck constant (ħ) */
    REDUCED_PLANCK_CONSTANT: 1.054571817e-34,
    
    /** Avogadro constant (mol⁻¹) */
    AVOGADRO_CONSTANT: 6.02214076e23,
    
    /** Boltzmann constant (J/K) */
    BOLTZMANN_CONSTANT: 1.380649e-23,
    
    /** Ideal gas constant (J/mol·K) */
    GAS_CONSTANT: 8.314462618,
    
    /** Stefan-Boltzmann constant (W/m²·K⁴) */
    STEFAN_BOLTZMANN_CONSTANT: 5.670374419e-8,
    
    /** Electron mass (kg) */
    ELECTRON_MASS: 9.1093837015e-31,
    
    /** Proton mass (kg) */
    PROTON_MASS: 1.67262192369e-27,
    
    /** Neutron mass (kg) */
    NEUTRON_MASS: 1.67492749804e-27,
    
    /** Atomic mass unit (kg) */
    ATOMIC_MASS_UNIT: 1.66053906660e-27,
    
    /** Elementary charge (C) */
    ELEMENTARY_CHARGE: 1.602176634e-19,
    
    // ==================== ASTRONOMICAL CONSTANTS ====================
    
    /** Astronomical unit (m) */
    ASTRONOMICAL_UNIT: 1.495978707e11,
    
    /** Light year (m) */
    LIGHT_YEAR: 9.4607304725808e15,
    
    /** Parsec (m) */
    PARSEC: 3.0856775814913673e16,
    
    /** Solar mass (kg) */
    SOLAR_MASS: 1.98847e30,
    
    /** Solar radius (m) */
    SOLAR_RADIUS: 6.957e8,
    
    /** Solar luminosity (W) */
    SOLAR_LUMINOSITY: 3.828e26,
    
    /** Earth mass (kg) */
    EARTH_MASS: 5.9722e24,
    
    /** Earth equatorial radius (m) */
    EARTH_RADIUS_EQUATORIAL: 6378137,
    
    /** Earth polar radius (m) */
    EARTH_RADIUS_POLAR: 6356752,
    
    /** Earth mean radius (m) */
    EARTH_RADIUS_MEAN: 6371000,
    
    // ==================== MATHEMATICAL CONSTANTS ====================
    
    /** √π */
    SQRT_PI: Math.sqrt(Math.PI),
    
    /** √(2π) */
    SQRT_TAU: Math.sqrt(2 * Math.PI),
    
    /** √(π/2) */
    SQRT_PI_OVER_2: Math.sqrt(Math.PI / 2),
    
    /** 1/π */
    ONE_OVER_PI: 1 / Math.PI,
    
    /** 2/π */
    TWO_OVER_PI: 2 / Math.PI,
    
    /** π/2 */
    PI_OVER_2: Math.PI / 2,
    
    /** π/3 */
    PI_OVER_3: Math.PI / 3,
    
    /** π/4 */
    PI_OVER_4: Math.PI / 4,
    
    /** π/6 */
    PI_OVER_6: Math.PI / 6,
    
    /** π/180 (degrees to radians) */
    DEG_TO_RAD: Math.PI / 180,
    
    /** 180/π (radians to degrees) */
    RAD_TO_DEG: 180 / Math.PI,
    
    /** √2 */
    SQRT_TWO: Math.SQRT2,
    
    /** √3 */
    SQRT_THREE: Math.sqrt(3),
    
    /** √5 */
    SQRT_FIVE: Math.sqrt(5),
    
    /** ln(2) */
    NATURAL_LOG_2: Math.LN2,
    
    /** ln(10) */
    NATURAL_LOG_10: Math.LN10,
    
    /** log₂(e) */
    LOG2_E: Math.LOG2E,
    
    /** log₁₀(e) */
    LOG10_E: Math.LOG10E,
    
    // ==================== ENGINEERING CONSTANTS ====================
    
    /** Standard gravity (m/s²) */
    STANDARD_GRAVITY: 9.80665,
    
    /** Standard atmosphere (Pa) */
    STANDARD_ATMOSPHERE: 101325,
    
    /** Speed of sound in air at sea level (m/s) */
    SPEED_OF_SOUND: 340.29,
    
    /** Water density at 4°C (kg/m³) */
    WATER_DENSITY: 1000,
    
    /** Air density at sea level (kg/m³) */
    AIR_DENSITY: 1.225,
    
    /** Dynamic viscosity of air at 20°C (Pa·s) */
    AIR_VISCOSITY: 1.825e-5,
    
    /** Dynamic viscosity of water at 20°C (Pa·s) */
    WATER_VISCOSITY: 1.002e-3,
    
    // ==================== COLOR SCIENCE CONSTANTS ====================
    
    /** CIE D65 illuminant X */
    D65_X: 0.95047,
    
    /** CIE D65 illuminant Y */
    D65_Y: 1.00000,
    
    /** CIE D65 illuminant Z */
    D65_Z: 1.08883,
    
    /** sRGB to XYZ conversion matrix */
    SRGB_TO_XYZ: [
        [0.4124564, 0.3575761, 0.1804375],
        [0.2126729, 0.7151522, 0.0721750],
        [0.0193339, 0.1191920, 0.9503041]
    ],
    
    /** XYZ to sRGB conversion matrix */
    XYZ_TO_SRGB: [
        [3.2404542, -1.5371385, -0.4985314],
        [-0.9692660, 1.8760108, 0.0415560],
        [0.0556434, -0.2040259, 1.0572252]
    ],
    
    // ==================== COMPUTER GRAPHICS CONSTANTS ====================
    
    /** Maximum 32-bit float value */
    FLOAT_MAX: 3.402823466e38,
    
    /** Minimum positive 32-bit float value */
    FLOAT_MIN: 1.175494351e-38,
    
    /** Machine epsilon for 32-bit float */
    FLOAT_EPSILON: 1.192092896e-07,
    
    /** Maximum 16-bit float value */
    HALF_FLOAT_MAX: 65504,
    
    /** Minimum positive 16-bit float value */
    HALF_FLOAT_MIN: 6.103515625e-05,
    
    /** Machine epsilon for 16-bit float */
    HALF_FLOAT_EPSILON: 0.0009765625,
    
    /** Number of radians in a circle */
    RADIANS_PER_CIRCLE: Math.PI * 2,
    
    /** Number of degrees in a circle */
    DEGREES_PER_CIRCLE: 360,
    
    /** Number of gradians in a circle */
    GRADIANS_PER_CIRCLE: 400,
    
    // ==================== TIME CONSTANTS ====================
    
    /** Seconds per minute */
    SECONDS_PER_MINUTE: 60,
    
    /** Seconds per hour */
    SECONDS_PER_HOUR: 3600,
    
    /** Seconds per day */
    SECONDS_PER_DAY: 86400,
    
    /** Seconds per week */
    SECONDS_PER_WEEK: 604800,
    
    /** Days per Julian year */
    DAYS_PER_JULIAN_YEAR: 365.25,
    
    /** Seconds per Julian year */
    SECONDS_PER_JULIAN_YEAR: 31557600,
    
    // ==================== ANGLE CONSTANTS ====================
    
    /** Full circle in radians */
    TWO_PI: Math.PI * 2,
    
    /** Half circle in radians */
    PI: Math.PI,
    
    /** Quarter circle in radians */
    HALF_PI: Math.PI / 2,
    
    /** Eighth circle in radians */
    QUARTER_PI: Math.PI / 4,
    
    /** Sixth circle in radians */
    SIXTH_PI: Math.PI / 6,
    
    /** Third circle in radians */
    THIRD_PI: Math.PI / 3,
    
    /** Two thirds circle in radians */
    TWO_THIRDS_PI: (Math.PI * 2) / 3,
    
    // ==================== CONVERSION FACTORS ====================
    
    /** Meters per inch */
    METERS_PER_INCH: 0.0254,
    
    /** Meters per foot */
    METERS_PER_FOOT: 0.3048,
    
    /** Meters per mile */
    METERS_PER_MILE: 1609.344,
    
    /** Kilometers per mile */
    KILOMETERS_PER_MILE: 1.609344,
    
    /** Feet per meter */
    FEET_PER_METER: 3.280839895,
    
    /** Inches per meter */
    INCHES_PER_METER: 39.37007874,
    
    /** Miles per kilometer */
    MILES_PER_KILOMETER: 0.621371192,
    
    /** Radians per degree */
    RADIANS_PER_DEGREE: Math.PI / 180,
    
    /** Degrees per radian */
    DEGREES_PER_RADIAN: 180 / Math.PI,
    
    // ==================== STATISTICAL CONSTANTS ====================
    
    /** √(2/π) */
    SQRT_TWO_OVER_PI: Math.sqrt(2 / Math.PI),
    
    /** √(π/8) */
    SQRT_PI_OVER_EIGHT: Math.sqrt(Math.PI / 8),
    
    /** Euler-Mascheroni constant (γ) */
    EULER_MASCHERONI: 0.5772156649015328606065120900824024310421,
    
    // ==================== SPECIAL NUMBERS ====================
    
    /** The imaginary unit (i) */
    IMAGINARY_UNIT: {
        re: 0,
        im: 1
    },
    
    /** Zero vector in 2D */
    VEC2_ZERO: [0, 0],
    
    /** Zero vector in 3D */
    VEC3_ZERO: [0, 0, 0],
    
    /** Zero vector in 4D */
    VEC4_ZERO: [0, 0, 0, 0],
    
    /** Identity quaternion */
    QUAT_IDENTITY: [0, 0, 0, 1],
    
    /** 2x2 identity matrix */
    MAT2_IDENTITY: [1, 0, 0, 1],
    
    /** 3x3 identity matrix */
    MAT3_IDENTITY: [1, 0, 0, 0, 1, 0, 0, 0, 1],
    
    /** 4x4 identity matrix */
    MAT4_IDENTITY: [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1],
    
    // ==================== UTILITY METHODS ====================
    
    /**
     * Get constant by name
     * @param {string} name - Constant name
     * @returns {any} Constant value
     */
    get(name) {
        return this[name];
    },
    
    /**
     * Check if constant exists
     * @param {string} name - Constant name
     * @returns {boolean} True if constant exists
     */
    has(name) {
        return name in this;
    },
    
    /**
     * Get all constants as object
     * @returns {Object} All constants
     */
    getAll() {
        return { ...this };
    },
    
    /**
     * Get constants by category
     * @param {string} category - Category prefix
     * @returns {Object} Filtered constants
     */
    getByCategory(category) {
        const result = {};
        for (const [key, value] of Object.entries(this)) {
            if (typeof value !== 'function' && key.startsWith(category)) {
                result[key] = value;
            }
        }
        return result;
    }
};

export default MathConstants;
