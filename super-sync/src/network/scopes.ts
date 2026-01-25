/**
 * Sync scope presets for different platforms/use cases
 * 
 * Two-phase initial sync:
 * 1. Recent: Fetch X most recent entities regardless of schema
 * 2. Coverage: Ensure minimum Y entities per schema
 */

import type { SyncScope } from '../types/sync'

/**
 * Preset sync scope configurations
 */
export const SYNC_SCOPES: Record<string, SyncScope> = {
  /**
   * Standard scope for mobile devices
   * Balances offline capability with storage constraints
   */
  standard: {
    name: 'standard',
    recentCount: 10000,       // Phase 1: 10000 most recent entities
    minPerSchema: 100,        // Phase 2: minimum 100 per schema
    recencyDays: 90,
    enableBackgroundSync: true,
    backgroundBatchSize: 500,
  },

  /**
   * Full scope for desktop apps with more storage
   */
  full: {
    name: 'full',
    recentCount: 5000,        // Phase 1: 5000 most recent entities
    minPerSchema: 500,        // Phase 2: minimum 500 per schema
    recencyDays: 365,
    enableBackgroundSync: true,
    backgroundBatchSize: 1000,
  },

  /**
   * Light scope for web offline (limited use case)
   * Only essential entities for brief offline periods
   */
  light: {
    name: 'light',
    recentCount: 500,         // Phase 1: 500 most recent entities
    minPerSchema: 50,         // Phase 2: minimum 50 per schema
    recencyDays: 30,
    enableBackgroundSync: false,
    backgroundBatchSize: 100,
  }
}

/**
 * Get scope configuration by name
 */
export function getSyncScope(name: string): SyncScope {
  return SYNC_SCOPES[name] || SYNC_SCOPES.standard
}
