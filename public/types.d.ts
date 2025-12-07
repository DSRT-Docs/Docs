/**
 * DSRT Type Definitions - Complete TypeScript support
 * Version 1.0.0
 */

// ==================== CORE TYPES ====================

declare module 'dsrt' {
    
    // ============ MATH TYPES ============
    
    export class Vec2 {
        x: number;
        y: number;
        
        constructor(x?: number, y?: number);
        
        // Basic operations
        copy(v: Vec2): Vec2;
        clone(): Vec2;
        add(v: Vec2): Vec2;
        addScalar(s: number): Vec2;
        sub(v: Vec2): Vec2;
        subScalar(s: number): Vec2;
        multiply(v: Vec2): Vec2;
        multiplyScalar(s: number): Vec2;
        divide(v: Vec2): Vec2;
        divideScalar(s: number): Vec2;
        
        // Math operations
        dot(v: Vec2): number;
        cross(v: Vec2): number;
        length(): number;
        lengthSq(): number;
        normalize(): Vec2;
        distanceTo(v: Vec2): number;
        distanceToSquared(v: Vec2): number;
        
        // Utility
        equals(v: Vec2): boolean;
        lerp(v: Vec2, alpha: number): Vec2;
        set(x: number, y: number): Vec2;
        fromArray(array: number[], offset?: number): Vec2;
        toArray(array?: number[], offset?: number): number[];
        
        // Static methods
        static add(a: Vec2, b: Vec2): Vec2;
        static sub(a: Vec2, b: Vec2): Vec2;
        static multiplyScalar(a: Vec2, s: number): Vec2;
        static lerp(a: Vec2, b: Vec2, alpha: number): Vec2;
        static ZERO: Vec2;
        static ONE: Vec2;
        static UP: Vec2;
        static DOWN: Vec2;
        static LEFT: Vec2;
        static RIGHT: Vec2;
    }
    
    export class Vec3 {
        x: number;
        y: number;
        z: number;
        
        constructor(x?: number, y?: number, z?: number);
        
        // Basic operations
        copy(v: Vec3): Vec3;
        clone(): Vec3;
        add(v: Vec3): Vec3;
        addScalar(s: number): Vec3;
        sub(v: Vec3): Vec3;
        subScalar(s: number): Vec3;
        multiply(v: Vec3): Vec3;
        multiplyScalar(s: number): Vec3;
        divide(v: Vec3): Vec3;
        divideScalar(s: number): Vec3;
        
        // Vector operations
        dot(v: Vec3): number;
        cross(v: Vec3): Vec3;
        length(): number;
        lengthSq(): number;
        normalize(): Vec3;
        distanceTo(v: Vec3): number;
        distanceToSquared(v: Vec3): number;
        
        // Transformation
        applyMatrix4(m: Mat4): Vec3;
        applyQuaternion(q: Quat): Vec3;
        project(camera: Camera): Vec3;
        unproject(camera: Camera): Vec3;
        
        // Utility
        equals(v: Vec3): boolean;
        lerp(v: Vec3, alpha: number): Vec3;
        set(x: number, y: number, z: number): Vec3;
        fromArray(array: number[], offset?: number): Vec3;
        toArray(array?: number[], offset?: number): number[];
        
        // Static methods
        static add(a: Vec3, b: Vec3): Vec3;
        static sub(a: Vec3, b: Vec3): Vec3;
        static multiplyScalar(a: Vec3, s: number): Vec3;
        static cross(a: Vec3, b: Vec3): Vec3;
        static lerp(a: Vec3, b: Vec3, alpha: number): Vec3;
        static ZERO: Vec3;
        static ONE: Vec3;
        static UP: Vec3;
        static DOWN: Vec3;
        static LEFT: Vec3;
        static RIGHT: Vec3;
        static FORWARD: Vec3;
        static BACK: Vec3;
    }
    
    export class Vec4 {
        x: number;
        y: number;
        z: number;
        w: number;
        
        constructor(x?: number, y?: number, z?: number, w?: number);
        
        copy(v: Vec4): Vec4;
        clone(): Vec4;
        add(v: Vec4): Vec4;
        multiplyScalar(s: number): Vec4;
        normalize(): Vec4;
        set(x: number, y: number, z: number, w: number): Vec4;
    }
    
    export class Mat4 {
        elements: Float32Array;
        
        constructor();
        
        // Basic operations
        copy(m: Mat4): Mat4;
        clone(): Mat4;
        identity(): Mat4;
        transpose(): Mat4;
        invert(): Mat4;
        determinant(): number;
        
        // Transformations
        compose(position: Vec3, rotation: Quat, scale: Vec3): Mat4;
        decompose(position: Vec3, rotation: Quat, scale: Vec3): void;
        makeTranslation(x: number, y: number, z: number): Mat4;
        makeRotationX(theta: number): Mat4;
        makeRotationY(theta: number): Mat4;
        makeRotationZ(theta: number): Mat4;
        makeRotationAxis(axis: Vec3, angle: number): Mat4;
        makeScale(x: number, y: number, z: number): Mat4;
        
        // Matrix operations
        multiply(m: Mat4): Mat4;
        premultiply(m: Mat4): Mat4;
        multiplyMatrices(a: Mat4, b: Mat4): Mat4;
        multiplyScalar(s: number): Mat4;
        
        // Camera matrices
        makePerspective(fov: number, aspect: number, near: number, far: number): Mat4;
        makeOrthographic(left: number, right: number, top: number, bottom: number, near: number, far: number): Mat4;
        lookAt(eye: Vec3, target: Vec3, up: Vec3): Mat4;
        
        // Utility
        equals(m: Mat4): boolean;
        fromArray(array: number[], offset?: number): Mat4;
        toArray(array?: number[], offset?: number): number[];
        
        // Static methods
        static multiply(a: Mat4, b: Mat4): Mat4;
        static IDENTITY: Mat4;
    }
    
    export class Quat {
        x: number;
        y: number;
        z: number;
        w: number;
        
        constructor(x?: number, y?: number, z?: number, w?: number);
        
        copy(q: Quat): Quat;
        clone(): Quat;
        identity(): Quat;
        conjugate(): Quat;
        invert(): Quat;
        length(): number;
        normalize(): Quat;
        
        // Operations
        multiply(q: Quat): Quat;
        premultiply(q: Quat): Quat;
        slerp(q: Quat, t: number): Quat;
        
        // Creation
        setFromAxisAngle(axis: Vec3, angle: number): Quat;
        setFromEuler(euler: Euler): Quat;
        setFromRotationMatrix(m: Mat4): Quat;
        
