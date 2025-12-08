// Editor Bundle (700KB)
// Full engine + editor tools

// Export semua dari EngineFull
export * from './EngineFull.js';

// TOOLS_LAYER/EDITOR_SYSTEM
export * from '../../src/TOOLS_LAYER/EDITOR_SYSTEM/Editor.js';
export * from '../../src/TOOLS_LAYER/EDITOR_SYSTEM/SceneGraph.js';
export * from '../../src/TOOLS_LAYER/EDITOR_SYSTEM/Inspector.js';
export * from '../../src/TOOLS_LAYER/EDITOR_SYSTEM/Hierarchy.js';
export * from '../../src/TOOLS_LAYER/EDITOR_SYSTEM/Project.js';
export * from '../../src/TOOLS_LAYER/EDITOR_SYSTEM/Console.js';
export * from '../../src/TOOLS_LAYER/EDITOR_SYSTEM/Timeline.js';
export * from '../../src/TOOLS_LAYER/EDITOR_SYSTEM/AnimationEditor.js';
export * from '../../src/TOOLS_LAYER/EDITOR_SYSTEM/MaterialEditor.js';
export * from '../../src/TOOLS_LAYER/EDITOR_SYSTEM/ShaderEditor.js';
export * from '../../src/TOOLS_LAYER/EDITOR_SYSTEM/ParticleEditor.js';
export * from '../../src/TOOLS_LAYER/EDITOR_SYSTEM/TerrainEditor.js';
export * from '../../src/TOOLS_LAYER/EDITOR_SYSTEM/LightingEditor.js';
export * from '../../src/TOOLS_LAYER/EDITOR_SYSTEM/PhysicsEditor.js';
export * from '../../src/TOOLS_LAYER/EDITOR_SYSTEM/AIEditor.js';
export * from '../../src/TOOLS_LAYER/EDITOR_SYSTEM/UIEditor.js';
export * from '../../src/TOOLS_LAYER/EDITOR_SYSTEM/ScriptEditor.js';
export * from '../../src/TOOLS_LAYER/EDITOR_SYSTEM/VisualScriptEditor.js';
export * from '../../src/TOOLS_LAYER/EDITOR_SYSTEM/EditorUtils.js';
export * from '../../src/TOOLS_LAYER/EDITOR_SYSTEM/EditorSerializer.js';
export * from '../../src/TOOLS_LAYER/EDITOR_SYSTEM/EditorDeserializer.js';

// TOOLS_LAYER/DEBUG_SYSTEM
export * from '../../src/TOOLS_LAYER/DEBUG_SYSTEM/Stats.js';
export * from '../../src/TOOLS_LAYER/DEBUG_SYSTEM/Profiler.js';
export * from '../../src/TOOLS_LAYER/DEBUG_SYSTEM/MemoryDebugger.js';
export * from '../../src/TOOLS_LAYER/DEBUG_SYSTEM/PerformanceMonitor.js';
export * from '../../src/TOOLS_LAYER/DEBUG_SYSTEM/FPSMonitor.js';
export * from '../../src/TOOLS_LAYER/DEBUG_SYSTEM/NetworkMonitor.js';
export * from '../../src/TOOLS_LAYER/DEBUG_SYSTEM/PhysicsDebugger.js';
export * from '../../src/TOOLS_LAYER/DEBUG_SYSTEM/RenderingDebugger.js';
export * from '../../src/TOOLS_LAYER/DEBUG_SYSTEM/AudioDebugger.js';
export * from '../../src/TOOLS_LAYER/DEBUG_SYSTEM/InputDebugger.js';
export * from '../../src/TOOLS_LAYER/DEBUG_SYSTEM/AIDebugger.js';
export * from '../../src/TOOLS_LAYER/DEBUG_SYSTEM/UIDebugger.js';
export * from '../../src/TOOLS_LAYER/DEBUG_SYSTEM/ScriptDebugger.js';
export * from '../../src/TOOLS_LAYER/DEBUG_SYSTEM/DebugUtils.js';

// TOOLS_LAYER/BUILD_SYSTEM
export * from '../../src/TOOLS_LAYER/BUILD_SYSTEM/Builder.js';
export * from '../../src/TOOLS_LAYER/BUILD_SYSTEM/Packager.js';
export * from '../../src/TOOLS_LAYER/BUILD_SYSTEM/Optimizer.js';
export * from '../../src/TOOLS_LAYER/BUILD_SYSTEM/Validator.js';
export * from '../../src/TOOLS_LAYER/BUILD_SYSTEM/Tester.js';
export * from '../../src/TOOLS_LAYER/BUILD_SYSTEM/Deployer.js';
export * from '../../src/TOOLS_LAYER/BUILD_SYSTEM/BuildUtils.js';

