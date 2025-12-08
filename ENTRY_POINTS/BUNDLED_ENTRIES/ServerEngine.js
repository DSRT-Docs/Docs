// Server-side Bundle (100KB)
// Hanya sistem yang diperlukan server

// MATH_SYSTEM (basic)
export * from '../../src/CORE_ENGINE/MATH_SYSTEM/VECTORS/Vector3.js';
export * from '../../src/CORE_ENGINE/MATH_SYSTEM/VECTORS/Vector2.js';
export * from '../../src/CORE_ENGINE/MATH_SYSTEM/MATRICES/Matrix4.js';
export * from '../../src/CORE_ENGINE/MATH_SYSTEM/ROTATION/Quaternion.js';
export * from '../../src/CORE_ENGINE/MATH_SYSTEM/CONSTANTS/MathConstants.js';
export * from '../../src/CORE_ENGINE/MATH_SYSTEM/MATH_UTILITIES/MathUtils.js';

// FRAMEWORK_LAYER/ECS_SYSTEM
export * from '../../src/FRAMEWORK_LAYER/ECS_SYSTEM/World.js';
export * from '../../src/FRAMEWORK_LAYER/ECS_SYSTEM/Entity.js';
export * from '../../src/FRAMEWORK_LAYER/ECS_SYSTEM/Component.js';
export * from '../../src/FRAMEWORK_LAYER/ECS_SYSTEM/System.js';
export * from '../../src/FRAMEWORK_LAYER/ECS_SYSTEM/Query.js';
export * from '../../src/FRAMEWORK_LAYER/ECS_SYSTEM/Archetype.js';
export * from '../../src/FRAMEWORK_LAYER/ECS_SYSTEM/Group.js';
export * from '../../src/FRAMEWORK_LAYER/ECS_SYSTEM/Manager.js';
export * from '../../src/FRAMEWORK_LAYER/ECS_SYSTEM/ECSUtils.js';

// FRAMEWORK_LAYER/STATE_MANAGEMENT
export * from '../../src/FRAMEWORK_LAYER/STATE_MANAGEMENT/StateMachine.js';
export * from '../../src/FRAMEWORK_LAYER/STATE_MANAGEMENT/State.js';
export * from '../../src/FRAMEWORK_LAYER/STATE_MANAGEMENT/Transition.js';
export * from '../../src/FRAMEWORK_LAYER/STATE_MANAGEMENT/StateManager.js';

// FRAMEWORK_LAYER/EVENT_SYSTEM
export * from '../../src/FRAMEWORK_LAYER/EVENT_SYSTEM/EventBus.js';
export * from '../../src/FRAMEWORK_LAYER/EVENT_SYSTEM/Event.js';
export * from '../../src/FRAMEWORK_LAYER/EVENT_SYSTEM/Signal.js';
export * from '../../src/FRAMEWORK_LAYER/EVENT_SYSTEM/Observer.js';
export * from '../../src/FRAMEWORK_LAYER/EVENT_SYSTEM/Publisher.js';
export * from '../../src/FRAMEWORK_LAYER/EVENT_SYSTEM/Subscriber.js';
export * from '../../src/FRAMEWORK_LAYER/EVENT_SYSTEM/EventUtils.js';

// FRAMEWORK_LAYER/ASSET_MANAGEMENT
export * from '../../src/FRAMEWORK_LAYER/ASSET_MANAGEMENT/AssetManager.js';
export * from '../../src/FRAMEWORK_LAYER/ASSET_MANAGEMENT/AssetLoader.js';
export * from '../../src/FRAMEWORK_LAYER/ASSET_MANAGEMENT/AssetCache.js';
export * from '../../src/FRAMEWORK_LAYER/ASSET_MANAGEMENT/AssetDatabase.js';
export * from '../../src/FRAMEWORK_LAYER/ASSET_MANAGEMENT/AssetUtils.js';

