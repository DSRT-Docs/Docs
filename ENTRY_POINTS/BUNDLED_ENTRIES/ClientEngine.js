// Client-side Bundle (400KB)
// Client optimized (rendering + networking + UI)

// Export semua dari Engine3D
export * from './Engine3D.js';

// NETWORKING_LAYER (client-side)
export * from '../../src/NETWORKING_LAYER/CORE_SYSTEM/Client.js';
export * from '../../src/NETWORKING_LAYER/CORE_SYSTEM/Connection.js';
export * from '../../src/NETWORKING_LAYER/CORE_SYSTEM/NetworkUtils.js';

export * from '../../src/NETWORKING_LAYER/PROTOCOLS_SYSTEM/WebSocketProtocol.js';
export * from '../../src/NETWORKING_LAYER/PROTOCOLS_SYSTEM/WebRTCProtocol.js';
export * from '../../src/NETWORKING_LAYER/PROTOCOLS_SYSTEM/HTTPProtocol.js';
export * from '../../src/NETWORKING_LAYER/PROTOCOLS_SYSTEM/WebTransportProtocol.js';

export * from '../../src/NETWORKING_LAYER/SYNCHRONIZATION_SYSTEM/StateSynchronizer.js';
export * from '../../src/NETWORKING_LAYER/SYNCHRONIZATION_SYSTEM/SnapshotInterpolation.js';
export * from '../../src/NETWORKING_LAYER/SYNCHRONIZATION_SYSTEM/Prediction.js';
export * from '../../src/NETWORKING_LAYER/SYNCHRONIZATION_SYSTEM/Reconciliation.js';
export * from '../../src/NETWORKING_LAYER/SYNCHRONIZATION_SYSTEM/Interpolation.js';
export * from '../../src/NETWORKING_LAYER/SYNCHRONIZATION_SYSTEM/Smoothing.js';

export * from '../../src/NETWORKING_LAYER/MESSAGING_SYSTEM/Message.js';
export * from '../../src/NETWORKING_LAYER/MESSAGING_SYSTEM/RPC.js';
export * from '../../src/NETWORKING_LAYER/MESSAGING_SYSTEM/EventMessage.js';
export * from '../../src/NETWORKING_LAYER/MESSAGING_SYSTEM/CommandMessage.js';
export * from '../../src/NETWORKING_LAYER/MESSAGING_SYSTEM/StateMessage.js';
export * from '../../src/NETWORKING_LAYER/MESSAGING_SYSTEM/ChatMessage.js';
export * from '../../src/NETWORKING_LAYER/MESSAGING_SYSTEM/VoiceMessage.js';
export * from '../../src/NETWORKING_LAYER/MESSAGING_SYSTEM/MessageBus.js';
export * from '../../src/NETWORKING_LAYER/MESSAGING_SYSTEM/MessageQueue.js';
export * from '../../src/NETWORKING_LAYER/MESSAGING_SYSTEM/MessageFilter.js';
export * from '../../src/NETWORKING_LAYER/MESSAGING_SYSTEM/MessageValidator.js';

// UI_LAYER (client-side complete)
export * from '../../src/UI_LAYER/CORE_SYSTEM/UIElement.js';
export * from '../../src/UI_LAYER/CORE_SYSTEM/UIManager.js';
export * from '../../src/UI_LAYER/CORE_SYSTEM/UIRenderer.js';
export * from '../../src/UI_LAYER/CORE_SYSTEM/UIStyles.js';
export * from '../../src/UI_LAYER/CORE_SYSTEM/UIUtils.js';