        // Utility
        equals(q: Quat): boolean;
        set(x: number, y: number, z: number, w: number): Quat;
        fromArray(array: number[], offset?: number): Quat;
        toArray(array?: number[], offset?: number): number[];
        
        // Static methods
        static slerp(a: Quat, b: Quat, t: number): Quat;
        static IDENTITY: Quat;
    }
    
    export class Euler {
        x: number;
        y: number;
        z: number;
        order: string;
        
        constructor(x?: number, y?: number, z?: number, order?: string);
        
        copy(e: Euler): Euler;
        clone(): Euler;
        set(x: number, y: number, z: number, order?: string): Euler;
        reorder(newOrder: string): Euler;
        
        // Conversion
        setFromQuaternion(q: Quat, order?: string): Euler;
        setFromRotationMatrix(m: Mat4, order?: string): Euler;
        
        // Utility
        equals(e: Euler): boolean;
        fromArray(array: number[]): Euler;
        toArray(array?: number[], offset?: number): number[];
    }
    
    export class Color {
        r: number;
        g: number;
        b: number;
        
        constructor(color?: number | string | Color);
        
        copy(color: Color): Color;
        clone(): Color;
        
        // Set methods
        set(color: number | string | Color): Color;
        setRGB(r: number, g: number, b: number): Color;
        setHSL(h: number, s: number, l: number): Color;
        setHex(hex: number): Color;
        setStyle(style: string): Color;
        
        // Conversion
        getHex(): number;
        getHexString(): string;
        getHSL(): { h: number; s: number; l: number };
        getStyle(): string;
        
        // Operations
        add(color: Color): Color;
        addScalar(s: number): Color;
        multiply(color: Color): Color;
        multiplyScalar(s: number): Color;
        lerp(color: Color, alpha: number): Color;
        
        // Utility
        equals(color: Color): boolean;
        
        // Static colors
        static WHITE: Color;
        static BLACK: Color;
        static RED: Color;
        static GREEN: Color;
        static BLUE: Color;
        static YELLOW: Color;
        static CYAN: Color;
        static MAGENTA: Color;
    }
    
    // ============ CORE OBJECT TYPES ============
    
    export interface Event {
        type: string;
        target?: any;
        [key: string]: any;
    }
    
    export type EventListener = (event: Event) => void;
    
    export class EventDispatcher {
        addEventListener(type: string, listener: EventListener): void;
        removeEventListener(type: string, listener: EventListener): void;
        dispatchEvent(event: Event): void;
        hasEventListener(type: string, listener: EventListener): boolean;
    }
    
    export interface Object3DParameters {
        name?: string;
        position?: Vec3;
        rotation?: Euler;
        quaternion?: Quat;
        scale?: Vec3;
        visible?: boolean;
        castShadow?: boolean;
        receiveShadow?: boolean;
        frustumCulled?: boolean;
        renderOrder?: number;
        userData?: { [key: string]: any };
    }
    
    export class Object3D extends EventDispatcher {
        id: number;
        uuid: string;
        name: string;
        type: string;
        
        // Transform properties
        position: Vec3;
        rotation: Euler;
        quaternion: Quat;
        scale: Vec3;
        modelViewMatrix: Mat4;
        normalMatrix: Mat4;
        
        // Hierarchy
        parent: Object3D | null;
        children: Object3D[];
        
        // State
        visible: boolean;
        castShadow: boolean;
        receiveShadow: boolean;
        frustumCulled: boolean;
        renderOrder: number;
        matrixAutoUpdate: boolean;
        matrixWorldNeedsUpdate: boolean;
        
        // User data
        userData: { [key: string]: any };
        
        constructor(parameters?: Object3DParameters);
        
        // Hierarchy methods
        add(...object: Object3D[]): void;
        remove(...object: Object3D[]): void;
        getObjectById(id: number): Object3D | null;
        getObjectByName(name: string): Object3D | null;
        getObjectByProperty(name: string, value: any): Object3D | null;
        traverse(callback: (object: Object3D) => void): void;
        traverseVisible(callback: (object: Object3D) => void): void;
        traverseAncestors(callback: (object: Object3D) => void): void;
        
        // Transform methods
        updateMatrix(): void;
        updateMatrixWorld(force?: boolean): void;
        updateWorldMatrix(updateParents?: boolean, updateChildren?: boolean): void;
        
        // Utility methods
        copy(source: Object3D, recursive?: boolean): Object3D;
        clone(recursive?: boolean): Object3D;
        lookAt(target: Vec3 | number, y?: number, z?: number): void;
        raycast(raycaster: Raycaster, intersects: Intersection[]): void;
        
        // Matrix methods
        getWorldPosition(target: Vec3): Vec3;
        getWorldQuaternion(target: Quat): Quat;
        getWorldScale(target: Vec3): Vec3;
        getWorldDirection(target: Vec3): Vec3;
        
        // Static
        static DEFAULT_UP: Vec3;
        static DEFAULT_MATRIX_AUTO_UPDATE: boolean;
    }
    
    export class Group extends Object3D {
        constructor();
        readonly isGroup: true;
    }
    
    export class Scene extends Object3D {
        background: Color | Texture | null;
        environment: Texture | null;
        fog: Fog | FogExp2 | null;
        
        constructor();
        readonly isScene: true;
        
        copy(source: Scene, recursive?: boolean): Scene;
        toJSON(meta?: any): any;
    }
    
    // ============ GEOMETRY TYPES ============
    
    export interface BufferGeometryParameters {
        name?: string;
        index?: BufferAttribute;
        attributes?: { [name: string]: BufferAttribute };
        boundingBox?: Box3;
        boundingSphere?: Sphere;
        drawRange?: { start: number; count: number };
    }
    
    export class BufferGeometry {
        id: number;
        uuid: string;
        name: string;
        type: string;
        
        // Attributes
        index: BufferAttribute | null;
        attributes: { [name: string]: BufferAttribute };
        
        // Bounding volumes
        boundingBox: Box3 | null;
        boundingSphere: Sphere | null;
        
        // Draw range
        drawRange: { start: number; count: number };
        
        // State
        morphAttributes: { [name: string]: BufferAttribute[] } | null;
        
        constructor(parameters?: BufferGeometryParameters);
        
        // Attribute methods
        setAttribute(name: string, attribute: BufferAttribute): BufferGeometry;
        getAttribute(name: string): BufferAttribute | null;
        deleteAttribute(name: string): BufferGeometry;
        hasAttribute(name: string): boolean;
        
        // Index methods
        setIndex(index: BufferAttribute | number[] | null): BufferGeometry;
        
        // Buffer methods
        addGroup(start: number, count: number, materialIndex?: number): void;
        clearGroups(): void;
        
