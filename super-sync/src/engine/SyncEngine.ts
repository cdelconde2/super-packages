/**
 * SyncEngine - Main orchestrator for offline-first sync
 */

import type { Entity, CreateEntityInput, UpdateEntityInput } from '../types/entity'
import type { Conflict, SyncResult, SyncStatus, SyncScope } from '../types/sync'
import type { StorageAdapter, Platform, QueryOptions } from '../types/adapter'
import { createStorageAdapter } from '../storage/StorageAdapter'
import { LocalDatabase } from '../storage/LocalDatabase'
import { MutationQueue } from './MutationQueue'
import { SyncClient } from '../network/SyncClient'
import { EntityDoc } from '../crdt/EntityDoc'
import { SYNC_SCOPES } from '../network/scopes'
import { generateShortId } from '../utils/uuid'

/**
 * Extended sync statistics including progress info
 */
export interface SyncStats {
  entityCount: number
  schemaCount: number
  pendingMutations: number
  lastSyncTime: string | null
  isInitialSyncComplete: boolean
  /** Current sync phase (recent/coverage/incremental) */
  phase?: string
  /** Progress during initial sync */
  progress?: {
    current: number
    total: number
  }
}

export interface SyncEngineConfig {
  /** Base URL of the API */
  apiUrl: string
  /** Organization ID */
  organizationId: string
  /** User ID */
  userId: string
  /** Function to get auth token */
  authToken: () => Promise<string>
  /** Platform override */
  platform?: Platform
  /** Encryption key for SQLite (desktop only) */
  encryptionKey?: string
  /** Sync scope for initial sync */
  syncScope?: keyof typeof SYNC_SCOPES
  /** Override specific scope values (e.g., custom recentCount) */
  syncScopeOverride?: Partial<SyncScope>
  /** Callback when sync status changes */
  onSyncStatusChange?: (status: SyncStatus) => void
  /** Callback when sync stats change */
  onSyncStatsChange?: (stats: SyncStats) => void
  /** Callback when a conflict is detected */
  onConflict?: (conflict: Conflict) => void
  /** Callback when sync completes */
  onSyncComplete?: (result: SyncResult) => void
  /** Callback for sync progress during initial sync */
  onSyncProgress?: (progress: { phase: string; current: number; total: number }) => void
}

export class SyncEngine {
  private storage: StorageAdapter
  private db: LocalDatabase
  private syncClient: SyncClient
  private mutationQueue: MutationQueue
  private _status: SyncStatus = 'idle'
  private _stats: SyncStats = {
    entityCount: 0,
    schemaCount: 0,
    pendingMutations: 0,
    lastSyncTime: null,
    isInitialSyncComplete: false,
  }
  private syncTimer: ReturnType<typeof setTimeout> | null = null
  private isOnline = true
  private _organizationId: string
  
  private constructor(
    private config: SyncEngineConfig,
    storage: StorageAdapter
  ) {
    this.storage = storage
    this._organizationId = config.organizationId
    this.db = new LocalDatabase(storage)
    this.syncClient = new SyncClient({
      apiUrl: config.apiUrl,
      organizationId: config.organizationId,
      authToken: config.authToken,
    })
    this.mutationQueue = new MutationQueue(this.db)
  }
  
  /**
   * Generate database name for an organization
   */
  static getDatabaseName(organizationId: string): string {
    return `super_org_${organizationId}.db`
  }
  
  /**
   * Create and initialize a SyncEngine instance
   * Each organization gets its own isolated database file
   * 
   * For React Native, use createWithAdapter() instead and pass
   * an ExpoSQLiteAdapter instance directly.
   */
  static async create(config: SyncEngineConfig): Promise<SyncEngine> {
    const storage = await createStorageAdapter(config.platform)
    const dbName = SyncEngine.getDatabaseName(config.organizationId)
    await storage.open(dbName, config.encryptionKey)
    
    return SyncEngine.initializeEngine(config, storage)
  }
  
  /**
   * Create and initialize a SyncEngine with a pre-built storage adapter
   * Use this for React Native where dynamic imports don't work
   */
  static async createWithAdapter(
    config: SyncEngineConfig,
    storage: StorageAdapter
  ): Promise<SyncEngine> {
    const dbName = SyncEngine.getDatabaseName(config.organizationId)
    await storage.open(dbName, config.encryptionKey)
    
    return SyncEngine.initializeEngine(config, storage)
  }
  
