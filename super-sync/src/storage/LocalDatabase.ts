/**
 * LocalDatabase - High-level database operations for the sync engine
 */

import type { StorageAdapter, QueryOptions } from '../types/adapter'
import type { Entity, LocalEntity, CreateEntityInput, EntitySchema } from '../types/entity'
import type { Mutation, Conflict } from '../types/sync'
import { EntityDoc } from '../crdt/EntityDoc'
import { runMigrations } from './migrations'
import { generateUUID } from '../utils/uuid'

export class LocalDatabase {
  constructor(private adapter: StorageAdapter) {}
  
  /**
   * Run database migrations
   */
  async runMigrations(): Promise<void> {
    await runMigrations(this.adapter)
  }
  
  // ─────────────────────────────────────────────────────────
  // Entity Operations
  // ─────────────────────────────────────────────────────────
  
  /**
   * Get a single entity by ID
   */
  async getEntity(id: string): Promise<Entity | null> {
    const rows = await this.adapter.query<LocalEntity>(
      `SELECT * FROM entities WHERE id = ?`,
      [id]
    )
    
    if (rows.length === 0) return null
    
    return this.rowToEntity(rows[0])
  }
  
  /**
   * Get multiple entities by schema key
   */
  async getEntities(schemaKey: string, options?: QueryOptions): Promise<Entity[]> {
    let sql = `SELECT * FROM entities WHERE schema_key = ?`
    const params: unknown[] = [schemaKey]
    
    if (options?.status) {
      sql += ` AND status = ?`
      params.push(options.status)
    }
    
    if (options?.parentId) {
      sql += ` AND json_extract(data, '$.parentId') = ?`
      params.push(options.parentId)
    }
    
    if (options?.ownerId) {
      sql += ` AND owner_id = ?`
      params.push(options.ownerId)
    }
    
    // Support filtering by data fields (e.g., { conversation_id: '...' })
    if (options?.dataFilter) {
      for (const [key, value] of Object.entries(options.dataFilter)) {
        sql += ` AND json_extract(data, '$.${key}') = ?`
        params.push(value)
      }
    }
    
    const orderBy = options?.orderBy || 'updated_at'
    const orderDir = options?.orderDir || 'desc'
    sql += ` ORDER BY ${orderBy} ${orderDir.toUpperCase()}`
    
    if (options?.limit) {
      sql += ` LIMIT ?`
      params.push(options.limit)
    }
    
    if (options?.offset) {
      sql += ` OFFSET ?`
      params.push(options.offset)
    }
    
    const rows = await this.adapter.query<LocalEntity>(sql, params)
    return rows.map(row => this.rowToEntity(row))
  }
  
  /**
   * Create a new entity locally
   */
  async createEntity(schemaKey: string, input: CreateEntityInput, userId: string): Promise<Entity> {
    const id = generateUUID()
    const now = new Date().toISOString()
    
    const entity: Entity = {
      id,
      schema_key: schemaKey,
      name: input.name,
      status: input.status || null,
      owner_id: input.owner_id || null,
      data: input.data || {},
      tags: input.tags || null,
      created_by: userId,
      created_at: now,
      updated_at: now,
    }
    
    // Initialize CRDT state
    const doc = new EntityDoc(id)
    doc.initializeEntity(entity)
    const crdtState = doc.getEncodedState()
    doc.destroy()
    
    await this.adapter.execute(
      `INSERT INTO entities 
       (id, schema_key, name, status, owner_id, data, tags, created_by, created_at, updated_at,
        _local_version, _crdt_state, _sync_status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?, 'pending')`,
      [
        id,
        schemaKey,
        entity.name,
        entity.status,
        entity.owner_id,
        JSON.stringify(entity.data),
        entity.tags ? JSON.stringify(entity.tags) : null,
        userId,
        now,
        now,
        crdtState
      ]
    )
    
    return entity
  }
  
  /**
   * Update an entity locally
   */
  async updateEntity(id: string, changes: Partial<Entity>): Promise<Entity> {
    const existing = await this.getLocalEntity(id)
    if (!existing) {
      throw new Error(`Entity ${id} not found`)
    }
    
    // Merge changes
    const updated: Entity = {
      ...existing,
      ...changes,
      data: { ...existing.data, ...(changes.data || {}) },
      updated_at: new Date().toISOString(),
    }
    
    // Update CRDT state
    const doc = await this.getEntityDoc(id)
    doc.applyChanges(changes)
    const crdtState = doc.getEncodedState()
    doc.destroy()
    
    await this.adapter.execute(
      `UPDATE entities 
       SET name = ?, status = ?, owner_id = ?, data = ?, tags = ?, updated_at = ?,
           _local_version = _local_version + 1, _crdt_state = ?, _sync_status = 'pending'
       WHERE id = ?`,
      [
        updated.name,
        updated.status,
        updated.owner_id,
        JSON.stringify(updated.data),
        updated.tags ? JSON.stringify(updated.tags) : null,
        updated.updated_at,
        crdtState,
        id
      ]
    )
    
    return updated
  }
  