// TOOLS_LAYER/UTILITIES_SYSTEM (editor specific)
export * from '../../src/TOOLS_LAYER/UTILITIES_SYSTEM/GeometryUtils.js';
export * from '../../src/TOOLS_LAYER/UTILITIES_SYSTEM/MaterialUtils.js';
export * from '../../src/TOOLS_LAYER/UTILITIES_SYSTEM/TextureUtils.js';
export * from '../../src/TOOLS_LAYER/UTILITIES_SYSTEM/ShaderUtils.js';
export * from '../../src/TOOLS_LAYER/UTILITIES_SYSTEM/AnimationUtils.js';
export * from '../../src/TOOLS_LAYER/UTILITIES_SYSTEM/PhysicsUtils.js';
export * from '../../src/TOOLS_LAYER/UTILITIES_SYSTEM/EditorUtils.js';
export * from '../../src/TOOLS_LAYER/UTILITIES_SYSTEM/DebugUtils.js';
export * from '../../src/TOOLS_LAYER/UTILITIES_SYSTEM/BuildUtils.js';

// EXTENSIONS_LAYER/EXPORTERS (editor specific)
export * from '../../src/EXTENSIONS_LAYER/EXPORTERS_SYSTEM/GLTFExporter.js';
export * from '../../src/EXTENSIONS_LAYER/EXPORTERS_SYSTEM/OBJExporter.js';
export * from '../../src/EXTENSIONS_LAYER/EXPORTERS_SYSTEM/STLExporter.js';
export * from '../../src/EXTENSIONS_LAYER/EXPORTERS_SYSTEM/PLYExporter.js';
export * from '../../src/EXTENSIONS_LAYER/EXPORTERS_SYSTEM/VTKExporter.js';
export * from '../../src/EXTENSIONS_LAYER/EXPORTERS_SYSTEM/ColladaExporter.js';
export * from '../../src/EXTENSIONS_LAYER/EXPORTERS_SYSTEM/USDZExporter.js';
export * from '../../src/EXTENSIONS_LAYER/EXPORTERS_SYSTEM/BufferGeometryExporter.js';
export * from '../../src/EXTENSIONS_LAYER/EXPORTERS_SYSTEM/MaterialExporter.js';
export * from '../../src/EXTENSIONS_LAYER/EXPORTERS_SYSTEM/SceneExporter.js';
export * from '../../src/EXTENSIONS_LAYER/EXPORTERS_SYSTEM/AnimationExporter.js';
export * from '../../src/EXTENSIONS_LAYER/EXPORTERS_SYSTEM/ExportersUtils.js';

// EXTENSIONS_LAYER/CONTROLS (editor specific)
export * from '../../src/EXTENSIONS_LAYER/CONTROLS_SYSTEM/TransformControls.js';
export * from '../../src/EXTENSIONS_LAYER/CONTROLS_SYSTEM/DragControls.js';
export * from '../../src/EXTENSIONS_LAYER/CONTROLS_SYSTEM/SelectionControls.js';

// GAME_LOGIC_LAYER/PREFABS (editor specific)
export * from '../../src/GAME_LOGIC_LAYER/PREFABS_SYSTEM/Player.prefab.js';
export * from '../../src/GAME_LOGIC_LAYER/PREFABS_SYSTEM/Enemy_Orc.prefab.js';
export * from '../../src/GAME_LOGIC_LAYER/PREFABS_SYSTEM/Enemy_Goblin.prefab.js';
export * from '../../src/GAME_LOGIC_LAYER/PREFABS_SYSTEM/NPC_Merchant.prefab.js';
export * from '../../src/GAME_LOGIC_LAYER/PREFABS_SYSTEM/Chest.prefab.js';
export * from '../../src/GAME_LOGIC_LAYER/PREFABS_SYSTEM/Door.prefab.js';
export * from '../../src/GAME_LOGIC_LAYER/PREFABS_SYSTEM/Torch.prefab.js';
export * from '../../src/GAME_LOGIC_LAYER/PREFABS_SYSTEM/Tree.prefab.js';
export * from '../../src/GAME_LOGIC_LAYER/PREFABS_SYSTEM/Rock.prefab.js';
export * from '../../src/GAME_LOGIC_LAYER/PREFABS_SYSTEM/Portal.prefab.js';
export * from '../../src/GAME_LOGIC_LAYER/PREFABS_SYSTEM/PrefabsUtils.js';

