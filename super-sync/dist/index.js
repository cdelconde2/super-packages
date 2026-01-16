/**
 * @super/sync - Client exports
 *
 * Local-first sync engine with CRDT conflict resolution
 *
 * Note: React bindings are NOT included in this package.
 * Each consuming app should implement its own React integration
 * using the SyncEngine class directly. See super-app/src/sync/ for examples.
 */
// Sync scopes presets
export { SYNC_SCOPES } from './network/scopes';
// Engine (client-side)
export { SyncEngine } from './engine/SyncEngine';
// Storage utilities
export { DatabaseManager } from './storage/DatabaseManager';
// CRDT utilities (for apps that need direct access)
export { EntityDoc } from './crdt/EntityDoc';
//# sourceMappingURL=index.js.map