  /**
   * Delete an entity locally
   */
  async deleteEntity(id: string): Promise<void> {
    await this.adapter.execute(`DELETE FROM entities WHERE id = ?`, [id])
  }
  
  /**
   * Save an entity (from server sync)
   */
  async saveEntity(entity: Entity, crdtState?: Uint8Array | string): Promise<void> {
    const crdtBytes = typeof crdtState === 'string' 
      ? this.base64ToBytes(crdtState) 
      : crdtState
    
    const exists = await this.getEntity(entity.id)
    
    if (exists) {
      await this.adapter.execute(
        `UPDATE entities 
         SET schema_key = ?, name = ?, status = ?, owner_id = ?, data = ?, tags = ?,
             created_by = ?, created_at = ?, updated_at = ?,
             _crdt_state = ?, _sync_status = 'synced', _last_synced_at = datetime('now')
         WHERE id = ?`,
        [
          entity.schema_key,
          entity.name,
          entity.status,
          entity.owner_id,
          JSON.stringify(entity.data),
          entity.tags ? JSON.stringify(entity.tags) : null,
          entity.created_by,
          entity.created_at,
          entity.updated_at,
          crdtBytes || null,
          entity.id
        ]
      )
    } else {
      await this.adapter.execute(
        `INSERT INTO entities 
         (id, schema_key, name, status, owner_id, data, tags, created_by, created_at, updated_at,
          _crdt_state, _sync_status, _last_synced_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'synced', datetime('now'))`,
        [
          entity.id,
          entity.schema_key,
          entity.name,
          entity.status,
          entity.owner_id,
          JSON.stringify(entity.data),
          entity.tags ? JSON.stringify(entity.tags) : null,
          entity.created_by,
          entity.created_at,
          entity.updated_at,
          crdtBytes || null
        ]
      )
    }
  }
  
  /**
   * Get entity CRDT document
   */
  async getEntityDoc(id: string): Promise<EntityDoc> {
    const rows = await this.adapter.query<{ _crdt_state: Uint8Array | null }>(
      `SELECT _crdt_state FROM entities WHERE id = ?`,
      [id]
    )
    
    const crdtState = rows[0]?._crdt_state
    return new EntityDoc(id, crdtState ? new Uint8Array(crdtState) : null)
  }
  
  // ─────────────────────────────────────────────────────────
  // Sync State
  // ─────────────────────────────────────────────────────────
  
  /**
   * Get a sync state value
   */
  async getSyncState(key: string): Promise<string | null> {
    const rows = await this.adapter.query<{ value: string }>(
      `SELECT value FROM sync_state WHERE key = ?`,
      [key]
    )
    return rows[0]?.value || null
  }
  
  /**
   * Set a sync state value
   */
  async setSyncState(key: string, value: string): Promise<void> {
    await this.adapter.execute(
      `INSERT OR REPLACE INTO sync_state (key, value, updated_at) 
       VALUES (?, ?, datetime('now'))`,
      [key, value]
    )
  }
  
  /**
   * Get pending entities (not yet synced)
   */
  async getPendingEntities(): Promise<LocalEntity[]> {
    return this.adapter.query<LocalEntity>(
      `SELECT * FROM entities WHERE _sync_status = 'pending' ORDER BY updated_at ASC`
    )
  }
  
  /**
   * Mark entity as synced
   */
  async markEntitySynced(id: string, serverVersion?: number): Promise<void> {
    await this.adapter.execute(
      `UPDATE entities 
       SET _sync_status = 'synced', _server_version = ?, _last_synced_at = datetime('now')
       WHERE id = ?`,
      [serverVersion || null, id]
    )
  }
  
  // ─────────────────────────────────────────────────────────
  // Schemas
  // ─────────────────────────────────────────────────────────
  
  /**
   * Save entity schemas (from server)
   */
  async saveSchemas(schemas: EntitySchema[]): Promise<void> {
    const now = new Date().toISOString()
    for (const schema of schemas) {
      await this.adapter.execute(
        `INSERT OR REPLACE INTO entity_schemas 
         (id, key, name, description, icon, color, is_system, fields_schema, created_at, updated_at, _last_synced_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, datetime('now'))`,
        [
          schema.id,
          schema.key,
          schema.name,
          schema.description || null,
          schema.icon || null,
          schema.color || null,
          schema.is_system ? 1 : 0,
          JSON.stringify(schema.fields_schema || {}),
          schema.created_at || now,
          schema.updated_at || now
        ]
      )
    }
  }
  
  /**
   * Get all entity schemas
   */
  async getSchemas(): Promise<EntitySchema[]> {
    const rows = await this.adapter.query<Record<string, unknown>>(
      `SELECT * FROM entity_schemas`
    )
    
    return rows.map(row => ({
      id: row.id as string,
      key: row.key as string,
      name: row.name as string,
      description: row.description as string | null,
      icon: row.icon as string | null,
      color: row.color as string | null,
      is_system: Boolean(row.is_system),
      fields_schema: JSON.parse(row.fields_schema as string),
      relationships: [],
      created_at: row.created_at as string,
      updated_at: row.updated_at as string,
    }))
  }
  