export * from '../../src/UI_LAYER/COMPONENTS_SYSTEM/Panel.js';
export * from '../../src/UI_LAYER/COMPONENTS_SYSTEM/Button.js';
export * from '../../src/UI_LAYER/COMPONENTS_SYSTEM/Label.js';
export * from '../../src/UI_LAYER/COMPONENTS_SYSTEM/Image.js';
export * from '../../src/UI_LAYER/COMPONENTS_SYSTEM/Slider.js';
export * from '../../src/UI_LAYER/COMPONENTS_SYSTEM/ProgressBar.js';
export * from '../../src/UI_LAYER/COMPONENTS_SYSTEM/TextInput.js';
export * from '../../src/UI_LAYER/COMPONENTS_SYSTEM/TextArea.js';
export * from '../../src/UI_LAYER/COMPONENTS_SYSTEM/Dropdown.js';
export * from '../../src/UI_LAYER/COMPONENTS_SYSTEM/Checkbox.js';
export * from '../../src/UI_LAYER/COMPONENTS_SYSTEM/RadioButton.js';
export * from '../../src/UI_LAYER/COMPONENTS_SYSTEM/Toggle.js';
export * from '../../src/UI_LAYER/COMPONENTS_SYSTEM/ScrollView.js';
export * from '../../src/UI_LAYER/COMPONENTS_SYSTEM/ListView.js';
export * from '../../src/UI_LAYER/COMPONENTS_SYSTEM/GridView.js';
export * from '../../src/UI_LAYER/COMPONENTS_SYSTEM/TabPanel.js';
export * from '../../src/UI_LAYER/COMPONENTS_SYSTEM/Menu.js';
export * from '../../src/UI_LAYER/COMPONENTS_SYSTEM/Toolbar.js';
export * from '../../src/UI_LAYER/COMPONENTS_SYSTEM/StatusBar.js';
export * from '../../src/UI_LAYER/COMPONENTS_SYSTEM/Tooltip.js';
export * from '../../src/UI_LAYER/COMPONENTS_SYSTEM/Modal.js';
export * from '../../src/UI_LAYER/COMPONENTS_SYSTEM/Popup.js';
export * from '../../src/UI_LAYER/COMPONENTS_SYSTEM/Notification.js';

export * from '../../src/UI_LAYER/SCREENS_SYSTEM/MainMenu.js';
export * from '../../src/UI_LAYER/SCREENS_SYSTEM/HUD.js';
export * from '../../src/UI_LAYER/SCREENS_SYSTEM/InventoryScreen.js';
export * from '../../src/UI_LAYER/SCREENS_SYSTEM/CharacterScreen.js';
export * from '../../src/UI_LAYER/SCREENS_SYSTEM/SkillScreen.js';
export * from '../../src/UI_LAYER/SCREENS_SYSTEM/SpellScreen.js';
export * from '../../src/UI_LAYER/SCREENS_SYSTEM/QuestScreen.js';
export * from '../../src/UI_LAYER/SCREENS_SYSTEM/MapScreen.js';
export * from '../../src/UI_LAYER/SCREENS_SYSTEM/JournalScreen.js';
export * from '../../src/UI_LAYER/SCREENS_SYSTEM/OptionsScreen.js';
export * from '../../src/UI_LAYER/SCREENS_SYSTEM/PauseMenu.js';
export * from '../../src/UI_LAYER/SCREENS_SYSTEM/GameOverScreen.js';
export * from '../../src/UI_LAYER/SCREENS_SYSTEM/VictoryScreen.js';
export * from '../../src/UI_LAYER/SCREENS_SYSTEM/LoadingScreen.js';
export * from '../../src/UI_LAYER/SCREENS_SYSTEM/SplashScreen.js';
export * from '../../src/UI_LAYER/SCREENS_SYSTEM/CreditsScreen.js';
export * from '../../src/UI_LAYER/SCREENS_SYSTEM/StoreScreen.js';
export * from '../../src/UI_LAYER/SCREENS_SYSTEM/CraftingScreen.js';

export * from '../../src/UI_LAYER/3D_UI_SYSTEM/Canvas3D.js';
export * from '../../src/UI_LAYER/3D_UI_SYSTEM/Panel3D.js';
export * from '../../src/UI_LAYER/3D_UI_SYSTEM/Button3D.js';
export * from '../../src/UI_LAYER/3D_UI_SYSTEM/Label3D.js';
export * from '../../src/UI_LAYER/3D_UI_SYSTEM/Image3D.js';
export * from '../../src/UI_LAYER/3D_UI_SYSTEM/Slider3D.js';
export * from '../../src/UI_LAYER/3D_UI_SYSTEM/ProgressBar3D.js';