        // Computation methods
        computeBoundingBox(): void;
        computeBoundingSphere(): void;
        computeVertexNormals(): void;
        computeTangents(): void;
        
        // Utility methods
        copy(source: BufferGeometry): BufferGeometry;
        clone(): BufferGeometry;
        dispose(): void;
        toNonIndexed(): BufferGeometry;
        
        // Static
        static fromGeometry(geometry: Geometry): BufferGeometry;
    }
    
    export class BoxGeometry extends BufferGeometry {
        constructor(
            width?: number,
            height?: number,
            depth?: number,
            widthSegments?: number,
            heightSegments?: number,
            depthSegments?: number
        );
        readonly isBoxGeometry: true;
        
        parameters: {
            width: number;
            height: number;
            depth: number;
            widthSegments: number;
            heightSegments: number;
            depthSegments: number;
        };
    }
    
    export class SphereGeometry extends BufferGeometry {
        constructor(
            radius?: number,
            widthSegments?: number,
            heightSegments?: number,
            phiStart?: number,
            phiLength?: number,
            thetaStart?: number,
            thetaLength?: number
        );
        readonly isSphereGeometry: true;
        
        parameters: {
            radius: number;
            widthSegments: number;
            heightSegments: number;
            phiStart: number;
            phiLength: number;
            thetaStart: number;
            thetaLength: number;
        };
    }
    
    export class PlaneGeometry extends BufferGeometry {
        constructor(
            width?: number,
            height?: number,
            widthSegments?: number,
            heightSegments?: number
        );
        readonly isPlaneGeometry: true;
        
        parameters: {
            width: number;
            height: number;
            widthSegments: number;
            heightSegments: number;
        };
    }
    
    // ============ MATERIAL TYPES ============
    
    export interface MaterialParameters {
        name?: string;
        transparent?: boolean;
        opacity?: number;
        alphaTest?: number;
        side?: Side;
        depthTest?: boolean;
        depthWrite?: boolean;
        blending?: Blending;
        blendSrc?: BlendingFactor;
        blendDst?: BlendingFactor;
        blendEquation?: BlendEquation;
        blendSrcAlpha?: BlendingFactor;
        blendDstAlpha?: BlendingFactor;
        blendEquationAlpha?: BlendEquation;
        polygonOffset?: boolean;
        polygonOffsetFactor?: number;
        polygonOffsetUnits?: number;
        stencilWrite?: boolean;
        stencilFunc?: StencilFunc;
        stencilRef?: number;
        stencilMask?: number;
        stencilFail?: StencilOp;
        stencilZFail?: StencilOp;
        stencilZPass?: StencilOp;
    }
    
    export abstract class Material {
        id: number;
        uuid: string;
        name: string;
        type: string;
        
        // Common properties
        transparent: boolean;
        opacity: number;
        alphaTest: number;
        side: Side;
        depthTest: boolean;
        depthWrite: boolean;
        blending: Blending;
        blendSrc: BlendingFactor;
        blendDst: BlendingFactor;
        blendEquation: BlendEquation;
        polygonOffset: boolean;
        polygonOffsetFactor: number;
        polygonOffsetUnits: number;
        
        // State
        needsUpdate: boolean;
        
        constructor(parameters?: MaterialParameters);
        
        // Methods
        copy(source: Material): Material;
        clone(): Material;
        dispose(): void;
        setValues(parameters: MaterialParameters): void;
        
        // Static
        static MaterialIdCount: number;
    }
    
    export interface BasicMaterialParameters extends MaterialParameters {
        color?: Color | string | number;
        map?: Texture | null;
        wireframe?: boolean;
        wireframeLinewidth?: number;
    }
    
    export class BasicMaterial extends Material {
        color: Color;
        map: Texture | null;
        wireframe: boolean;
        wireframeLinewidth: number;
        
        constructor(parameters?: BasicMaterialParameters);
        readonly isBasicMaterial: true;
        
        copy(source: BasicMaterial): BasicMaterial;
    }
    
    export interface LambertMaterialParameters extends BasicMaterialParameters {
        emissive?: Color | string | number;
        emissiveIntensity?: number;
    }
    
    export class LambertMaterial extends Material {
        color: Color;
        emissive: Color;
        emissiveIntensity: number;
        map: Texture | null;
        
        constructor(parameters?: LambertMaterialParameters);
        readonly isLambertMaterial: true;
        
        copy(source: LambertMaterial): LambertMaterial;
    }
    
    export interface StandardMaterialParameters extends LambertMaterialParameters {
        metalness?: number;
        roughness?: number;
        normalMap?: Texture | null;
        normalScale?: Vec2;
        envMap?: Texture | null;
        envMapIntensity?: number;
    }
    
    export class StandardMaterial extends Material {
        color: Color;
        metalness: number;
        roughness: number;
        normalMap: Texture | null;
        normalScale: Vec2;
        envMap: Texture | null;
        envMapIntensity: number;
        
        constructor(parameters?: StandardMaterialParameters);
        readonly isStandardMaterial: true;
        
        copy(source: StandardMaterial): StandardMaterial;
    }
    
    // ============ CAMERA TYPES ============
    
    export abstract class Camera extends Object3D {
        matrixWorldInverse: Mat4;
        projectionMatrix: Mat4;
        projectionMatrixInverse: Mat4;
        
        constructor();
        
        copy(source: Camera, recursive?: boolean): Camera;
        getWorldDirection(target: Vec3): Vec3;
    }
    
    export interface PerspectiveCameraParameters {
        fov?: number;
        aspect?: number;
        near?: number;
        far?: number;
    }
    
    export class PerspectiveCamera extends Camera {
        fov: number;
        aspect: number;
        near: number;
        far: number;
        focus: number;
        view: { enabled: boolean; fullWidth: number; fullHeight: number; offsetX: number; offsetY: number; width: number; height: number } | null;
        filmGauge: number;
        filmOffset: number;
        
        constructor(
            fov?: number,
            aspect?: number,
            near?: number,
            far?: number
        );
        readonly isPerspectiveCamera: true;
        
        // Methods
        copy(source: PerspectiveCamera, recursive?: boolean): PerspectiveCamera;
        setFocalLength(focalLength: number): void;
        getFocalLength(): number;
        getFilmWidth(): number;
        getFilmHeight(): number;
        setViewOffset(fullWidth: number, fullHeight: number, x: number, y: number, width: number, height: number): void;
        clearViewOffset(): void;
        updateProjectionMatrix(): void;
        toJSON(meta?: any): any;
    }
    
