import type { UpdateDefinition } from '../types';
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
export declare const migrateSystemConfigsUpdate: UpdateDefinition;
//# sourceMappingURL=migrate-system-configs.d.ts.map