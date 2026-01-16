/**
 * @super/updates - Centralized updates management for Super platform
 *
 * This package provides:
 * - Update definitions for database schema changes
 * - UpdateRunner for checking and applying updates
 * - Types for update tracking
 */
// Update definitions
export { ALL_UPDATES, getUpdateById, entitySchemaVersionUpdate, memberPermissionsTableUpdate, syncCrdtColumnsUpdate, } from './updates';
// Runner
export { UpdateRunner } from './runner';
//# sourceMappingURL=index.js.map