// GAME_LOGIC_LAYER/COMPONENTS_SYSTEM
export * from '../../src/GAME_LOGIC_LAYER/COMPONENTS_SYSTEM/HealthComponent.js';
export * from '../../src/GAME_LOGIC_LAYER/COMPONENTS_SYSTEM/InventoryComponent.js';
export * from '../../src/GAME_LOGIC_LAYER/COMPONENTS_SYSTEM/MovementComponent.js';
export * from '../../src/GAME_LOGIC_LAYER/COMPONENTS_SYSTEM/AIComponent.js';
export * from '../../src/GAME_LOGIC_LAYER/COMPONENTS_SYSTEM/CombatComponent.js';
export * from '../../src/GAME_LOGIC_LAYER/COMPONENTS_SYSTEM/DialogComponent.js';
export * from '../../src/GAME_LOGIC_LAYER/COMPONENTS_SYSTEM/QuestComponent.js';
export * from '../../src/GAME_LOGIC_LAYER/COMPONENTS_SYSTEM/EquipmentComponent.js';
export * from '../../src/GAME_LOGIC_LAYER/COMPONENTS_SYSTEM/StatsComponent.js';
export * from '../../src/GAME_LOGIC_LAYER/COMPONENTS_SYSTEM/LevelComponent.js';
export * from '../../src/GAME_LOGIC_LAYER/COMPONENTS_SYSTEM/ExperienceComponent.js';
export * from '../../src/GAME_LOGIC_LAYER/COMPONENTS_SYSTEM/SkillComponent.js';
export * from '../../src/GAME_LOGIC_LAYER/COMPONENTS_SYSTEM/SpellComponent.js';
export * from '../../src/GAME_LOGIC_LAYER/COMPONENTS_SYSTEM/BuffComponent.js';
export * from '../../src/GAME_LOGIC_LAYER/COMPONENTS_SYSTEM/DebuffComponent.js';
export * from '../../src/GAME_LOGIC_LAYER/COMPONENTS_SYSTEM/StatusComponent.js';
export * from '../../src/GAME_LOGIC_LAYER/COMPONENTS_SYSTEM/FactionComponent.js';
export * from '../../src/GAME_LOGIC_LAYER/COMPONENTS_SYSTEM/RelationshipComponent.js';
export * from '../../src/GAME_LOGIC_LAYER/COMPONENTS_SYSTEM/ReputationComponent.js';
export * from '../../src/GAME_LOGIC_LAYER/COMPONENTS_SYSTEM/CurrencyComponent.js';
export * from '../../src/GAME_LOGIC_LAYER/COMPONENTS_SYSTEM/TradingComponent.js';
export * from '../../src/GAME_LOGIC_LAYER/COMPONENTS_SYSTEM/CraftingComponent.js';

// GAME_LOGIC_LAYER/SYSTEMS_SYSTEM
export * from '../../src/GAME_LOGIC_LAYER/SYSTEMS_SYSTEM/CombatSystem.js';
export * from '../../src/GAME_LOGIC_LAYER/SYSTEMS_SYSTEM/DialogSystem.js';
export * from '../../src/GAME_LOGIC_LAYER/SYSTEMS_SYSTEM/QuestSystem.js';
export * from '../../src/GAME_LOGIC_LAYER/SYSTEMS_SYSTEM/EconomySystem.js';
export * from '../../src/GAME_LOGIC_LAYER/SYSTEMS_SYSTEM/CraftingSystem.js';
export * from '../../src/GAME_LOGIC_LAYER/SYSTEMS_SYSTEM/LevelSystem.js';
export * from '../../src/GAME_LOGIC_LAYER/SYSTEMS_SYSTEM/ExperienceSystem.js';
export * from '../../src/GAME_LOGIC_LAYER/SYSTEMS_SYSTEM/SkillSystem.js';
export * from '../../src/GAME_LOGIC_LAYER/SYSTEMS_SYSTEM/SpellSystem.js';
export * from '../../src/GAME_LOGIC_LAYER/SYSTEMS_SYSTEM/BuffSystem.js';
export * from '../../src/GAME_LOGIC_LAYER/SYSTEMS_SYSTEM/DebuffSystem.js';
export * from '../../src/GAME_LOGIC_LAYER/SYSTEMS_SYSTEM/StatusSystem.js';
export * from '../../src/GAME_LOGIC_LAYER/SYSTEMS_SYSTEM/FactionSystem.js';
export * from '../../src/GAME_LOGIC_LAYER/SYSTEMS_SYSTEM/RelationshipSystem.js';
export * from '../../src/GAME_LOGIC_LAYER/SYSTEMS_SYSTEM/ReputationSystem.js';
export * from '../../src/GAME_LOGIC_LAYER/SYSTEMS_SYSTEM/CurrencySystem.js';
export * from '../../src/GAME_LOGIC_LAYER/SYSTEMS_SYSTEM/TradingSystem.js';