    export class OrthographicCamera extends Camera {
        left: number;
        right: number;
        top: number;
        bottom: number;
        near: number;
        far: number;
        zoom: number;
        view: { enabled: boolean; fullWidth: number; fullHeight: number; offsetX: number; offsetY: number; width: number; height: number } | null;
        
        constructor(
            left?: number,
            right?: number,
            top?: number,
            bottom?: number,
            near?: number,
            far?: number
        );
        readonly isOrthographicCamera: true;
        
        // Methods
        copy(source: OrthographicCamera, recursive?: boolean): OrthographicCamera;
        setViewOffset(fullWidth: number, fullHeight: number, x: number, y: number, width: number, height: number): void;
        clearViewOffset(): void;
        updateProjectionMatrix(): void;
    }
    
    // ============ LIGHT TYPES ============
    
    export abstract class Light extends Object3D {
        color: Color;
        intensity: number;
        
        constructor(color?: Color | string | number, intensity?: number);
        
        copy(source: Light, recursive?: boolean): Light;
        dispose(): void;
    }
    
    export class AmbientLight extends Light {
        constructor(color?: Color | string | number, intensity?: number);
        readonly isAmbientLight: true;
        
        copy(source: AmbientLight): AmbientLight;
    }
    
    export class DirectionalLight extends Light {
        target: Object3D;
        shadow: DirectionalLightShadow;
        
        constructor(color?: Color | string | number, intensity?: number);
        readonly isDirectionalLight: true;
        
        copy(source: DirectionalLight): DirectionalLight;
    }
    
    export class PointLight extends Light {
        distance: number;
        decay: number;
        shadow: PointLightShadow;
        
        constructor(color?: Color | string | number, intensity?: number, distance?: number, decay?: number);
        readonly isPointLight: true;
        
        copy(source: PointLight): PointLight;
    }
    
    export class SpotLight extends Light {
        distance: number;
        angle: number;
        penumbra: number;
        decay: number;
        target: Object3D;
        shadow: SpotLightShadow;
        
        constructor(color?: Color | string | number, intensity?: number, distance?: number, angle?: number, penumbra?: number, decay?: number);
        readonly isSpotLight: true;
        
        copy(source: SpotLight): SpotLight;
    }
    
    // ============ TEXTURE TYPES ============
    
    export interface TextureParameters {
        mapping?: Mapping;
        wrapS?: Wrapping;
        wrapT?: Wrapping;
        magFilter?: TextureFilter;
        minFilter?: TextureFilter;
        anisotropy?: number;
        format?: PixelFormat;
        type?: TextureDataType;
        flipY?: boolean;
        premultiplyAlpha?: boolean;
        encoding?: TextureEncoding;
    }
    
    export class Texture {
        id: number;
        uuid: string;
        name: string;
        
        // Image data
        image: any;
        source: any;
        
        // Parameters
        mapping: Mapping;
        wrapS: Wrapping;
        wrapT: Wrapping;
        magFilter: TextureFilter;
        minFilter: TextureFilter;
        anisotropy: number;
        format: PixelFormat;
        type: TextureDataType;
        flipY: boolean;
        premultiplyAlpha: boolean;
        encoding: TextureEncoding;
        
        // State
        version: number;
        needsUpdate: boolean;
        
        constructor(
            image?: HTMLImageElement | HTMLCanvasElement | HTMLVideoElement,
            mapping?: Mapping,
            wrapS?: Wrapping,
            wrapT?: Wrapping,
            magFilter?: TextureFilter,
            minFilter?: TextureFilter,
            format?: PixelFormat,
            type?: TextureDataType,
            anisotropy?: number
        );
        
        // Methods
        copy(source: Texture): Texture;
        clone(): Texture;
        dispose(): void;
        update(): void;
        transformUv(uv: Vec2): Vec2;
        
        // Static
        static DEFAULT_IMAGE: any;
        static DEFAULT_MAPPING: Mapping;
    }
    
    export class ImageTexture extends Texture {
        constructor(
            image?: HTMLImageElement | HTMLCanvasElement | HTMLVideoElement,
            mapping?: Mapping,
            wrapS?: Wrapping,
            wrapT?: Wrapping,
            magFilter?: TextureFilter,
            minFilter?: TextureFilter,
            format?: PixelFormat,
            type?: TextureDataType,
            anisotropy?: number
        );
        readonly isImageTexture: true;
    }
    
    export class CanvasTexture extends Texture {
        constructor(
            canvas?: HTMLCanvasElement | OffscreenCanvas,
            mapping?: Mapping,
            wrapS?: Wrapping,
            wrapT?: Wrapping,
            magFilter?: TextureFilter,
            minFilter?: TextureFilter,
            format?: PixelFormat,
            type?: TextureDataType,
            anisotropy?: number
        );
        readonly isCanvasTexture: true;
    }
    
    // ============ RENDERER TYPES ============
    
    export interface WebGLRendererParameters {
        canvas?: HTMLCanvasElement | OffscreenCanvas;
        context?: WebGLRenderingContext | WebGL2RenderingContext;
        alpha?: boolean;
        antialias?: boolean;
        depth?: boolean;
        stencil?: boolean;
        premultipliedAlpha?: boolean;
        preserveDrawingBuffer?: boolean;
        powerPreference?: string;
        failIfMajorPerformanceCaveat?: boolean;
    }
    
    export class WebGLRenderer {
        domElement: HTMLCanvasElement;
        context: WebGLRenderingContext | WebGL2RenderingContext;
        
        // Capabilities
        autoClear: boolean;
        autoClearColor: boolean;
        autoClearDepth: boolean;
        autoClearStencil: boolean;
        sortObjects: boolean;
        clippingPlanes: any[];
        localClippingEnabled: boolean;
        
        // Output
        outputEncoding: TextureEncoding;
        physicallyCorrectLights: boolean;
        toneMapping: ToneMapping;
        toneMappingExposure: number;
        
        // State
        shadowMap: WebGLShadowMap;
        xr: WebXRManager;
        
        constructor(parameters?: WebGLRendererParameters);
        
        // Render methods
        render(scene: Scene, camera: Camera): void;
        setAnimationLoop(callback: ((time: number) => void) | null): void;
        clear(color?: boolean, depth?: boolean, stencil?: boolean): void;
        
        // Size methods
        setSize(width: number, height: number, updateStyle?: boolean): void;
        setPixelRatio(value?: number): void;
        getSize(target: Vec2): Vec2;
        getPixelRatio(): number;
        
        // Viewport methods
        setViewport(x: number, y: number, width: number, height: number): void;
        setScissor(x: number, y: number, width: number, height: number): void;
        setScissorTest(enable: boolean): void;
        
        // Buffer methods
        setClearColor(color: Color | string | number, alpha?: number): void;
        setClearAlpha(alpha: number): void;
        