// CONTENT_LAYER/SCENES (editor specific)
export * from '../../src/CONTENT_LAYER/SCENES_SYSTEM/MainMenu.js';
export * from '../../src/CONTENT_LAYER/SCENES_SYSTEM/Level1.js';
export * from '../../src/CONTENT_LAYER/SCENES_SYSTEM/Level2.js';
export * from '../../src/CONTENT_LAYER/SCENES_SYSTEM/City.js';
export * from '../../src/CONTENT_LAYER/SCENES_SYSTEM/Forest.js';
export * from '../../src/CONTENT_LAYER/SCENES_SYSTEM/Dungeon1.js';
export * from '../../src/CONTENT_LAYER/SCENES_SYSTEM/ScenesUtils.js';

// CONTENT_LAYER/DATA_SYSTEM (editor specific)
export * from '../../src/CONTENT_LAYER/DATA_SYSTEM/DataUtils.js';

// CONTENT_LAYER/CONFIG_SYSTEM (editor specific)
export * from '../../src/CONTENT_LAYER/CONFIG_SYSTEM/GameConfig.js';
export * from '../../src/CONTENT_LAYER/CONFIG_SYSTEM/GraphicsConfig.js';
export * from '../../src/CONTENT_LAYER/CONFIG_SYSTEM/AudioConfig.js';
export * from '../../src/CONTENT_LAYER/CONFIG_SYSTEM/InputConfig.js';
export * from '../../src/CONTENT_LAYER/CONFIG_SYSTEM/PhysicsConfig.js';
export * from '../../src/CONTENT_LAYER/CONFIG_SYSTEM/ConfigUtils.js';

// Editor-specific helper classes
export class EditorHotkeys {
  static SAVE = 'Ctrl+S';
  static UNDO = 'Ctrl+Z';
  static REDO = 'Ctrl+Y';
  static COPY = 'Ctrl+C';
  static PASTE = 'Ctrl+V';
  static DELETE = 'Delete';
  static DUPLICATE = 'Ctrl+D';
  static SELECT_ALL = 'Ctrl+A';
  static DESELECT_ALL = 'Ctrl+Shift+A';
  static FOCUS_SELECTION = 'F';
  static TOGGLE_WIREFRAME = 'Ctrl+W';
  static TOGGLE_BOUNDS = 'Ctrl+B';
  static TOGGLE_GRID = 'Ctrl+G';
  static TOGGLE_AXES = 'Ctrl+X';
  static TOGGLE_STATS = 'Ctrl+Shift+S';
  static PLAY_MODE = 'Ctrl+P';
  static PAUSE_MODE = 'Ctrl+Shift+P';
  static STEP_MODE = 'Ctrl+Alt+P';
}

export class EditorSettings {
  static DEFAULT = {
    gridSize: 10,
    gridDivisions: 10,
    gridColor: 0x888888,
    gridCenterColor: 0x666666,
    axesSize: 1,
    snapSize: 0.25,
    angleSnap: 15,
    scaleSnap: 0.1,
    showStats: true,
    showHelpers: true,
    wireframeMode: false,
    boundsMode: false,
    autoSave: true,
    autoSaveInterval: 300000, // 5 minutes
    backupCount: 10,
    undoSteps: 100,
    defaultMaterial: 'MeshStandardMaterial',
    defaultTextureSize: { width: 1024, height: 1024 },
    defaultLightIntensity: 1,
    defaultAmbientColor: 0x404040,
    defaultSkyColor: 0x87CEEB,
    defaultGroundColor: 0x808080
  };
}

// Editor utility functions
export function createEditorScene() {
  return {
    name: 'New Scene',
    objects: [],
    lights: [],
    cameras: [],
    settings: {
      ambientLight: { color: 0x404040, intensity: 1 },
      fog: { enabled: false, color: 0xffffff, near: 1, far: 1000 },
      skybox: { enabled: false, texture: null },
      physics: { enabled: true, gravity: { x: 0, y: -9.81, z: 0 } }
    },
    metadata: {
      created: Date.now(),
      modified: Date.now(),
      version: '1.0.0',
      author: 'Editor',
      description: ''
    }
  };
}

export function validateScene(scene) {
  const errors = [];
  
  if (!scene.name || scene.name.trim() === '') {
    errors.push('Scene name is required');
  }
  
  if (!Array.isArray(scene.objects)) {
    errors.push('Scene objects must be an array');
  }
  
  if (!Array.isArray(scene.lights)) {
    errors.push('Scene lights must be an array');
  }
  
  if (!Array.isArray(scene.cameras)) {
    errors.push('Scene cameras must be an array');
  }
  
  if (!scene.settings) {
    errors.push('Scene settings are required');
  }
  
  if (!scene.metadata) {
    errors.push('Scene metadata is required');
  }
  
  return {
    valid: errors.length === 0,
    errors: errors
  };
}

// Total: ~600-700 file exports
