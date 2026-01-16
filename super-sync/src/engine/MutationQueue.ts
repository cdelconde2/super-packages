/**
 * MutationQueue - Manages offline mutations pending sync
 */

import type { LocalDatabase } from '../storage/LocalDatabase'
import type { Mutation } from '../types/sync'
import type { Entity } from '../types/entity'

interface QueuedMutation {
  id: number
  entity_id: string
  schema_key: string
  operation: string
  changes: string
  crdt_update: Uint8Array | null
  timestamp: string
  retry_count: number
  last_error: string | null
  created_at: string
}

export class MutationQueue {
  constructor(private db: LocalDatabase) {}
  
  /**
   * Add a mutation to the queue
   */
  async enqueue(mutation: Omit<Mutation, 'id' | 'retryCount'>): Promise<void> {
    const { adapter } = this.db as unknown as { adapter: { execute: (sql: string, params?: unknown[]) => Promise<void> } }
    
    await adapter.execute(
      `INSERT INTO mutation_queue 
       (entity_id, schema_key, operation, changes, crdt_update, timestamp, created_at)
       VALUES (?, ?, ?, ?, ?, ?, datetime('now'))`,
      [
        mutation.entityId,
        mutation.schemaKey,
        mutation.operation,
        JSON.stringify(mutation.changes),
        mutation.crdtUpdate,
        mutation.timestamp
      ]
    )
  }
  
  /**
   * Get all pending mutations
   */
  async getPending(): Promise<Mutation[]> {
    const { adapter } = this.db as unknown as { adapter: { query: <T>(sql: string, params?: unknown[]) => Promise<T[]> } }
    
    const rows = await adapter.query<QueuedMutation>(
      `SELECT * FROM mutation_queue ORDER BY created_at ASC`
    )
    
    return rows.map(row => ({
      id: String(row.id),
      entityId: row.entity_id,
      schemaKey: row.schema_key,
      operation: row.operation as 'create' | 'update' | 'delete',
      changes: JSON.parse(row.changes) as Partial<Entity>,
      crdtUpdate: row.crdt_update ? new Uint8Array(row.crdt_update) : new Uint8Array(),
      timestamp: row.timestamp,
      retryCount: row.retry_count,
    }))
  }
  
  /**
   * Get pending mutations for a specific entity
   */
  async getPendingForEntity(entityId: string): Promise<Mutation[]> {
    const { adapter } = this.db as unknown as { adapter: { query: <T>(sql: string, params?: unknown[]) => Promise<T[]> } }
    
    const rows = await adapter.query<QueuedMutation>(
      `SELECT * FROM mutation_queue WHERE entity_id = ? ORDER BY created_at ASC`,
      [entityId]
    )
    
    return rows.map(row => ({
      id: String(row.id),
      entityId: row.entity_id,
      schemaKey: row.schema_key,
      operation: row.operation as 'create' | 'update' | 'delete',
      changes: JSON.parse(row.changes) as Partial<Entity>,
      crdtUpdate: row.crdt_update ? new Uint8Array(row.crdt_update) : new Uint8Array(),
      timestamp: row.timestamp,
      retryCount: row.retry_count,
    }))
  }
  
  /**
   * Mark a mutation as synced (remove from queue)
   */
  async markSynced(mutationId: string): Promise<void> {
    const { adapter } = this.db as unknown as { adapter: { execute: (sql: string, params?: unknown[]) => Promise<void> } }
    
    await adapter.execute(
      `DELETE FROM mutation_queue WHERE id = ?`,
      [parseInt(mutationId, 10)]
    )
  }
  
  /**
   * Mark multiple mutations as synced
   */
  async markManySynced(mutationIds: string[]): Promise<void> {
    if (mutationIds.length === 0) return
    
    const { adapter } = this.db as unknown as { adapter: { execute: (sql: string, params?: unknown[]) => Promise<void> } }
    
    const placeholders = mutationIds.map(() => '?').join(', ')
    await adapter.execute(
      `DELETE FROM mutation_queue WHERE id IN (${placeholders})`,
      mutationIds.map(id => parseInt(id, 10))
    )
  }
  
  /**
   * Increment retry count and record error
   */
  async recordError(mutationId: string, error: string): Promise<void> {
    const { adapter } = this.db as unknown as { adapter: { execute: (sql: string, params?: unknown[]) => Promise<void> } }
    
    await adapter.execute(
      `UPDATE mutation_queue 
       SET retry_count = retry_count + 1, last_error = ?
       WHERE id = ?`,
      [error, parseInt(mutationId, 10)]
    )
  }
  
  /**
   * Get count of pending mutations
   */
  async count(): Promise<number> {
    const { adapter } = this.db as unknown as { adapter: { query: <T>(sql: string, params?: unknown[]) => Promise<T[]> } }
    
    const rows = await adapter.query<{ count: number }>(
      `SELECT COUNT(*) as count FROM mutation_queue`
    )
    
    return rows[0]?.count || 0
  }
  
  /**
   * Clear all mutations (use with caution)
   */
  async clear(): Promise<void> {
    const { adapter } = this.db as unknown as { adapter: { execute: (sql: string, params?: unknown[]) => Promise<void> } }
    
    await adapter.execute(`DELETE FROM mutation_queue`)
  }
  
  /**
   * Remove mutations that have exceeded retry limit
   */
  async removeStale(maxRetries: number = 10): Promise<number> {
    const { adapter } = this.db as unknown as { adapter: { execute: (sql: string, params?: unknown[]) => Promise<void>, query: <T>(sql: string, params?: unknown[]) => Promise<T[]> } }
    
    const stale = await adapter.query<{ id: number }>(
      `SELECT id FROM mutation_queue WHERE retry_count >= ?`,
      [maxRetries]
    )
    
    if (stale.length > 0) {
      const placeholders = stale.map(() => '?').join(', ')
      await adapter.execute(
        `DELETE FROM mutation_queue WHERE id IN (${placeholders})`,
        stale.map(r => r.id)
      )
    }
    
    return stale.length
  }
}
