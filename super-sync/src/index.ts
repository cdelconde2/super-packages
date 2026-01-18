/**
 * @super/sync - Client exports
 * 
 * Local-first sync engine with CRDT conflict resolution
 * 
 * Note: React bindings are NOT included in this package.
 * Each consuming app should implement its own React integration
 * using the SyncEngine class directly. See super-app/src/sync/ for examples.
 */

// Types
export type {
  Entity,
  LocalEntity,
  EntitySchema,
  CreateEntityInput,
  UpdateEntityInput,
} from './types/entity'

export type {
  Mutation,
  Conflict,
  SyncResult,
  SyncScope,
  SyncStatus,
} from './types/sync'

export type {
  StorageAdapter,
  Platform,
  QueryOptions,
} from './types/adapter'

// Sync scopes presets
export { SYNC_SCOPES } from './network/scopes'

// Engine (client-side)
export { SyncEngine, type SyncEngineConfig, type SyncStats } from './engine/SyncEngine'

// Storage utilities
export { DatabaseManager, type OrgDatabaseInfo } from './storage/DatabaseManager'

// CRDT utilities (for apps that need direct access)
export { EntityDoc } from './crdt/EntityDoc'
