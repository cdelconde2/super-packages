import type { UpdateDefinition } from '../types'

/**
 * Member Permissions Table Update
 * Creates the member_permissions table for granular per-system access control
 */
export const memberPermissionsTableUpdate: UpdateDefinition = {
  id: 'member-permissions-table',
  name: 'Member Permissions Table',
  description: 'Creates the member_permissions table for granular per-system access control. This enables fine-grained read, write, and execute permissions per user per system.',
  version: '1.0.0',
  category: 'schema',

  checkApplied: async (schemaName, db) => {
    const result = await db.query<{ exists: boolean }>(
      `SELECT EXISTS (
        SELECT 1 FROM information_schema.tables 
        WHERE table_schema = $1 
        AND table_name = 'member_permissions'
      ) as exists`,
      [schemaName]
    )
    return result[0]?.exists || false
  },

  apply: async (schemaName, db) => {
    await db.execute(`
      CREATE TABLE IF NOT EXISTS ${schemaName}.member_permissions (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        member_id UUID NOT NULL,
        system_key TEXT NOT NULL,
        can_read BOOLEAN NOT NULL DEFAULT true,
        can_write BOOLEAN NOT NULL DEFAULT false,
        can_execute BOOLEAN NOT NULL DEFAULT false,
        created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
        updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
        UNIQUE(member_id, system_key)
      )
    `)
    
    await db.execute(`
      CREATE INDEX IF NOT EXISTS idx_member_permissions_member 
      ON ${schemaName}.member_permissions(member_id)
    `)
    
    await db.execute(`
      CREATE INDEX IF NOT EXISTS idx_member_permissions_system 
      ON ${schemaName}.member_permissions(system_key)
    `)
  },
}