// AUDIO_SYSTEM (client-side complete)
export * from '../../src/CORE_ENGINE/AUDIO_SYSTEM/Audio.js';
export * from '../../src/CORE_ENGINE/AUDIO_SYSTEM/AudioListener.js';
export * from '../../src/CORE_ENGINE/AUDIO_SYSTEM/AudioContext.js';
export * from '../../src/CORE_ENGINE/AUDIO_SYSTEM/AudioAnalyser.js';
export * from '../../src/CORE_ENGINE/AUDIO_SYSTEM/PositionalAudio.js';
export * from '../../src/CORE_ENGINE/AUDIO_SYSTEM/AudioBuffer.js';
export * from '../../src/CORE_ENGINE/AUDIO_SYSTEM/AudioLoader.js';

export * from '../../src/CORE_ENGINE/AUDIO_SYSTEM/SPATIAL_AUDIO/SpatialAudio.js';
export * from '../../src/CORE_ENGINE/AUDIO_SYSTEM/SPATIAL_AUDIO/AudioZone.js';
export * from '../../src/CORE_ENGINE/AUDIO_SYSTEM/SPATIAL_AUDIO/AudioOcclusion.js';
export * from '../../src/CORE_ENGINE/AUDIO_SYSTEM/SPATIAL_AUDIO/AudioReverb.js';
export * from '../../src/CORE_ENGINE/AUDIO_SYSTEM/SPATIAL_AUDIO/AudioDoppler.js';

export * from '../../src/CORE_ENGINE/AUDIO_SYSTEM/EFFECTS_SYSTEM/ReverbEffect.js';
export * from '../../src/CORE_ENGINE/AUDIO_SYSTEM/EFFECTS_SYSTEM/FilterEffect.js';
export * from '../../src/CORE_ENGINE/AUDIO_SYSTEM/EFFECTS_SYSTEM/EqualizerEffect.js';
export * from '../../src/CORE_ENGINE/AUDIO_SYSTEM/EFFECTS_SYSTEM/CompressorEffect.js';
export * from '../../src/CORE_ENGINE/AUDIO_SYSTEM/EFFECTS_SYSTEM/DelayEffect.js';
export * from '../../src/CORE_ENGINE/AUDIO_SYSTEM/EFFECTS_SYSTEM/DistortionEffect.js';
export * from '../../src/CORE_ENGINE/AUDIO_SYSTEM/EFFECTS_SYSTEM/ChorusEffect.js';

export * from '../../src/CORE_ENGINE/AUDIO_SYSTEM/SYNTHESIS_SYSTEM/Synthesizer.js';
export * from '../../src/CORE_ENGINE/AUDIO_SYSTEM/SYNTHESIS_SYSTEM/Oscillator.js';
export * from '../../src/CORE_ENGINE/AUDIO_SYSTEM/SYNTHESIS_SYSTEM/Sampler.js';
export * from '../../src/CORE_ENGINE/AUDIO_SYSTEM/SYNTHESIS_SYSTEM/Envelope.js';
export * from '../../src/CORE_ENGINE/AUDIO_SYSTEM/SYNTHESIS_SYSTEM/LFO.js';
export * from '../../src/CORE_ENGINE/AUDIO_SYSTEM/SYNTHESIS_SYSTEM/Filter.js';

// INPUT_SYSTEM (client-side complete)
export * from '../../src/CORE_ENGINE/INPUT_SYSTEM/InputManager.js';
export * from '../../src/CORE_ENGINE/INPUT_SYSTEM/InputDevice.js';
export * from '../../src/CORE_ENGINE/INPUT_SYSTEM/InputEvent.js';
export * from '../../src/CORE_ENGINE/INPUT_SYSTEM/InputMapping.js';

export * from '../../src/CORE_ENGINE/INPUT_SYSTEM/DEVICES_SYSTEM/Keyboard.js';
export * from '../../src/CORE_ENGINE/INPUT_SYSTEM/DEVICES_SYSTEM/Mouse.js';
export * from '../../src/CORE_ENGINE/INPUT_SYSTEM/DEVICES_SYSTEM/Touch.js';
export * from '../../src/CORE_ENGINE/INPUT_SYSTEM/DEVICES_SYSTEM/Gamepad.js';
export * from '../../src/CORE_ENGINE/INPUT_SYSTEM/DEVICES_SYSTEM/Gyroscope.js';
export * from '../../src/CORE_ENGINE/INPUT_SYSTEM/DEVICES_SYSTEM/Accelerometer.js';
export * from '../../src/CORE_ENGINE/INPUT_SYSTEM/DEVICES_SYSTEM/VRController.js';
export * from '../../src/CORE_ENGINE/INPUT_SYSTEM/DEVICES_SYSTEM/ARController.js';