// GAME_LOGIC_LAYER/ENTITIES_SYSTEM
export * from '../../src/GAME_LOGIC_LAYER/ENTITIES_SYSTEM/Player.js';
export * from '../../src/GAME_LOGIC_LAYER/ENTITIES_SYSTEM/Enemy.js';
export * from '../../src/GAME_LOGIC_LAYER/ENTITIES_SYSTEM/NPC.js';
export * from '../../src/GAME_LOGIC_LAYER/ENTITIES_SYSTEM/Item.js';
export * from '../../src/GAME_LOGIC_LAYER/ENTITIES_SYSTEM/Projectile.js';
export * from '../../src/GAME_LOGIC_LAYER/ENTITIES_SYSTEM/Spell.js';
export * from '../../src/GAME_LOGIC_LAYER/ENTITIES_SYSTEM/Effect.js';
export * from '../../src/GAME_LOGIC_LAYER/ENTITIES_SYSTEM/Trigger.js';
export * from '../../src/GAME_LOGIC_LAYER/ENTITIES_SYSTEM/Zone.js';
export * from '../../src/GAME_LOGIC_LAYER/ENTITIES_SYSTEM/Region.js';
export * from '../../src/GAME_LOGIC_LAYER/ENTITIES_SYSTEM/Area.js';
export * from '../../src/GAME_LOGIC_LAYER/ENTITIES_SYSTEM/Dungeon.js';
export * from '../../src/GAME_LOGIC_LAYER/ENTITIES_SYSTEM/Building.js';
export * from '../../src/GAME_LOGIC_LAYER/ENTITIES_SYSTEM/Structure.js';

// GAME_LOGIC_LAYER/BEHAVIORS_SYSTEM
export * from '../../src/GAME_LOGIC_LAYER/BEHAVIORS_SYSTEM/PatrolBehavior.js';
export * from '../../src/GAME_LOGIC_LAYER/BEHAVIORS_SYSTEM/ChaseBehavior.js';
export * from '../../src/GAME_LOGIC_LAYER/BEHAVIORS_SYSTEM/AttackBehavior.js';
export * from '../../src/GAME_LOGIC_LAYER/BEHAVIORS_SYSTEM/FleeBehavior.js';
export * from '../../src/GAME_LOGIC_LAYER/BEHAVIORS_SYSTEM/WanderBehavior.js';
export * from '../../src/GAME_LOGIC_LAYER/BEHAVIORS_SYSTEM/IdleBehavior.js';
export * from '../../src/GAME_LOGIC_LAYER/BEHAVIORS_SYSTEM/FollowBehavior.js';
export * from '../../src/GAME_LOGIC_LAYER/BEHAVIORS_SYSTEM/GuardBehavior.js';
export * from '../../src/GAME_LOGIC_LAYER/BEHAVIORS_SYSTEM/InvestigateBehavior.js';
export * from '../../src/GAME_LOGIC_LAYER/BEHAVIORS_SYSTEM/SearchBehavior.js';

// GAME_LOGIC_LAYER/MANAGERS_SYSTEM
export * from '../../src/GAME_LOGIC_LAYER/MANAGERS_SYSTEM/GameManager.js';
export * from '../../src/GAME_LOGIC_LAYER/MANAGERS_SYSTEM/LevelManager.js';
export * from '../../src/GAME_LOGIC_LAYER/MANAGERS_SYSTEM/SceneManager.js';
export * from '../../src/GAME_LOGIC_LAYER/MANAGERS_SYSTEM/EntityManager.js';
export * from '../../src/GAME_LOGIC_LAYER/MANAGERS_SYSTEM/ComponentManager.js';
export * from '../../src/GAME_LOGIC_LAYER/MANAGERS_SYSTEM/SystemManager.js';
export * from '../../src/GAME_LOGIC_LAYER/MANAGERS_SYSTEM/ResourceManager.js';
export * from '../../src/GAME_LOGIC_LAYER/MANAGERS_SYSTEM/StateManager.js';
export * from '../../src/GAME_LOGIC_LAYER/MANAGERS_SYSTEM/EventManager.js';
export * from '../../src/GAME_LOGIC_LAYER/MANAGERS_SYSTEM/SaveManager.js';
export * from '../../src/GAME_LOGIC_LAYER/MANAGERS_SYSTEM/LoadManager.js';
export * from '../../src/GAME_LOGIC_LAYER/MANAGERS_SYSTEM/ProfileManager.js';
export * from '../../src/GAME_LOGIC_LAYER/MANAGERS_SYSTEM/SettingsManager.js';
export * from '../../src/GAME_LOGIC_LAYER/MANAGERS_SYSTEM/AchievementManager.js';
export * from '../../src/GAME_LOGIC_LAYER/MANAGERS_SYSTEM/StatisticsManager.js';

