/**
 * Export all update definitions
 */

import type { UpdateDefinition } from '../types'
import { entitySchemaVersionUpdate } from './entity-schema-version'
import { memberPermissionsTableUpdate } from './member-permissions-table'
import { syncCrdtColumnsUpdate } from './sync-crdt-columns'

/**
 * All available updates in the system
 * Add new updates here to make them available
 */
export const ALL_UPDATES: UpdateDefinition[] = [
  entitySchemaVersionUpdate,
  memberPermissionsTableUpdate,
  syncCrdtColumnsUpdate,
]

/**
 * Get an update definition by ID
 */
export function getUpdateById(id: string): UpdateDefinition | undefined {
  return ALL_UPDATES.find(u => u.id === id)
}

// Re-export individual updates for direct access
export { entitySchemaVersionUpdate } from './entity-schema-version'
export { memberPermissionsTableUpdate } from './member-permissions-table'
export { syncCrdtColumnsUpdate } from './sync-crdt-columns'