export * from '../../src/CORE_ENGINE/INPUT_SYSTEM/GESTURES_SYSTEM/GestureRecognizer.js';
export * from '../../src/CORE_ENGINE/INPUT_SYSTEM/GESTURES_SYSTEM/TapGesture.js';
export * from '../../src/CORE_ENGINE/INPUT_SYSTEM/GESTURES_SYSTEM/DoubleTapGesture.js';
export * from '../../src/CORE_ENGINE/INPUT_SYSTEM/GESTURES_SYSTEM/LongPressGesture.js';
export * from '../../src/CORE_ENGINE/INPUT_SYSTEM/GESTURES_SYSTEM/PanGesture.js';
export * from '../../src/CORE_ENGINE/INPUT_SYSTEM/GESTURES_SYSTEM/PinchGesture.js';
export * from '../../src/CORE_ENGINE/INPUT_SYSTEM/GESTURES_SYSTEM/RotateGesture.js';
export * from '../../src/CORE_ENGINE/INPUT_SYSTEM/GESTURES_SYSTEM/SwipeGesture.js';

export * from '../../src/CORE_ENGINE/INPUT_SYSTEM/HANDLERS_SYSTEM/PointerHandler.js';
export * from '../../src/CORE_ENGINE/INPUT_SYSTEM/HANDLERS_SYSTEM/KeyboardHandler.js';
export * from '../../src/CORE_ENGINE/INPUT_SYSTEM/HANDLERS_SYSTEM/GamepadHandler.js';
export * from '../../src/CORE_ENGINE/INPUT_SYSTEM/HANDLERS_SYSTEM/VRHandler.js';
export * from '../../src/CORE_ENGINE/INPUT_SYSTEM/HANDLERS_SYSTEM/ARHandler.js';
export * from '../../src/CORE_ENGINE/INPUT_SYSTEM/HANDLERS_SYSTEM/CameraHandler.js';
export * from '../../src/CORE_ENGINE/INPUT_SYSTEM/HANDLERS_SYSTEM/CharacterHandler.js';
export * from '../../src/CORE_ENGINE/INPUT_SYSTEM/HANDLERS_SYSTEM/UIHandler.js';

// FRAMEWORK_LAYER (client-side minimal)
export * from '../../src/FRAMEWORK_LAYER/ECS_SYSTEM/World.js';
export * from '../../src/FRAMEWORK_LAYER/ECS_SYSTEM/Entity.js';
export * from '../../src/FRAMEWORK_LAYER/ECS_SYSTEM/Component.js';
export * from '../../src/FRAMEWORK_LAYER/ECS_SYSTEM/System.js';
export * from '../../src/FRAMEWORK_LAYER/ECS_SYSTEM/Query.js';

export * from '../../src/FRAMEWORK_LAYER/STATE_MANAGEMENT/StateMachine.js';
export * from '../../src/FRAMEWORK_LAYER/STATE_MANAGEMENT/State.js';
export * from '../../src/FRAMEWORK_LAYER/STATE_MANAGEMENT/Transition.js';

export * from '../../src/FRAMEWORK_LAYER/EVENT_SYSTEM/EventBus.js';
export * from '../../src/FRAMEWORK_LAYER/EVENT_SYSTEM/Event.js';
export * from '../../src/FRAMEWORK_LAYER/EVENT_SYSTEM/Signal.js';

export * from '../../src/FRAMEWORK_LAYER/ASSET_MANAGEMENT/AssetManager.js';
export * from '../../src/FRAMEWORK_LAYER/ASSET_MANAGEMENT/AssetLoader.js';
export * from '../../src/FRAMEWORK_LAYER/ASSET_MANAGEMENT/AssetCache.js';

// GAME_LOGIC_LAYER (client-side minimal, untuk rendering)
export * from '../../src/GAME_LOGIC_LAYER/COMPONENTS_SYSTEM/HealthComponent.js';
export * from '../../src/GAME_LOGIC_LAYER/COMPONENTS_SYSTEM/MovementComponent.js';
export * from '../../src/GAME_LOGIC_LAYER/COMPONENTS_SYSTEM/CombatComponent.js';