// PHYSICS_SYSTEM (server-side only, deterministic)
export * from '../../src/CORE_ENGINE/PHYSICS_SYSTEM/PhysicsWorld.js';
export * from '../../src/CORE_ENGINE/PHYSICS_SYSTEM/PhysicsEngine.js';
export * from '../../src/CORE_ENGINE/PHYSICS_SYSTEM/PhysicsSettings.js';
export * from '../../src/CORE_ENGINE/PHYSICS_SYSTEM/PhysicsUtils.js';

export * from '../../src/CORE_ENGINE/PHYSICS_SYSTEM/RIGID_BODY_SYSTEM/RigidBody.js';
export * from '../../src/CORE_ENGINE/PHYSICS_SYSTEM/RIGID_BODY_SYSTEM/RigidBodyState.js';
export * from '../../src/CORE_ENGINE/PHYSICS_SYSTEM/RIGID_BODY_SYSTEM/RigidBodySolver.js';
export * from '../../src/CORE_ENGINE/PHYSICS_SYSTEM/RIGID_BODY_SYSTEM/RigidBodyIntegrator.js';

export * from '../../src/CORE_ENGINE/PHYSICS_SYSTEM/COLLISION_SYSTEM/CollisionShape.js';
export * from '../../src/CORE_ENGINE/PHYSICS_SYSTEM/COLLISION_SYSTEM/BoxShape.js';
export * from '../../src/CORE_ENGINE/PHYSICS_SYSTEM/COLLISION_SYSTEM/SphereShape.js';
export * from '../../src/CORE_ENGINE/PHYSICS_SYSTEM/COLLISION_SYSTEM/CylinderShape.js';
export * from '../../src/CORE_ENGINE/PHYSICS_SYSTEM/COLLISION_SYSTEM/CapsuleShape.js';
export * from '../../src/CORE_ENGINE/PHYSICS_SYSTEM/COLLISION_SYSTEM/CollisionDetector.js';
export * from '../../src/CORE_ENGINE/PHYSICS_SYSTEM/COLLISION_SYSTEM/CollisionSolver.js';
export * from '../../src/CORE_ENGINE/PHYSICS_SYSTEM/COLLISION_SYSTEM/CollisionResponse.js';
export * from '../../src/CORE_ENGINE/PHYSICS_SYSTEM/COLLISION_SYSTEM/Raycast.js';
export * from '../../src/CORE_ENGINE/PHYSICS_SYSTEM/COLLISION_SYSTEM/SweepTest.js';

export * from '../../src/CORE_ENGINE/PHYSICS_SYSTEM/CONSTRAINT_SYSTEM/Constraint.js';
export * from '../../src/CORE_ENGINE/PHYSICS_SYSTEM/CONSTRAINT_SYSTEM/Joint.js';
export * from '../../src/CORE_ENGINE/PHYSICS_SYSTEM/CONSTRAINT_SYSTEM/Spring.js';

export * from '../../src/CORE_ENGINE/PHYSICS_SYSTEM/CHARACTER_SYSTEM/CharacterController.js';
export * from '../../src/CORE_ENGINE/PHYSICS_SYSTEM/CHARACTER_SYSTEM/CapsuleController.js';

// NETWORKING_LAYER (server-side)
export * from '../../src/NETWORKING_LAYER/CORE_SYSTEM/NetworkManager.js';
export * from '../../src/NETWORKING_LAYER/CORE_SYSTEM/Server.js';
export * from '../../src/NETWORKING_LAYER/CORE_SYSTEM/Connection.js';
export * from '../../src/NETWORKING_LAYER/CORE_SYSTEM/NetworkUtils.js';

export * from '../../src/NETWORKING_LAYER/PROTOCOLS_SYSTEM/WebSocketProtocol.js';
export * from '../../src/NETWORKING_LAYER/PROTOCOLS_SYSTEM/TCPProtocol.js';
export * from '../../src/NETWORKING_LAYER/PROTOCOLS_SYSTEM/UDPProtocol.js';
export * from '../../src/NETWORKING_LAYER/PROTOCOLS_SYSTEM/HTTPProtocol.js';

