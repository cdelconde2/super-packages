/**
 * @super/sync/server - Server exports
 * 
 * CRDT utilities for use in API routes (super-web)
 */

// CRDT - shared between client and server
export { EntityDoc } from './crdt/EntityDoc'
export {
  encodeState,
  decodeState,
  mergeStates,
} from './crdt/utils'

// Types needed by server
export type {
  Entity,
  EntitySchema,
} from './types/entity'

export type {
  Mutation,
  SyncScope,
} from './types/sync'