export * from '../../src/GAME_LOGIC_LAYER/ENTITIES_SYSTEM/Player.js';
export * from '../../src/GAME_LOGIC_LAYER/ENTITIES_SYSTEM/Enemy.js';
export * from '../../src/GAME_LOGIC_LAYER/ENTITIES_SYSTEM/NPC.js';
export * from '../../src/GAME_LOGIC_LAYER/ENTITIES_SYSTEM/Item.js';
export * from '../../src/GAME_LOGIC_LAYER/ENTITIES_SYSTEM/Projectile.js';

export * from '../../src/GAME_LOGIC_LAYER/MANAGERS_SYSTEM/GameManager.js';
export * from '../../src/GAME_LOGIC_LAYER/MANAGERS_SYSTEM/UIManager.js';
export * from '../../src/GAME_LOGIC_LAYER/MANAGERS_SYSTEM/AudioManager.js';
export * from '../../src/GAME_LOGIC_LAYER/MANAGERS_SYSTEM/InputManager.js';

// PHYSICS_SYSTEM (client-side untuk prediction)
export * from '../../src/CORE_ENGINE/PHYSICS_SYSTEM/PhysicsWorld.js';
export * from '../../src/CORE_ENGINE/PHYSICS_SYSTEM/PhysicsEngine.js';

export * from '../../src/CORE_ENGINE/PHYSICS_SYSTEM/RIGID_BODY_SYSTEM/RigidBody.js';
export * from '../../src/CORE_ENGINE/PHYSICS_SYSTEM/RIGID_BODY_SYSTEM/RigidBodyState.js';

export * from '../../src/CORE_ENGINE/PHYSICS_SYSTEM/COLLISION_SYSTEM/CollisionShape.js';
export * from '../../src/CORE_ENGINE/PHYSICS_SYSTEM/COLLISION_SYSTEM/BoxShape.js';
export * from '../../src/CORE_ENGINE/PHYSICS_SYSTEM/COLLISION_SYSTEM/SphereShape.js';
export * from '../../src/CORE_ENGINE/PHYSICS_SYSTEM/COLLISION_SYSTEM/CapsuleShape.js';
export * from '../../src/CORE_ENGINE/PHYSICS_SYSTEM/COLLISION_SYSTEM/Raycast.js';

export * from '../../src/CORE_ENGINE/PHYSICS_SYSTEM/CHARACTER_SYSTEM/CharacterController.js';

// EXTENSIONS_LAYER/POSTPROCESSING (client-side)
export * from '../../src/EXTENSIONS_LAYER/POSTPROCESSING/PostProcessor.js';
export * from '../../src/EXTENSIONS_LAYER/POSTPROCESSING/EffectComposer.js';
export * from '../../src/EXTENSIONS_LAYER/POSTPROCESSING/RenderPass.js';
export * from '../../src/EXTENSIONS_LAYER/POSTPROCESSING/ShaderPass.js';
export * from '../../src/EXTENSIONS_LAYER/POSTPROCESSING/BloomPass.js';
export * from '../../src/EXTENSIONS_LAYER/POSTPROCESSING/SSAOPass.js';
export * from '../../src/EXTENSIONS_LAYER/POSTPROCESSING/OutlinePass.js';

// EXTENSIONS_LAYER/CONTROLS (client-side)
export * from '../../src/EXTENSIONS_LAYER/CONTROLS_SYSTEM/OrbitControls.js';
export * from '../../src/EXTENSIONS_LAYER/CONTROLS_SYSTEM/FlyControls.js';
export * from '../../src/EXTENSIONS_LAYER/CONTROLS_SYSTEM/FirstPersonControls.js';
export * from '../../src/EXTENSIONS_LAYER/CONTROLS_SYSTEM/TrackballControls.js';
export * from '../../src/EXTENSIONS_LAYER/CONTROLS_SYSTEM/TransformControls.js';
export * from '../../src/EXTENSIONS_LAYER/CONTROLS_SYSTEM/DragControls.js';
export * from '../../src/EXTENSIONS_LAYER/CONTROLS_SYSTEM/PointerLockControls.js';
export * from '../../src/EXTENSIONS_LAYER/CONTROLS_SYSTEM/VRControls.js';
export * from '../../src/EXTENSIONS_LAYER/CONTROLS_SYSTEM/VRControllerControls.js';
export * from '../../src/EXTENSIONS_LAYER/CONTROLS_SYSTEM/ARControls.js';