        // Texture methods
        initTexture(texture: Texture): void;
        updateTexture(texture: Texture): void;
        
        // Utility methods
        getContext(): WebGLRenderingContext | WebGL2RenderingContext;
        getContextAttributes(): any;
        forceContextLoss(): void;
        dispose(): void;
        
        // Capability queries
        getActiveCubeFace(): number;
        getActiveMipmapLevel(): number;
        getRenderTarget(): RenderTarget | null;
        getCurrentViewport(target: Vec4): Vec4;
        getDrawingBufferSize(target: Vec2): Vec2;
        
        // Information
        info: {
            memory: {
                geometries: number;
                textures: number;
            };
            render: {
                calls: number;
                frame: number;
                lines: number;
                points: number;
                triangles: number;
            };
            programs: WebGLProgram[];
        };
    }
    
    // ============ MESH TYPES ============
    
    export class Mesh extends Object3D {
        geometry: BufferGeometry;
        material: Material | Material[];
        
        constructor(geometry?: BufferGeometry, material?: Material | Material[]);
        readonly isMesh: true;
        
        // Methods
        copy(source: Mesh, recursive?: boolean): Mesh;
        raycast(raycaster: Raycaster, intersects: Intersection[]): void;
        updateMorphTargets(): void;
        
        // Morph targets
        morphTargetInfluences?: number[];
        morphTargetDictionary?: { [key: string]: number };
    }
    
    export class Line extends Object3D {
        geometry: BufferGeometry;
        material: Material;
        
        constructor(geometry?: BufferGeometry, material?: Material);
        readonly isLine: true;
        
        copy(source: Line, recursive?: boolean): Line;
        computeLineDistances(): Line;
        raycast(raycaster: Raycaster, intersects: Intersection[]): void;
    }
    
    export class Points extends Object3D {
        geometry: BufferGeometry;
        material: Material;
        
        constructor(geometry?: BufferGeometry, material?: Material);
        readonly isPoints: true;
        
        copy(source: Points, recursive?: boolean): Points;
        raycast(raycaster: Raycaster, intersects: Intersection[]): void;
    }
    
    // ============ LOADER TYPES ============
    
    export interface LoadingManager {
        onStart?: (url: string, itemsLoaded: number, itemsTotal: number) => void;
        onLoad?: () => void;
        onProgress?: (url: string, itemsLoaded: number, itemsTotal: number) => void;
        onError?: (url: string) => void;
    }
    
    export class TextureLoader {
        constructor(manager?: LoadingManager);
        
        manager: LoadingManager;
        crossOrigin: string;
        withCredentials: boolean;
        path: string;
        
        load(
            url: string,
            onLoad?: (texture: Texture) => void,
            onProgress?: (event: ProgressEvent) => void,
            onError?: (event: ErrorEvent) => void
        ): Texture;
        
        setCrossOrigin(crossOrigin: string): TextureLoader;
        setWithCredentials(value: boolean): TextureLoader;
        setPath(path: string): TextureLoader;
    }
    
    export class GLTFLoader {
        constructor(manager?: LoadingManager);
        
        manager: LoadingManager;
        crossOrigin: string;
        withCredentials: boolean;
        path: string;
        
        load(
            url: string,
            onLoad: (gltf: GLTF) => void,
            onProgress?: (event: ProgressEvent) => void,
            onError?: (event: ErrorEvent) => void
        ): void;
        
        setCrossOrigin(crossOrigin: string): GLTFLoader;
        setWithCredentials(value: boolean): GLTFLoader;
        setPath(path: string): GLTFLoader;
        
        parse(data: ArrayBuffer | string, path: string, onLoad: (gltf: GLTF) => void, onError?: (event: ErrorEvent) => void): void;
    }
    
    export interface GLTF {
        scene: Scene;
        scenes: Scene[];
        cameras: Camera[];
        animations: AnimationClip[];
        asset: {
            version?: string;
            generator?: string;
            copyright?: string;
            [key: string]: any;
        };
    }
    
    // ============ ANIMATION TYPES ============
    
    export class AnimationClip {
        name: string;
        tracks: KeyframeTrack[];
        duration: number;
        uuid: string;
        
        constructor(name?: string, duration?: number, tracks?: KeyframeTrack[]);
        
        // Methods
        resetDuration(): AnimationClip;
        trim(): AnimationClip;
        validate(): boolean;
        optimize(): AnimationClip;
        
        // Static methods
        static parse(json: any): AnimationClip;
        static parseAnimation(animation: any, bones: Object3D[]): AnimationClip;
        static CreateFromMorphTargetSequence(name: string, morphTargetSequence: any[], fps: number, noLoop?: boolean): AnimationClip;
        static findByName(clipArray: AnimationClip[], name: string): AnimationClip | null;
        static CreateClipsFromMorphTargetSequences(morphTargets: any[], fps: number, noLoop?: boolean): AnimationClip[];
        static toJSON(clip: AnimationClip): any;
    }
    
    export class AnimationMixer {
        root: Object3D;
        time: number;
        timeScale: number;
        
        constructor(root: Object3D);
        
        // Methods
        clipAction(clip: AnimationClip, root?: Object3D, blendMode?: string): AnimationAction;
        existingAction(clip: AnimationClip, root?: Object3D): AnimationAction | null;
        stopAllAction(): AnimationMixer;
        update(deltaTime: number): AnimationMixer;
        setTime(timeInSeconds: number): AnimationMixer;
        getRoot(): Object3D;
        uncacheClip(clip: AnimationClip): void;
        uncacheRoot(root: Object3D): void;
        uncacheAction(clip: AnimationClip, root?: Object3D): void;
    }
    
    export class AnimationAction {
        mixer: AnimationMixer;
        clip: AnimationClip;
        localRoot: Object3D;
        loop: AnimationActionLoopStyles;
        time: number;
        timeScale: number;
        weight: number;
        repetitions: number;
        paused: boolean;
        enabled: boolean;
        clampWhenFinished: boolean;
        zeroSlopeAtStart: boolean;
        zeroSlopeAtEnd: boolean;
        
        constructor(mixer: AnimationMixer, clip: AnimationClip, localRoot?: Object3D, blendMode?: string);
        
