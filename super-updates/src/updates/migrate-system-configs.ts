import type { UpdateDefinition } from '../types'

/**
 * System config entry in major.minor format
 */
interface SystemConfigEntry {
  majorVersion: number
  appliedMinor: number
  mode: 'default' | 'custom'
}

/**
 * Migrate to Versioned System Configs (Major.Minor Format)
 * 
 * This update analyzes each tenant's activated systems (by checking view_config entities)
 * and populates their backend_configs.system_configs with versioned defaults tracking.
 * 
 * After this update:
 * - Tenants will use the new system_configs-based loading path
 * - view_config entities are preserved (not deleted) for rollback safety
 * - All migrated systems are set to majorVersion: 1, appliedMinor: 0, mode: 'default'
 *   (They will auto-receive minor updates within major version 1)
 */
export const migrateSystemConfigsUpdate: UpdateDefinition = {
  id: 'migrate-system-configs',
  name: 'Migrate to Versioned System Configs',
  description: 'Analyzes activated systems from view_config entities and populates backend_configs.system_configs with major.minor versioned defaults tracking. This enables faster system loading by using code-defined defaults and automatic minor version updates.',
  version: '2.0.0',
  category: 'data',

  checkApplied: async (schemaName, db) => {
    // Check if this tenant already has system_configs populated with new format
    const result = await db.query<{ system_configs: Record<string, unknown> | null }>(
      `SELECT system_configs FROM public.backend_configs WHERE schema_name = $1`,
      [schemaName]
    )
    const configs = result[0]?.system_configs
    if (!configs || typeof configs !== 'object' || Object.keys(configs).length === 0) {
      return false
    }
    
    // Check if at least one entry uses the new format (has majorVersion)
    const entries = Object.values(configs) as Array<Record<string, unknown>>
    return entries.some(entry => 'majorVersion' in entry)
  },

  apply: async (schemaName, db) => {
    // 1. Find all activated systems by querying view_config entities
    const viewConfigs = await db.query<{ name: string }>(
      `SELECT name FROM ${schemaName}.entities WHERE schema_key = 'view_config'`,
      []
    )
    
    if (viewConfigs.length === 0) {
      console.log(`[migrate-system-configs] No view_config entities found for ${schemaName}, skipping`)
      return // No systems activated
    }

    console.log(`[migrate-system-configs] Found ${viewConfigs.length} activated systems for ${schemaName}: ${viewConfigs.map(v => v.name).join(', ')}`)

    // 2. Build the system_configs object with new major.minor format
    // All existing systems start at majorVersion: 1, appliedMinor: 0
    // This means they'll auto-receive all 1.x minor updates
    const systemConfigs: Record<string, SystemConfigEntry> = {}
    for (const vc of viewConfigs) {
      systemConfigs[vc.name] = {
        majorVersion: 1,
        appliedMinor: 0,
        mode: 'default'
      }
    }

    // 3. Update backend_configs (replace existing system_configs entirely for clean migration)
    await db.execute(
      `UPDATE public.backend_configs 
       SET system_configs = $1::jsonb,
           updated_at = NOW()
       WHERE schema_name = $2`,
      [JSON.stringify(systemConfigs), schemaName]
    )

    console.log(`[migrate-system-configs] Migrated system_configs for ${schemaName} with ${Object.keys(systemConfigs).length} systems to major.minor format`)
  },
}