// EXTENSIONS_LAYER/HELPERS (client-side)
export * from '../../src/EXTENSIONS_LAYER/HELPERS_SYSTEM/AxesHelper.js';
export * from '../../src/EXTENSIONS_LAYER/HELPERS_SYSTEM/GridHelper.js';
export * from '../../src/EXTENSIONS_LAYER/HELPERS_SYSTEM/PolarGridHelper.js';
export * from '../../src/EXTENSIONS_LAYER/HELPERS_SYSTEM/CameraHelper.js';
export * from '../../src/EXTENSIONS_LAYER/HELPERS_SYSTEM/DirectionalLightHelper.js';
export * from '../../src/EXTENSIONS_LAYER/HELPERS_SYSTEM/PointLightHelper.js';
export * from '../../src/EXTENSIONS_LAYER/HELPERS_SYSTEM/SpotLightHelper.js';
export * from '../../src/EXTENSIONS_LAYER/HELPERS_SYSTEM/HemisphereLightHelper.js';
export * from '../../src/EXTENSIONS_LAYER/HELPERS_SYSTEM/RectAreaLightHelper.js';
export * from '../../src/EXTENSIONS_LAYER/HELPERS_SYSTEM/BoxHelper.js';
export * from '../../src/EXTENSIONS_LAYER/HELPERS_SYSTEM/SphereHelper.js';
export * from '../../src/EXTENSIONS_LAYER/HELPERS_SYSTEM/ArrowHelper.js';

// EXTENSIONS_LAYER/LOADERS (client-side)
export * from '../../src/EXTENSIONS_LAYER/LOADERS_SYSTEM/GLTFLoader.js';
export * from '../../src/EXTENSIONS_LAYER/LOADERS_SYSTEM/OBJLoader.js';
export * from '../../src/EXTENSIONS_LAYER/LOADERS_SYSTEM/FBXLoader.js';
export * from '../../src/EXTENSIONS_LAYER/LOADERS_SYSTEM/STLLoader.js';
export * from '../../src/EXTENSIONS_LAYER/LOADERS_SYSTEM/PLYLoader.js';
export * from '../../src/EXTENSIONS_LAYER/LOADERS_SYSTEM/TextureLoader.js';
export * from '../../src/EXTENSIONS_LAYER/LOADERS_SYSTEM/CubeTextureLoader.js';
export * from '../../src/EXTENSIONS_LAYER/LOADERS_SYSTEM/AudioLoader.js';
export * from '../../src/EXTENSIONS_LAYER/LOADERS_SYSTEM/VideoLoader.js';
export * from '../../src/EXTENSIONS_LAYER/LOADERS_SYSTEM/FontLoader.js';

// Client-specific utilities
export class ClientUtils {
  static detectPlatform() {
    const userAgent = navigator.userAgent;
    
    if (/Android/.test(userAgent)) {
      return 'android';
    } else if (/iPad|iPhone|iPod/.test(userAgent)) {
      return 'ios';
    } else if (/Windows/.test(userAgent)) {
      return 'windows';
    } else if (/Mac/.test(userAgent)) {
      return 'mac';
    } else if (/Linux/.test(userAgent)) {
      return 'linux';
    } else {
      return 'unknown';
    }
  }
  
  static detectBrowser() {
    const userAgent = navigator.userAgent;
    
    if (/Chrome/.test(userAgent) && !/Edge/.test(userAgent)) {
      return 'chrome';
    } else if (/Firefox/.test(userAgent)) {
      return 'firefox';
    } else if (/Safari/.test(userAgent) && !/Chrome/.test(userAgent)) {
      return 'safari';
    } else if (/Edge/.test(userAgent)) {
      return 'edge';
    } else {
      return 'unknown';
    }
  }
  
