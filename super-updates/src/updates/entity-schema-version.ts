import type { UpdateDefinition } from '../types'

/**
 * Entity Schema Version Column Update
 * Adds a 'version' column to the entity_schemas table to track schema versions
 */
export const entitySchemaVersionUpdate: UpdateDefinition = {
  id: 'entity-schema-version',
  name: 'Entity Schema Version Column',
  description: 'Adds a version column to the entity_schemas table to track schema versions. This enables version tracking when editing entity schemas.',
  version: '1.0.0',
  category: 'schema',

  checkApplied: async (schemaName, db) => {
    const result = await db.query<{ exists: boolean }>(
      `SELECT EXISTS (
        SELECT 1 FROM information_schema.columns 
        WHERE table_schema = $1 
        AND table_name = 'entity_schemas' 
        AND column_name = 'version'
      ) as exists`,
      [schemaName]
    )
    return result[0]?.exists || false
  },

  apply: async (schemaName, db) => {
    await db.execute(
      `ALTER TABLE ${schemaName}.entity_schemas ADD COLUMN IF NOT EXISTS version INTEGER DEFAULT 1`
    )
  },
}