        // Playback methods
        play(): AnimationAction;
        stop(): AnimationAction;
        reset(): AnimationAction;
        isRunning(): boolean;
        isScheduled(): boolean;
        startAt(time: number): AnimationAction;
        setLoop(mode: AnimationActionLoopStyles, repetitions: number): AnimationAction;
        setEffectiveWeight(weight: number): AnimationAction;
        getEffectiveWeight(): number;
        fadeIn(duration: number): AnimationAction;
        fadeOut(duration: number): AnimationAction;
        crossFadeFrom(fadeOutAction: AnimationAction, duration: number, warp?: boolean): AnimationAction;
        crossFadeTo(fadeInAction: AnimationAction, duration: number, warp?: boolean): AnimationAction;
        stopFading(): AnimationAction;
        setEffectiveTimeScale(timeScale: number): AnimationAction;
        getEffectiveTimeScale(): number;
        setDuration(duration: number): AnimationAction;
        syncWith(action: AnimationAction): AnimationAction;
        halt(duration: number): AnimationAction;
        warp(statTimeScale: number, endTimeScale: number, duration: number): AnimationAction;
        stopWarping(): AnimationAction;
        
        // Property accessors
        getClip(): AnimationClip;
        getMixer(): AnimationMixer;
        getRoot(): Object3D;
    }
    
    // ============ UTILITY TYPES ============
    
    export class Raycaster {
        ray: Ray;
        near: number;
        far: number;
        camera: Camera;
        layers: Layers;
        params: {
            Mesh: any;
            Line: { threshold: number };
            Points: { threshold: number };
            Sprite: any;
        };
        
        constructor(origin?: Vec3, direction?: Vec3, near?: number, far?: number);
        
        set(origin: Vec3, direction: Vec3): void;
        setFromCamera(coords: { x: number; y: number }, camera: Camera): void;
        intersectObject(object: Object3D, recursive?: boolean, intersects?: Intersection[]): Intersection[];
        intersectObjects(objects: Object3D[], recursive?: boolean, intersects?: Intersection[]): Intersection[];
    }
    
    export interface Intersection {
        distance: number;
        distanceToRay?: number;
        point: Vec3;
        index?: number;
        face?: { a: number; b: number; c: number; normal: Vec3 };
        faceIndex?: number;
        uv?: Vec2;
        uv2?: Vec2;
        object: Object3D;
        [key: string]: any;
    }
    
    export class Ray {
        origin: Vec3;
        direction: Vec3;
        
        constructor(origin?: Vec3, direction?: Vec3);
        
        copy(ray: Ray): Ray;
        clone(): Ray;
        set(origin: Vec3, direction: Vec3): Ray;
        at(t: number, target: Vec3): Vec3;
        lookAt(v: Vec3): Ray;
        recast(t: number): Ray;
        closestPointToPoint(point: Vec3, target: Vec3): Vec3;
        distanceToPoint(point: Vec3): number;
        distanceSqToPoint(point: Vec3): number;
        distanceSqToSegment(v0: Vec3, v1: Vec3, optionalPointOnRay?: Vec3, optionalPointOnSegment?: Vec3): number;
        intersectSphere(sphere: Sphere, target: Vec3): Vec3 | null;
        intersectsSphere(sphere: Sphere): boolean;
        distanceToPlane(plane: Plane): number;
        intersectPlane(plane: Plane, target: Vec3): Vec3 | null;
        intersectsPlane(plane: Plane): boolean;
        intersectBox(box: Box3, target: Vec3): Vec3 | null;
        intersectsBox(box: Box3): boolean;
        intersectTriangle(a: Vec3, b: Vec3, c: Vec3, backfaceCulling: boolean, target: Vec3): Vec3 | null;
        applyMatrix4(matrix4: Mat4): Ray;
        equals(ray: Ray): boolean;
    }
    
    export class Box3 {
        min: Vec3;
        max: Vec3;
        
        constructor(min?: Vec3, max?: Vec3);
        
        // Methods
        copy(box: Box3): Box3;
        clone(): Box3;
        set(min: Vec3, max: Vec3): Box3;
        setFromArray(array: number[]): Box3;
        setFromBufferAttribute(attribute: BufferAttribute): Box3;
        setFromPoints(points: Vec3[]): Box3;
        setFromCenterAndSize(center: Vec3, size: Vec3): Box3;
        setFromObject(object: Object3D): Box3;
        
        // Operations
        isEmpty(): boolean;
        getCenter(target: Vec3): Vec3;
        getSize(target: Vec3): Vec3;
        expandByPoint(point: Vec3): Box3;
        expandByVector(vector: Vec3): Box3;
        expandByScalar(scalar: number): Box3;
        containsPoint(point: Vec3): boolean;
        containsBox(box: Box3): boolean;
        getParameter(point: Vec3, target: Vec3): Vec3;
        intersectsBox(box: Box3): boolean;
        intersectsSphere(sphere: Sphere): boolean;
        intersectsPlane(plane: Plane): boolean;
        clampPoint(point: Vec3, target: Vec3): Vec3;
        distanceToPoint(point: Vec3): number;
        getBoundingSphere(target: Sphere): Sphere;
        intersect(box: Box3): Box3;
        union(box: Box3): Box3;
        translate(offset: Vec3): Box3;
        equals(box: Box3): boolean;
        
        // Static
        static EMPTY: Box3;
    }
    
    export class Sphere {
        center: Vec3;
        radius: number;
        
        constructor(center?: Vec3, radius?: number);
        
        // Methods
        copy(sphere: Sphere): Sphere;
        clone(): Sphere;
        set(center: Vec3, radius: number): Sphere;
        setFromPoints(points: Vec3[], optionalCenter?: Vec3): Sphere;
        
        // Operations
        isEmpty(): boolean;
        containsPoint(point: Vec3): boolean;
        distanceToPoint(point: Vec3): number;
        intersectsSphere(sphere: Sphere): boolean;
        intersectsBox(box: Box3): boolean;
        intersectsPlane(plane: Plane): boolean;
        clampPoint(point: Vec3, target: Vec3): Vec3;
        getBoundingBox(target: Box3): Box3;
        
        // Transformations
        applyMatrix4(matrix: Mat4): Sphere;
        translate(offset: Vec3): Sphere;
        expandByPoint(point: Vec3): Sphere;
        union(sphere: Sphere): Sphere;
        equals(sphere: Sphere): boolean;
    }
    
    export class Plane {
        normal: Vec3;
        constant: number;
        
        constructor(normal?: Vec3, constant?: number);
        
        // Methods
        copy(plane: Plane): Plane;
        clone(): Plane;
        set(normal: Vec3, constant: number): Plane;
        setComponents(nx: number, ny: number, nz: number, constant: number): Plane;
        setFromNormalAndCoplanarPoint(normal: Vec3, point: Vec3): Plane;
        setFromCoplanarPoints(a: Vec3, b: Vec3, c: Vec3): Plane;
        