  // ─────────────────────────────────────────────────────────
  // Conflicts
  // ─────────────────────────────────────────────────────────
  
  /**
   * Save a conflict for manual resolution
   */
  async saveConflict(conflict: Conflict): Promise<void> {
    await this.adapter.execute(
      `INSERT INTO conflicts (entity_id, local_state, server_state, conflict_fields, created_at)
       VALUES (?, ?, ?, ?, ?)`,
      [
        conflict.entityId,
        JSON.stringify(conflict.localState),
        JSON.stringify(conflict.serverState),
        JSON.stringify(conflict.conflictFields),
        conflict.createdAt
      ]
    )
  }
  
  /**
   * Get unresolved conflicts
   */
  async getUnresolvedConflicts(): Promise<Conflict[]> {
    const rows = await this.adapter.query<{
      entity_id: string
      local_state: string
      server_state: string
      conflict_fields: string
      created_at: string
    }>(
      `SELECT entity_id, local_state, server_state, conflict_fields, created_at
       FROM conflicts WHERE resolved = 0`
    )
    
    return rows.map(row => ({
      entityId: row.entity_id,
      localState: JSON.parse(row.local_state),
      serverState: JSON.parse(row.server_state),
      conflictFields: JSON.parse(row.conflict_fields),
      createdAt: row.created_at
    }))
  }
  
  // ─────────────────────────────────────────────────────────
  // Organization Metadata
  // ─────────────────────────────────────────────────────────
  
  /**
   * Set organization metadata for this database
   * Called when initializing or switching to an org
   */
  async setOrgMetadata(organizationId: string, userId: string): Promise<void> {
    const now = new Date().toISOString()
    
    // Check if org_id already exists
    const existing = await this.getOrgMetadata()
    
    if (!existing.organizationId) {
      // First time setup
      await this.adapter.execute(
        `INSERT OR REPLACE INTO _sync_metadata (key, value, created_at, updated_at)
         VALUES ('organization_id', ?, ?, ?)`,
        [organizationId, now, now]
      )
      await this.adapter.execute(
        `INSERT OR REPLACE INTO _sync_metadata (key, value, created_at, updated_at)
         VALUES ('user_id', ?, ?, ?)`,
        [userId, now, now]
      )
      await this.adapter.execute(
        `INSERT OR REPLACE INTO _sync_metadata (key, value, created_at, updated_at)
         VALUES ('created_at', ?, ?, ?)`,
        [now, now, now]
      )
    } else if (existing.organizationId !== organizationId) {
      // Mismatch - this shouldn't happen with proper DB naming
      console.warn(
        `Database org mismatch: expected ${existing.organizationId}, got ${organizationId}`
      )
    }
    
    // Always update last_accessed
    await this.adapter.execute(
      `INSERT OR REPLACE INTO _sync_metadata (key, value, created_at, updated_at)
       VALUES ('last_accessed_at', ?, ?, ?)`,
      [now, now, now]
    )
    await this.adapter.execute(
      `INSERT OR REPLACE INTO _sync_metadata (key, value, created_at, updated_at)
       VALUES ('last_user_id', ?, ?, ?)`,
      [userId, now, now]
    )
  }
  
  /**
   * Get organization metadata for this database
   */
  async getOrgMetadata(): Promise<{
    organizationId: string | null
    userId: string | null
    createdAt: string | null
    lastAccessedAt: string | null
  }> {
    const rows = await this.adapter.query<{ key: string; value: string }>(
      `SELECT key, value FROM _sync_metadata WHERE key IN ('organization_id', 'user_id', 'created_at', 'last_accessed_at')`
    )
    
    const metadata: Record<string, string> = {}
    for (const row of rows) {
      metadata[row.key] = row.value
    }
    
    return {
      organizationId: metadata['organization_id'] || null,
      userId: metadata['user_id'] || null,
      createdAt: metadata['created_at'] || null,
      lastAccessedAt: metadata['last_accessed_at'] || null,
    }
  }
  
  /**
   * Validate that this database belongs to the expected organization
   */
  async validateOrg(expectedOrgId: string): Promise<boolean> {
    const metadata = await this.getOrgMetadata()
    if (!metadata.organizationId) {
      return true // New database, will be initialized
    }
    return metadata.organizationId === expectedOrgId
  }
  
  // ─────────────────────────────────────────────────────────
  // Private Helpers
  // ─────────────────────────────────────────────────────────
  
  private async getLocalEntity(id: string): Promise<LocalEntity | null> {
    const rows = await this.adapter.query<LocalEntity>(
      `SELECT * FROM entities WHERE id = ?`,
      [id]
    )
    return rows[0] || null
  }
  
  private rowToEntity(row: LocalEntity): Entity {
    return {
      id: row.id,
      schema_key: row.schema_key,
      name: row.name,
      status: row.status,
      owner_id: row.owner_id,
      data: typeof row.data === 'string' ? JSON.parse(row.data) : row.data,
      tags: typeof row.tags === 'string' ? JSON.parse(row.tags) : row.tags,
      created_by: row.created_by,
      created_at: row.created_at,
      updated_at: row.updated_at,
    }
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
