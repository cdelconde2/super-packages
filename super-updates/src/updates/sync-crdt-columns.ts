import type { UpdateDefinition } from '../types'

/**
 * Sync CRDT Columns Update
 * Adds crdt_state and version columns to entities table for offline sync
 */
export const syncCrdtColumnsUpdate: UpdateDefinition = {
  id: 'sync-crdt-columns',
  name: 'Sync CRDT Columns',
  description: 'Adds crdt_state and version columns to the entities table for offline sync and conflict resolution. Required for mobile app offline capabilities.',
  version: '1.0.0',
  category: 'schema',

  checkApplied: async (schemaName, db) => {
    // Check if both crdt_state and version columns exist
    const crdtResult = await db.query<{ exists: boolean }>(
      `SELECT EXISTS (
        SELECT 1 FROM information_schema.columns 
        WHERE table_schema = $1 
        AND table_name = 'entities' 
        AND column_name = 'crdt_state'
      ) as exists`,
      [schemaName]
    )
    
    const versionResult = await db.query<{ exists: boolean }>(
      `SELECT EXISTS (
        SELECT 1 FROM information_schema.columns 
        WHERE table_schema = $1 
        AND table_name = 'entities' 
        AND column_name = 'version'
      ) as exists`,
      [schemaName]
    )
    
    return (crdtResult[0]?.exists || false) && (versionResult[0]?.exists || false)
  },

  apply: async (schemaName, db) => {
    // Add crdt_state column
    await db.execute(
      `ALTER TABLE ${schemaName}.entities ADD COLUMN IF NOT EXISTS crdt_state BYTEA`
    )
    
    // Add version column
    await db.execute(
      `ALTER TABLE ${schemaName}.entities ADD COLUMN IF NOT EXISTS version INTEGER DEFAULT 0`
    )
    
    // Create indexes for sync queries
    await db.execute(
      `CREATE INDEX IF NOT EXISTS idx_entities_updated_at ON ${schemaName}.entities(updated_at)`
    )
    
    await db.execute(
      `CREATE INDEX IF NOT EXISTS idx_entities_version ON ${schemaName}.entities(version)`
    )
    
    await db.execute(
      `CREATE INDEX IF NOT EXISTS idx_entities_schema_updated ON ${schemaName}.entities(schema_key, updated_at)`
    )
  },
}