        // Operations
        normalize(): Plane;
        negate(): Plane;
        distanceToPoint(point: Vec3): number;
        distanceToSphere(sphere: Sphere): number;
        projectPoint(point: Vec3, target: Vec3): Vec3;
        intersectLine(line: Line3, target: Vec3): Vec3 | null;
        intersectsLine(line: Line3): boolean;
        intersectsBox(box: Box3): boolean;
        intersectsSphere(sphere: Sphere): boolean;
        
        // Transformations
        coplanarPoint(target: Vec3): Vec3;
        applyMatrix4(matrix: Mat4, optionalNormalMatrix?: Mat3): Plane;
        translate(offset: Vec3): Plane;
        equals(plane: Plane): boolean;
    }
    
    export class Clock {
        autoStart: boolean;
        startTime: number;
        oldTime: number;
        elapsedTime: number;
        running: boolean;
        
        constructor(autoStart?: boolean);
        
        // Methods
        start(): void;
        stop(): void;
        getElapsedTime(): number;
        getDelta(): number;
    }
    
    // ============ ENUM TYPES ============
    
    export enum Side {
        FrontSide = 0,
        BackSide = 1,
        DoubleSide = 2
    }
    
    export enum Blending {
        NoBlending = 0,
        NormalBlending = 1,
        AdditiveBlending = 2,
        SubtractiveBlending = 3,
        MultiplyBlending = 4,
        CustomBlending = 5
    }
    
    export enum BlendingFactor {
        ZeroFactor = 0,
        OneFactor = 1,
        SrcColorFactor = 2,
        OneMinusSrcColorFactor = 3,
        SrcAlphaFactor = 4,
        OneMinusSrcAlphaFactor = 5,
        DstAlphaFactor = 6,
        OneMinusDstAlphaFactor = 7,
        DstColorFactor = 8,
        OneMinusDstColorFactor = 9,
        SrcAlphaSaturateFactor = 10
    }
    
    export enum BlendEquation {
        AddEquation = 100,
        SubtractEquation = 101,
        ReverseSubtractEquation = 102,
        MinEquation = 103,
        MaxEquation = 104
    }
    
    export enum DepthModes {
        NeverDepth = 0,
        AlwaysDepth = 1,
        LessDepth = 2,
        LessEqualDepth = 3,
        EqualDepth = 4,
        GreaterEqualDepth = 5,
        GreaterDepth = 6,
        NotEqualDepth = 7
    }
    
    export enum StencilFunc {
        NeverStencilFunc = 0,
        LessStencilFunc = 1,
        EqualStencilFunc = 2,
        LessEqualStencilFunc = 3,
        GreaterStencilFunc = 4,
        NotEqualStencilFunc = 5,
        GreaterEqualStencilFunc = 6,
        AlwaysStencilFunc = 7
    }
    
    export enum StencilOp {
        ZeroStencilOp = 0,
        KeepStencilOp = 1,
        ReplaceStencilOp = 2,
        IncrementStencilOp = 3,
        DecrementStencilOp = 4,
        IncrementWrapStencilOp = 5,
        DecrementWrapStencilOp = 6,
        InvertStencilOp = 7
    }
    
    export enum Mapping {
        UVMapping = 300,
        CubeReflectionMapping = 301,
        CubeRefractionMapping = 302,
        EquirectangularReflectionMapping = 303,
        EquirectangularRefractionMapping = 304,
        SphericalReflectionMapping = 305,
        CubeUVReflectionMapping = 306,
        CubeUVRefractionMapping = 307
    }
    
    export enum Wrapping {
        RepeatWrapping = 1000,
        ClampToEdgeWrapping = 1001,
        MirroredRepeatWrapping = 1002
    }
    
    export enum TextureFilter {
        NearestFilter = 1003,
        NearestMipmapNearestFilter = 1004,
        NearestMipmapLinearFilter = 1005,
        LinearFilter = 1006,
        LinearMipmapNearestFilter = 1007,
        LinearMipmapLinearFilter = 1008
    }
    
    export enum PixelFormat {
        AlphaFormat = 1010,
        RGBFormat = 1011,
        RGBAFormat = 1012,
        LuminanceFormat = 1013,
        LuminanceAlphaFormat = 1014,
        RGBEFormat = 1015,
        DepthFormat = 1016,
        DepthStencilFormat = 1017,
        RedFormat = 1018,
        RGFormat = 1020,
        RGBAIntegerFormat = 1021,
        RGBIntegerFormat = 1022,
        RedIntegerFormat = 1023
    }
    
    export enum TextureDataType {
        UnsignedByteType = 1009,
        ByteType = 1010,
        ShortType = 1011,
        UnsignedShortType = 1012,
        IntType = 1013,
        UnsignedIntType = 1014,
        FloatType = 1015,
        HalfFloatType = 1016,
        UnsignedShort4444Type = 1017,
        UnsignedShort5551Type = 1018,
        UnsignedInt248Type = 1020
    }
    
    export enum TextureEncoding {
        LinearEncoding = 3000,
        sRGBEncoding = 3001,
        GammaEncoding = 3007,
        RGBEEncoding = 3002,
        LogLuvEncoding = 3003,
        RGBM7Encoding = 3004,
        RGBM16Encoding = 3005,
        RGBDEncoding = 3006
    }
    
    export enum ToneMapping {
        NoToneMapping = 0,
        LinearToneMapping = 1,
        ReinhardToneMapping = 2,
        CineonToneMapping = 3,
        ACESFilmicToneMapping = 4,
        CustomToneMapping = 5
    }
    
    export enum AnimationActionLoopStyles {
        LoopOnce = 2200,
        LoopRepeat = 2201,
        LoopPingPong = 2202
    }
    
    // ============ BUFFER ATTRIBUTE TYPES ============
    
    export class BufferAttribute {
        array: TypedArray;
        itemSize: number;
        count: number;
        normalized: boolean;
        dynamic: boolean;
        updateRange: { offset: number; count: number };
        version: number;
        uuid: string;
        name: string;
        
        constructor(array: TypedArray, itemSize: number, normalized?: boolean);
        
