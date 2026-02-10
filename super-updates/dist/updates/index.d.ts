/**
 * Export all update definitions
 */
import type { UpdateDefinition } from '../types';
/**
 * All available updates in the system
 * Add new updates here to make them available
 */
export declare const ALL_UPDATES: UpdateDefinition[];
/**
 * Get an update definition by ID
 */
export declare function getUpdateById(id: string): UpdateDefinition | undefined;
export { entitySchemaVersionUpdate } from './entity-schema-version';
export { memberPermissionsTableUpdate } from './member-permissions-table';
export { syncCrdtColumnsUpdate } from './sync-crdt-columns';
export { projectUpdatesAndTasksUpdate } from './project-updates-and-tasks';
export { migrateSystemConfigsUpdate } from './migrate-system-configs';
//# sourceMappingURL=index.d.ts.map