  static detectWebGL() {
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      return {
        supported: !!gl,
        version: gl ? (gl.getParameter(gl.VERSION) || 'unknown') : 'none',
        renderer: gl ? (gl.getParameter(gl.RENDERER) || 'unknown') : 'none',
        vendor: gl ? (gl.getParameter(gl.VENDOR) || 'unknown') : 'none',
        maxTextureSize: gl ? gl.getParameter(gl.MAX_TEXTURE_SIZE) : 0,
        maxTextureUnits: gl ? gl.getParameter(gl.MAX_TEXTURE_IMAGE_UNITS) : 0
      };
    } catch (e) {
      return {
        supported: false,
        error: e.message
      };
    }
  }
  
  static detectWebGPU() {
    if (navigator.gpu) {
      return {
        supported: true,
        adapter: 'available'
      };
    } else {
      return {
        supported: false
      };
    }
  }
  
  static getPerformanceTier() {
    const memory = (performance.memory && performance.memory.jsHeapSizeLimit) 
      ? performance.memory.jsHeapSizeLimit / (1024 * 1024) 
      : 512; // Default assumption
    
    const cores = navigator.hardwareConcurrency || 4;
    const gpu = this.detectWebGL();
    
    if (memory >= 2048 && cores >= 8 && gpu.maxTextureSize >= 8192) {
      return 'high';
    } else if (memory >= 1024 && cores >= 4 && gpu.maxTextureSize >= 4096) {
      return 'medium';
    } else {
      return 'low';
    }
  }
  
  static applyPerformanceSettings(tier) {
    const settings = {
      high: {
        textureQuality: 'high',
        shadowQuality: 'high',
        antiAliasing: 'msaa4x',
        postProcessing: true,
        particleCount: 1000,
        viewDistance: 1000,
        lodDistance: 500
      },
      medium: {
        textureQuality: 'medium',
        shadowQuality: 'medium',
        antiAliasing: 'fxaa',
        postProcessing: true,
        particleCount: 500,
        viewDistance: 500,
        lodDistance: 250
      },
      low: {
        textureQuality: 'low',
        shadowQuality: 'low',
        antiAliasing: 'none',
        postProcessing: false,
        particleCount: 100,
        viewDistance: 250,
        lodDistance: 100
      }
    };
    
    return settings[tier] || settings.medium;
  }
}

export class ClientConfig {
  static DEFAULT = {
    graphics: {
      resolution: 'auto',
      textureQuality: 'high',
      shadowQuality: 'high',
      antiAliasing: 'msaa4x',
      vsync: true,
      anisotropy: 16,
      postProcessing: true,
      bloom: true,
      ssao: true,
      motionBlur: false,
      depthOfField: false
    },
    audio: {
      masterVolume: 1.0,
      musicVolume: 0.8,
      sfxVolume: 1.0,
      voiceVolume: 1.0,
      spatialAudio: true,
      reverb: true,
      occlusion: true,
      maxChannels: 32
    },
    controls: {
      mouseSensitivity: 1.0,
      invertMouseY: false,
      gamepadSensitivity: 1.0,
      keybindings: {
        moveForward: 'KeyW',
        moveBackward: 'KeyS',
        moveLeft: 'KeyA',
        moveRight: 'KeyD',
        jump: 'Space',
        crouch: 'ControlLeft',
        sprint: 'ShiftLeft',
        interact: 'KeyE',
        inventory: 'KeyI',
        map: 'KeyM',
        quests: 'KeyJ',
        skills: 'KeyK'
      }
    },
    ui: {
      scale: 1.0,
      opacity: 1.0,
      showHUD: true,
      showMinimap: true,
      showDamageNumbers: true,
      showTooltips: true,
      showFPS: false,
      showPing: false,
      language: 'en',
      subtitles: true,
      subtitleSize: 'medium'
    },
    network: {
      serverAddress: 'localhost:8080',
      autoConnect: true,
      reconnectAttempts: 3,
      reconnectDelay: 3000,
      compression: true,
      prediction: true,
      interpolation: true,
      smoothing: true,
      maxPing: 300,
      packetLossThreshold: 0.1
    },
    game: {
      difficulty: 'normal',
      autoSave: true,
      autoSaveInterval: 300,
      showTutorial: true,
      cameraShake: true,
      screenEffects: true,
      bloodEffects: true,
      goreLevel: 'medium',
      matureContent: false
    }
  };
}

// NO SERVER CODE, NO EDITOR TOOLS
// Total: ~300-400 file exports
