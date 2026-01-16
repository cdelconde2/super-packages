/**
 * @super/updates - Centralized updates management for Super platform
 *
 * This package provides:
 * - Update definitions for database schema changes
 * - UpdateRunner for checking and applying updates
 * - Types for update tracking
 */
export type { DatabaseClient, UpdateDefinition, UpdateRecord, OrganizationUpdateRecord, CheckStatusResult, ApplyResult, UpdateWithCounts, OrganizationWithUpdateStatus, } from './types';
export { ALL_UPDATES, getUpdateById, entitySchemaVersionUpdate, memberPermissionsTableUpdate, syncCrdtColumnsUpdate, } from './updates';
export { UpdateRunner } from './runner';
//# sourceMappingURL=index.d.ts.map