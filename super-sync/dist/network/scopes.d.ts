/**
 * Sync scope presets for different platforms/use cases
 *
 * Two-phase initial sync:
 * 1. Recent: Fetch X most recent entities regardless of schema
 * 2. Coverage: Ensure minimum Y entities per schema
 */
import type { SyncScope } from '../types/sync';
/**
 * Preset sync scope configurations
 */
export declare const SYNC_SCOPES: Record<string, SyncScope>;
/**
 * Get scope configuration by name
 */
export declare function getSyncScope(name: string): SyncScope;
//# sourceMappingURL=scopes.d.ts.map