        // Methods
        copy(source: BufferAttribute): BufferAttribute;
        copyAt(index1: number, attribute: BufferAttribute, index2: number): BufferAttribute;
        copyArray(array: TypedArray): BufferAttribute;
        copyColorsArray(colors: Color[]): BufferAttribute;
        copyVector2sArray(vectors: Vec2[]): BufferAttribute;
        copyVector3sArray(vectors: Vec3[]): BufferAttribute;
        copyVector4sArray(vectors: Vec4[]): BufferAttribute;
        set(value: TypedArray, offset?: number): BufferAttribute;
        setX(index: number, x: number): BufferAttribute;
        setY(index: number, y: number): BufferAttribute;
        setZ(index: number, z: number): BufferAttribute;
        setW(index: number, w: number): BufferAttribute;
        setXY(index: number, x: number, y: number): BufferAttribute;
        setXYZ(index: number, x: number, y: number, z: number): BufferAttribute;
        setXYZW(index: number, x: number, y: number, z: number, w: number): BufferAttribute;
        getX(index: number): number;
        getY(index: number): number;
        getZ(index: number): number;
        getW(index: number): number;
        getComponent(index: number, component: number): number;
        setComponent(index: number, component: number, value: number): void;
        fromArray(array: number[], offset?: number): BufferAttribute;
        toJSON(): { itemSize: number; type: string; array: number[]; normalized: boolean };
        clone(): BufferAttribute;
        
        // Utility
        onUpload(callback: () => void): void;
        needsUpdate: boolean;
        
        // Static
        static MAX_SAFE_INTEGER: number;
    }
    
    // ============ MAIN DSRT NAMESPACE ============
    
    export interface DSRTOptions {
        container?: HTMLElement | string;
        renderer?: 'webgl' | 'webgpu' | 'canvas';
        antialias?: boolean;
        alpha?: boolean;
        preserveDrawingBuffer?: boolean;
        logging?: {
            level?: 'debug' | 'info' | 'warn' | 'error' | 'silent';
            performance?: boolean;
        };
    }
    
    export interface DSRTApplication {
        scene: Scene;
        camera: Camera;
        renderer: WebGLRenderer | WebGPURenderer | CanvasRenderer;
        clock: Clock;
        isRunning: boolean;
        
        start(): void;
        stop(): void;
        add(object: Object3D): void;
        remove(object: Object3D): void;
        on(type: string, listener: EventListener): void;
        off(type: string, listener: EventListener): void;
        setBackground(background: Color | Texture | string): void;
        destroy(): void;
    }
    
    export interface CubeOptions {
        size?: number;
        color?: number | string | Color;
        position?: Vec3;
        rotation?: Euler;
        scale?: Vec3;
        material?: Material;
    }
    
    export interface SphereOptions {
        radius?: number;
        color?: number | string | Color;
        position?: Vec3;
        material?: Material;
        segments?: number;
    }
    
    export interface PlaneOptions {
        width?: number;
        height?: number;
        color?: number | string | Color;
        position?: Vec3;
        rotation?: Euler;
        material?: Material;
    }
    
    // Main DSRT export
    const DSRT: {
        // Core initialization
        init(options?: DSRTOptions): Promise<DSRTApplication>;
        readonly VERSION: string;
        readonly info: {
            name: string;
            version: string;
            author: string;
            license: string;
            repository: string;
            description: string;
        };
        
        // Core classes
        Vec2: typeof Vec2;
        Vec3: typeof Vec3;
        Vec4: typeof Vec4;
        Mat4: typeof Mat4;
        Quat: typeof Quat;
        Euler: typeof Euler;
        Color: typeof Color;
        Object3D: typeof Object3D;
        Scene: typeof Scene;
        Group: typeof Group;
        Mesh: typeof Mesh;
        Line: typeof Line;
        Points: typeof Points;
        BufferGeometry: typeof BufferGeometry;
        BoxGeometry: typeof BoxGeometry;
        SphereGeometry: typeof SphereGeometry;
        PlaneGeometry: typeof PlaneGeometry;
        Material: typeof Material;
        BasicMaterial: typeof BasicMaterial;
        LambertMaterial: typeof LambertMaterial;
        StandardMaterial: typeof StandardMaterial;
        Camera: typeof Camera;
        PerspectiveCamera: typeof PerspectiveCamera;
        OrthographicCamera: typeof OrthographicCamera;
        Light: typeof Light;
        AmbientLight: typeof AmbientLight;
        DirectionalLight: typeof DirectionalLight;
        PointLight: typeof PointLight;
        SpotLight: typeof SpotLight;
        Texture: typeof Texture;
        ImageTexture: typeof ImageTexture;
        CanvasTexture: typeof CanvasTexture;
        WebGLRenderer: typeof WebGLRenderer;
        TextureLoader: typeof TextureLoader;
        GLTFLoader: typeof GLTFLoader;
        AnimationMixer: typeof AnimationMixer;
        AnimationClip: typeof AnimationClip;
        AnimationAction: typeof AnimationAction;
        Raycaster: typeof Raycaster;
        Ray: typeof Ray;
        Box3: typeof Box3;
        Sphere: typeof Sphere;
        Plane: typeof Plane;
        Clock: typeof Clock;
        EventDispatcher: typeof EventDispatcher;
        
        // Utility classes
        Math: any; // Math utilities
        ColorUtils: any;
        GeometryUtils: any;
        
        // Constants
        Constants: any;
        EngineConstants: {
            RenderMode: { SOLID: number; WIREFRAME: number; POINTS: number };
            Side: typeof Side;
            BlendMode: any;
            ShadowType: any;
            TextureFormat: any;
            TextureType: any;
            WrapMode: typeof Wrapping;
            FilterMode: typeof TextureFilter;
        };
        
        // Utility functions
        degToRad(degrees: number): number;
        radToDeg(radians: number): number;
        randomColor(): Color;
        createGradientTexture(colors: (string | Color | number)[], width?: number, height?: number): Texture;
        
        // Factory methods
        createCube(options?: CubeOptions): Mesh;
        createSphere(options?: SphereOptions): Mesh;
        createPlane(options?: PlaneOptions): Mesh;
        createScene(options?: any): { scene: Scene; camera: Camera; renderer: WebGLRenderer; animate: (callback?: () => void) => void };
        createDemoScene(options?: any): Scene;
        createGridHelper(options?: any): Object3D;
        createAxesHelper(options?: any): Object3D;
        
        // Loading methods
        loadTexture(url: string, options?: any): Promise<Texture>;
        loadModel(url: string, options?: any): Promise<Object3D>;
        
        // Module management
        require(moduleName: string): Promise<any>;
        hasModule(moduleName: string): boolean;
        getModuleInfo(moduleName: string): any;
        getStats(): any;
        
        // Plugin system
        registerModule(name: string, config: any): any;
        use(name: string, plugin: (dsrt: any) => void): void;
        
        // Examples
        quickStart(container?: HTMLElement | string): Promise<DSRTApplication>;
        modelViewer(container?: HTMLElement | string, modelUrl?: string): Promise<DSRTApplication>;
        particleDemo(container?: HTMLElement | string): Promise<DSRTApplication>;
        
        // Application class
        Application: new (config?: DSRTOptions) => DSRTApplication;
    };
    
    export default DSRT;
}