  /**
   * Internal method to initialize engine after storage is ready
   */
  private static async initializeEngine(
    config: SyncEngineConfig,
    storage: StorageAdapter
  ): Promise<SyncEngine> {
    
    const engine = new SyncEngine(config, storage)
    await engine.db.runMigrations()
    
    // Store org metadata in database for validation
    await engine.db.setOrgMetadata(config.organizationId, config.userId)
    
    // Set up online/offline detection (browser only, not React Native)
    if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
      engine.isOnline = typeof navigator !== 'undefined' && navigator.onLine !== false
      window.addEventListener('online', () => {
        engine.isOnline = true
        engine.setStatus('idle')
        engine.sync().catch(console.error)
      })
      window.addEventListener('offline', () => {
        engine.isOnline = false
        engine.setStatus('offline')
      })
    } else {
      // React Native or Node.js - assume online, rely on network errors for offline detection
      engine.isOnline = true
    }
    
    return engine
  }
  
  /**
   * Current organization ID
   */
  get organizationId(): string {
    return this._organizationId
  }
  
  /**
   * Current sync statistics (synchronous getter)
   */
  get stats(): SyncStats {
    return this._stats
  }
  
  /**
   * Get sync statistics for the current organization (refreshes from DB)
   */
  async getStats(): Promise<SyncStats> {
    const schemas = await this.db.getSchemas()
    let entityCount = 0
    
    for (const schema of schemas) {
      const entities = await this.db.getEntities(schema.key)
      entityCount += entities.length
    }
    
    const pendingCount = await this.mutationQueue.count()
    const lastSyncTime = await this.db.getSyncState('last_pull_timestamp')
    const hasInitialSync = await this.hasCompletedInitialSync()
    
    this._stats = {
      entityCount,
      schemaCount: schemas.length,
      pendingMutations: pendingCount,
      lastSyncTime: lastSyncTime || null,
      isInitialSyncComplete: hasInitialSync,
      phase: this._stats.phase,
      progress: this._stats.progress,
    }
    
    return this._stats
  }
  
  /**
   * Update stats and notify listeners
   */
  private updateStats(partial: Partial<SyncStats>): void {
    this._stats = { ...this._stats, ...partial }
    this.config.onSyncStatsChange?.(this._stats)
  }
  
  /**
   * Switch to a different organization
   * Closes current database and opens the new org's database
   */
  async switchOrganization(
    newOrgId: string,
    newConfig?: Partial<SyncEngineConfig>
  ): Promise<void> {
    if (newOrgId === this._organizationId) {
      return // Already on this org
    }
    
    // Close current database
    await this.close()
    
    // Update config
    const updatedConfig: SyncEngineConfig = {
      ...this.config,
      ...newConfig,
      organizationId: newOrgId,
    }
    
    // Open new org's database
    const dbName = SyncEngine.getDatabaseName(newOrgId)
    await this.storage.open(dbName, updatedConfig.encryptionKey)
    
    // Update internal state
    this._organizationId = newOrgId
    this.config = updatedConfig
    this.db = new LocalDatabase(this.storage)
    this.syncClient = new SyncClient({
      apiUrl: updatedConfig.apiUrl,
      organizationId: newOrgId,
      authToken: updatedConfig.authToken,
    })
    this.mutationQueue = new MutationQueue(this.db)
    
    // Run migrations for the new database
    await this.db.runMigrations()
    
    // Store org metadata
    await this.db.setOrgMetadata(newOrgId, updatedConfig.userId)
    
    // Check if initial sync is needed and perform it
    const hasInitialSync = await this.hasCompletedInitialSync()
    if (!hasInitialSync) {
      await this.initialSync()
    } else {
      // Incremental sync to get latest changes
      await this.sync()
    }
    
    this.setStatus('idle')
  }
  
  /**
   * Current sync status
   */
  get status(): SyncStatus {
    return this._status
  }
  
  // ─────────────────────────────────────────────────────────
  // Entity Operations (local-first)
  // ─────────────────────────────────────────────────────────
  
  /**
   * Get a single entity by ID
   * Falls back to server fetch if not found locally
   */
  async getEntity(id: string): Promise<Entity | null> {
    // Try local first
    const local = await this.db.getEntity(id)
    if (local) return local
    
    // Fetch from server if online
    if (this.isOnline) {
      try {
        const response = await this.syncClient.fetchEntities([id])
        if (response.entities.length > 0) {
          const item = response.entities[0]
          await this.db.saveEntity(item.entity, item.crdtState)
          return item.entity
        }
      } catch (error) {
        console.error('Error fetching entity from server:', error)
      }
    }
    
    return null
  }
  
  /**
   * Get multiple entities by schema key
   */
  async getEntities(schemaKey: string, options?: QueryOptions): Promise<Entity[]> {
    return this.db.getEntities(schemaKey, options)
  }
  
  /**
   * Create a new entity
   */
  async createEntity(schemaKey: string, input: CreateEntityInput): Promise<Entity> {
    const entity = await this.db.createEntity(schemaKey, input, this.config.userId)
    
    // Create CRDT doc and get update
    const doc = new EntityDoc(entity.id)
    doc.initializeEntity(entity)
    const crdtUpdate = doc.getEncodedState()
    doc.destroy()
    
    // Queue for sync
    await this.mutationQueue.enqueue({
      entityId: entity.id,
      schemaKey,
      operation: 'create',
      changes: entity,
      crdtUpdate,
      timestamp: this.hlcTimestamp(),
    })
    
    this.scheduleSync()
    return entity
  }
  
  /**
   * Update an entity
   */
  async updateEntity(id: string, changes: UpdateEntityInput): Promise<Entity> {
    const entity = await this.db.updateEntity(id, changes as Partial<Entity>)
    
    // Get CRDT update
    const doc = await this.db.getEntityDoc(id)
    const crdtUpdate = doc.applyChanges(changes as Partial<Entity>)
    doc.destroy()
    
    // Queue for sync
    await this.mutationQueue.enqueue({
      entityId: id,
      schemaKey: entity.schema_key,
      operation: 'update',
      changes: changes as Partial<Entity>,
      crdtUpdate,
      timestamp: this.hlcTimestamp(),
    })
    
    this.scheduleSync()
    return entity
  }
  
  /**
   * Delete an entity
   */
  async deleteEntity(id: string): Promise<void> {
    const entity = await this.db.getEntity(id)
    if (!entity) return
    
    await this.db.deleteEntity(id)
    
    // Queue for sync
    await this.mutationQueue.enqueue({
      entityId: id,
      schemaKey: entity.schema_key,
      operation: 'delete',
      changes: {},
      crdtUpdate: new Uint8Array(),
      timestamp: this.hlcTimestamp(),
    })
    
    this.scheduleSync()
  }
  
  /**
   * Save entities from API responses to local cache
   * Use this to cache data fetched directly from the API (not via sync)
   */
  async saveEntities(entities: Entity[]): Promise<void> {
    for (const entity of entities) {
      await this.db.saveEntity(entity)
    }
  }
  
  // ─────────────────────────────────────────────────────────
  // Sync Operations
  // ─────────────────────────────────────────────────────────
  
  /**
   * Perform a full sync (push then pull)
   */
  async sync(): Promise<SyncResult> {
    if (!this.isOnline) {
      return { pulled: 0, pushed: 0, conflicts: [] }
    }
    
    this.setStatus('syncing')
    this.updateStats({ phase: 'incremental' })
    
    try {
      // Push first
      const pushResult = await this.push()
      
      // Then pull
      const pullResult = await this.pull()
      
      this.setStatus('idle')
      
      // Update stats after sync
      const lastSyncTime = new Date().toISOString()
      await this.getStats() // Refresh counts from DB
      this.updateStats({
        lastSyncTime,
        phase: undefined,
        progress: undefined,
      })
      
      const result: SyncResult = {
        pulled: pullResult.count,
        pushed: pushResult.count,
        conflicts: [...pushResult.conflicts, ...pullResult.conflicts],
      }
      
      this.config.onSyncComplete?.(result)
      return result
    } catch (error) {
      console.error('Sync error:', error)
      this.setStatus('error')
      throw error
    }
  }
  
  /**
   * Initial sync with two-phase approach:
   * 1. Recent: Fetch X most recent entities regardless of schema
   * 2. Coverage: Ensure minimum Y entities per schema
   */
  async initialSync(scope?: string): Promise<SyncResult> {
    const scopeName = (scope || this.config.syncScope || 'standard') as keyof typeof SYNC_SCOPES
    const baseScope = SYNC_SCOPES[scopeName]
    
    if (!baseScope) {
      throw new Error(`Unknown sync scope: ${scopeName}`)
    }
    
    // Merge with any custom overrides (e.g., user-defined recentCount)
    const scopeConfig: SyncScope = this.config.syncScopeOverride 
      ? { ...baseScope, ...this.config.syncScopeOverride }
      : baseScope
    
    this.setStatus('syncing')
    const allConflicts: Conflict[] = []
    let totalPulled = 0
    
    // Track entity IDs and counts per schema
    const syncedEntityIds: Set<string> = new Set()
    const schemaCounts: Record<string, number> = {}
    
    try {
      // ─────────────────────────────────────────────────────────
      // Phase 1: Recent - fetch X most recent entities
      // ─────────────────────────────────────────────────────────
      this.updateStats({
        phase: 'recent',
        progress: { current: 0, total: scopeConfig.recentCount },
      })
      this.config.onSyncProgress?.({
        phase: 'recent',
        current: 0,
        total: scopeConfig.recentCount,
      })
      
      let cursor: string | undefined
      let hasMore = true
      
      while (hasMore && totalPulled < scopeConfig.recentCount) {
        const response = await this.syncClient.pull({
          scope: scopeName as 'full' | 'standard' | 'light',
          phase: 'recent',
          cursor,
          limit: Math.min(500, scopeConfig.recentCount - totalPulled),
        })
        
        // Save entities and track IDs/schema counts
        for (const item of response.entities) {
          await this.db.saveEntity(item.entity, item.crdtState)
          syncedEntityIds.add(item.entity.id)
          const schemaKey = item.entity.schema_key
          schemaCounts[schemaKey] = (schemaCounts[schemaKey] || 0) + 1
        }
        
        // Save schemas if provided
        if (response.schemas) {
          await this.db.saveSchemas(response.schemas as never[])
        }
        
        totalPulled += response.entities.length
        cursor = response.cursor || undefined
        hasMore = response.hasMore
        
        // Update stats with progress
        this.updateStats({
          entityCount: totalPulled,
          schemaCount: Object.keys(schemaCounts).length,
          progress: { current: totalPulled, total: scopeConfig.recentCount },
        })
        
        this.config.onSyncProgress?.({
          phase: 'recent',
          current: totalPulled,
          total: scopeConfig.recentCount,
        })
      }
      
      // ─────────────────────────────────────────────────────────
      // Phase 2: Coverage - ensure minimum per schema
      // ─────────────────────────────────────────────────────────
      // Get all schema keys from the database
      const schemas = await this.db.getSchemas()
      const schemaKeys = schemas.map(s => s.key)
      
      for (const schemaKey of schemaKeys) {
        const currentCount = schemaCounts[schemaKey] || 0
        const needed = scopeConfig.minPerSchema - currentCount
        
        if (needed <= 0) continue
        
        // Update stats for coverage phase
        this.updateStats({
          phase: 'coverage',
          progress: { current: totalPulled, total: -1 },
        })
        
        this.config.onSyncProgress?.({
          phase: 'coverage',
          current: totalPulled,
          total: -1,
        })
        
        // Get IDs already synced for this schema to exclude
        const excludeIds = Array.from(syncedEntityIds)
        
        const response = await this.syncClient.pull({
          scope: scopeName as 'full' | 'standard' | 'light',
          phase: 'coverage',
          schemaKey,
          excludeIds,
          limit: needed,
        })
        
        // Save entities
        for (const item of response.entities) {
          await this.db.saveEntity(item.entity, item.crdtState)
          syncedEntityIds.add(item.entity.id)
        }
        
        totalPulled += response.entities.length
        schemaCounts[schemaKey] = currentCount + response.entities.length
        
        // Update stats with new count
        this.updateStats({
          entityCount: totalPulled,
          schemaCount: Object.keys(schemaCounts).length,
        })
      }
      
      // Update last pull timestamp
      const lastSyncTime = new Date().toISOString()
      await this.db.setSyncState('last_pull_timestamp', lastSyncTime)
      await this.db.setSyncState('initial_sync_complete', 'true')
      
      this.setStatus('idle')
      
      // Final stats update
      this.updateStats({
        entityCount: totalPulled,
        schemaCount: schemaKeys.length,
        lastSyncTime,
        isInitialSyncComplete: true,
        phase: undefined,
        progress: undefined,
      })
      
      const result: SyncResult = {
        pulled: totalPulled,
        pushed: 0,
        conflicts: allConflicts,
      }
      
      this.config.onSyncComplete?.(result)
      return result
    } catch (error) {
      console.error('Initial sync error:', error)
      this.setStatus('error')
      throw error
    }
  }
  
  /**
   * Check if initial sync has been completed
   */
  async hasCompletedInitialSync(): Promise<boolean> {
    const value = await this.db.getSyncState('initial_sync_complete')
    return value === 'true'
  }
  
  /**
   * Push pending mutations to server
   */
  private async push(): Promise<{ count: number; conflicts: Conflict[] }> {
    const mutations = await this.mutationQueue.getPending()
    if (mutations.length === 0) {
      return { count: 0, conflicts: [] }
    }
    
    try {
      const response = await this.syncClient.push(mutations)
      
      // Mark successful mutations as synced
      const appliedMutationIds = mutations
        .filter(m => response.applied.includes(m.entityId))
        .map(m => m.id)
      
      await this.mutationQueue.markManySynced(appliedMutationIds)
      
      // Handle conflicts
      const conflicts: Conflict[] = []
      for (const conflict of response.conflicts) {
        // Merge server state into local
        const localDoc = await this.db.getEntityDoc(conflict.entityId)
        
        // Decode server CRDT state
        const serverCrdtState = this.base64ToBytes(conflict.serverCrdtState)
        localDoc.mergeRemote(serverCrdtState)
        
        // Save merged state
        await this.db.saveEntity(
          localDoc.toEntity(),
          localDoc.getEncodedState()
        )
        
        // Mark entity as synced
        await this.db.markEntitySynced(conflict.entityId)
        
        localDoc.destroy()
      }
      
      return { count: response.applied.length, conflicts }
    } catch (error) {
      // Record errors for retry
      for (const mutation of mutations) {
        await this.mutationQueue.recordError(mutation.id, String(error))
      }
      throw error
    }
  }
  
  /**
   * Pull changes from server
   */
  private async pull(): Promise<{ count: number; conflicts: Conflict[] }> {
    const lastPull = await this.db.getSyncState('last_pull_timestamp')
    
    const response = await this.syncClient.pull({
      since: lastPull || undefined,
      limit: 1000,
    })
    
    const conflicts: Conflict[] = []
    
    for (const item of response.entities) {
      if (item.operation === 'delete') {
        await this.db.deleteEntity(item.entity.id)
        continue
      }
      
      const localEntity = await this.db.getEntity(item.entity.id)
      
      if (!localEntity) {
        // New entity from server
        await this.db.saveEntity(item.entity, item.crdtState)
      } else {
        // Merge with CRDT
        const doc = await this.db.getEntityDoc(item.entity.id)
        const serverCrdtState = this.base64ToBytes(item.crdtState)
        doc.mergeRemote(serverCrdtState)
        await this.db.saveEntity(doc.toEntity(), doc.getEncodedState())
        doc.destroy()
      }
    }
    
    // Update sync timestamp
    await this.db.setSyncState('last_pull_timestamp', response.serverTimestamp)
    
    return { count: response.entities.length, conflicts }
  }
  
  // ─────────────────────────────────────────────────────────
  // Lifecycle
  // ─────────────────────────────────────────────────────────
  
  /**
   * Close the engine and release resources
   */
  async close(): Promise<void> {
    if (this.syncTimer) {
      clearTimeout(this.syncTimer)
      this.syncTimer = null
    }
    await this.storage.close()
  }
  
  // ─────────────────────────────────────────────────────────
  // Private Helpers
  // ─────────────────────────────────────────────────────────
  
  private scheduleSync(): void {
    if (this.syncTimer) {
      clearTimeout(this.syncTimer)
    }
    
    this.syncTimer = setTimeout(() => {
      this.syncTimer = null
      if (this.isOnline) {
        this.sync().catch(console.error)
      }
    }, 1000) // Debounce for 1 second
  }
  
  private setStatus(status: SyncStatus): void {
    this._status = status
    this.config.onSyncStatusChange?.(status)
  }
  
  private hlcTimestamp(): string {
    return generateShortId()
  }
  
  private base64ToBytes(base64: string): Uint8Array {
    if (typeof Buffer !== 'undefined') {
      return new Uint8Array(Buffer.from(base64, 'base64'))
    }
    const binary = atob(base64)
    const bytes = new Uint8Array(binary.length)
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i)
    }
    return bytes
  }
}