export * from '../../src/NETWORKING_LAYER/SYNCHRONIZATION_SYSTEM/StateSynchronizer.js';
export * from '../../src/NETWORKING_LAYER/SYNCHRONIZATION_SYSTEM/SnapshotInterpolation.js';
export * from '../../src/NETWORKING_LAYER/SYNCHRONIZATION_SYSTEM/LagCompensation.js';
export * from '../../src/NETWORKING_LAYER/SYNCHRONIZATION_SYSTEM/Extrapolation.js';

export * from '../../src/NETWORKING_LAYER/MESSAGING_SYSTEM/Message.js';
export * from '../../src/NETWORKING_LAYER/MESSAGING_SYSTEM/RPC.js';
export * from '../../src/NETWORKING_LAYER/MESSAGING_SYSTEM/EventMessage.js';
export * from '../../src/NETWORKING_LAYER/MESSAGING_SYSTEM/CommandMessage.js';
export * from '../../src/NETWORKING_LAYER/MESSAGING_SYSTEM/StateMessage.js';
export * from '../../src/NETWORKING_LAYER/MESSAGING_SYSTEM/ChatMessage.js';
export * from '../../src/NETWORKING_LAYER/MESSAGING_SYSTEM/MessageBus.js';
export * from '../../src/NETWORKING_LAYER/MESSAGING_SYSTEM/MessageRouter.js';
export * from '../../src/NETWORKING_LAYER/MESSAGING_SYSTEM/MessageQueue.js';
export * from '../../src/NETWORKING_LAYER/MESSAGING_SYSTEM/MessageFilter.js';
export * from '../../src/NETWORKING_LAYER/MESSAGING_SYSTEM/MessageValidator.js';

// SCRIPTING_LAYER (server-side)
export * from '../../src/SCRIPTING_LAYER/CORE_SYSTEM/ScriptEngine.js';
export * from '../../src/SCRIPTING_LAYER/CORE_SYSTEM/ScriptContext.js';
export * from '../../src/SCRIPTING_LAYER/CORE_SYSTEM/ScriptRuntime.js';
export * from '../../src/SCRIPTING_LAYER/CORE_SYSTEM/ScriptUtils.js';

export * from '../../src/SCRIPTING_LAYER/LANGUAGES_SYSTEM/JavaScriptRuntime.js';
export * from '../../src/SCRIPTING_LAYER/LANGUAGES_SYSTEM/TypeScriptRuntime.js';
export * from '../../src/SCRIPTING_LAYER/LANGUAGES_SYSTEM/LuaRuntime.js';
export * from '../../src/SCRIPTING_LAYER/LANGUAGES_SYSTEM/PythonRuntime.js';

export * from '../../src/SCRIPTING_LAYER/EVENTS_SYSTEM/EventSystem.js';
export * from '../../src/SCRIPTING_LAYER/EVENTS_SYSTEM/Trigger.js';
export * from '../../src/SCRIPTING_LAYER/EVENTS_SYSTEM/Condition.js';
export * from '../../src/SCRIPTING_LAYER/EVENTS_SYSTEM/Action.js';

// UTILITIES_SYSTEM (server-side)
export * from '../../src/CORE_ENGINE/UTILITIES_SYSTEM/EventDispatcher.js';
export * from '../../src/CORE_ENGINE/UTILITIES_SYSTEM/Clock.js';
export * from '../../src/CORE_ENGINE/UTILITIES_SYSTEM/UUID.js';
export * from '../../src/CORE_ENGINE/UTILITIES_SYSTEM/Cache.js';
export * from '../../src/CORE_ENGINE/UTILITIES_SYSTEM/Pool.js';
export * from '../../src/CORE_ENGINE/UTILITIES_SYSTEM/Scheduler.js';
export * from '../../src/CORE_ENGINE/UTILITIES_SYSTEM/Logger.js';
export * from '../../src/CORE_ENGINE/UTILITIES_SYSTEM/Profiler.js';
export * from '../../src/CORE_ENGINE/UTILITIES_SYSTEM/Validator.js';
export * from '../../src/CORE_ENGINE/UTILITIES_SYSTEM/Serializer.js';
export * from '../../src/CORE_ENGINE/UTILITIES_SYSTEM/Deserializer.js';

// CONTENT_LAYER/DATA_SYSTEM (server-side)
export * from '../../src/CONTENT_LAYER/DATA_SYSTEM/DataUtils.js';

// CONTENT_LAYER/CONFIG_SYSTEM (server-side)
export * from '../../src/CONTENT_LAYER/CONFIG_SYSTEM/GameConfig.js';
export * from '../../src/CONTENT_LAYER/CONFIG_SYSTEM/PhysicsConfig.js';
export * from '../../src/CONTENT_LAYER/CONFIG_SYSTEM/NetworkConfig.js';
export * from '../../src/CONTENT_LAYER/CONFIG_SYSTEM/DifficultyConfig.js';
export * from '../../src/CONTENT_LAYER/CONFIG_SYSTEM/BalanceConfig.js';

// Server-specific utilities
export class ServerUtils {
  static validatePlayerData(data) {
    const errors = [];
    
    if (!data.username || data.username.length < 3 || data.username.length > 20) {
      errors.push('Username must be between 3 and 20 characters');
    }
    
    if (!data.id || typeof data.id !== 'string') {
      errors.push('Valid player ID is required');
    }
    
    if (data.position && (!Array.isArray(data.position) || data.position.length !== 3)) {
      errors.push('Position must be an array of 3 numbers [x, y, z]');
    }
    
    if (data.rotation && (!Array.isArray(data.rotation) || data.rotation.length !== 4)) {
      errors.push('Rotation must be an array of 4 numbers [x, y, z, w]');
    }
    
    return {
      valid: errors.length === 0,
      errors: errors
    };
  }
  
  static sanitizeInput(input) {
    if (typeof input === 'string') {
      // Basic sanitization for strings
      return input
        .replace(/[<>]/g, '') // Remove HTML tags
        .trim()
        .slice(0, 1000); // Limit length
    }
    
    if (typeof input === 'number') {
      // Ensure numbers are finite
      return isFinite(input) ? input : 0;
    }
    
    if (Array.isArray(input)) {
      // Recursively sanitize arrays
      return input.map(item => this.sanitizeInput(item));
    }
    
    if (input && typeof input === 'object') {
      // Recursively sanitize objects
      const sanitized = {};
      for (const key in input) {
        if (Object.prototype.hasOwnProperty.call(input, key)) {
          sanitized[key] = this.sanitizeInput(input[key]);
        }
      }
      return sanitized;
    }
    
    return input;
  }
  
  static generateSessionToken(length = 32) {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let token = '';
    
    for (let i = 0; i < length; i++) {
      token += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    
    return token;
  }
  
  static calculateChecksum(data) {
    // Simple checksum for data validation
    const str = JSON.stringify(data);
    let hash = 0;
    
    for (let i = 0; i < str.length; i++) {
      const char = str.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash; // Convert to 32-bit integer
    }
    
    return hash;
  }
}

export class ServerConfig {
  static DEFAULT = {
    port: 8080,
    maxPlayers: 100,
    tickRate: 30, // Server ticks per second
    maxPacketSize: 1024 * 1024, // 1MB
    connectionTimeout: 30000, // 30 seconds
    heartbeatInterval: 5000, // 5 seconds
    maxHeartbeatMisses: 3,
    backupInterval: 300000, // 5 minutes
    logLevel: 'info',
    enableCompression: true,
    enableEncryption: true,
    requireAuthentication: true,
    validateInput: true,
    rateLimitRequests: true,
    maxRequestsPerMinute: 100,
    enableCORS: true,
    allowedOrigins: ['*'],
    database: {
      type: 'memory', // 'memory', 'redis', 'mongodb', 'sql'
      host: 'localhost',
      port: 27017,
      name: 'game_server',
      connectionPool: 10
    },
    physics: {
      gravity: { x: 0, y: -9.81, z: 0 },
      fixedTimeStep: 1 / 60, // 60Hz physics
      maxSubSteps: 10,
      enableSleeping: true,
      enableCCD: false, // Continuous collision detection
      solverIterations: 10
    },
    game: {
      maxLevel: 100,
      startingLevel: 1,
      startingHealth: 100,
      startingMana: 50,
      startingGold: 100,
      experienceMultiplier: 1.0,
      dropRateMultiplier: 1.0,
      respawnTime: 10000, // 10 seconds
      saveInterval: 60000 // 1 minute
    }
  };
}

// NO RENDERING, NO AUDIO, NO UI
// Total: ~80-120 file exports
