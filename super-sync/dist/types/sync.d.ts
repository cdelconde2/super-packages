/**
 * Sync-related types
 */
import type { Entity } from './entity';
/**
 * A mutation represents a local change that needs to be synced
 */
export interface Mutation {
    /** Unique mutation ID */
    id: string;
    /** Entity being modified */
    entityId: string;
    /** Schema key of the entity */
    schemaKey: string;
    /** Type of operation */
    operation: 'create' | 'update' | 'delete';
    /** The changes being made */
    changes: Partial<Entity>;
    /** Encoded CRDT update (Yjs diff) */
    crdtUpdate: Uint8Array;
    /** HLC timestamp for ordering */
    timestamp: string;
    /** Number of sync retry attempts */
    retryCount: number;
}
/**
 * A conflict that couldn't be auto-resolved by CRDT
 */
export interface Conflict {
    /** Entity with conflict */
    entityId: string;
    /** Local state of the entity */
    localState: Entity;
    /** Server state of the entity */
    serverState: Entity;
    /** Fields that have conflicts */
    conflictFields: string[];
    /** When the conflict was detected */
    createdAt: string;
}
/**
 * Result of a sync operation
 */
export interface SyncResult {
    /** Number of entities pulled from server */
    pulled: number;
    /** Number of mutations pushed to server */
    pushed: number;
    /** Any conflicts that need manual resolution */
    conflicts: Conflict[];
}
/**
 * Sync status of the engine
 */
export type SyncStatus = 'idle' | 'syncing' | 'offline' | 'error';
/**
 * Sync scope configuration
 * Determines how much data to sync based on platform/use case
 *
 * Two-phase initial sync:
 * 1. Recent: Fetch X most recent entities regardless of schema
 * 2. Coverage: Ensure minimum Y entities per schema
 */
export interface SyncScope {
    /** Scope name */
    name: 'full' | 'standard' | 'light' | 'custom';
    /** Phase 1: Number of most recent entities to sync first */
    recentCount: number;
    /** Phase 2: Minimum entities per schema to ensure coverage */
    minPerSchema: number;
    /** Only sync entities modified in the last N days */
    recencyDays?: number;
    /** Whether to continue syncing in background after initial sync */
    enableBackgroundSync: boolean;
    /** Number of entities per background sync batch */
    backgroundBatchSize: number;
}
/**
 * Push request sent to server
 */
export interface PushRequest {
    /** Device identifier */
    deviceId: string;
    /** Mutations to push */
    mutations: Array<{
        entityId: string;
        operation: 'create' | 'update' | 'delete';
        schemaKey: string;
        crdtUpdate: string;
        timestamp: string;
        userId: string;
        payload: Partial<Entity>;
    }>;
}
/**
 * Push response from server
 */
export interface PushResponse {
    /** Entity IDs that were successfully applied */
    applied: string[];
    /** Conflicts that need resolution */
    conflicts: Array<{
        entityId: string;
        serverState: Entity;
        serverCrdtState: string;
    }>;
    /** Server timestamp */
    serverTimestamp: string;
}
/**
 * Pull request parameters
 */
export interface PullParams {
    /** Pull changes since this timestamp */
    since?: string;
    /** Pagination cursor */
    cursor?: string;
    /** Max entities to return */
    limit?: number;
    /** Sync scope for initial sync */
    scope?: 'full' | 'standard' | 'light';
    /** Phase of initial sync: 'recent' for X most recent, 'coverage' for min Y per schema */
    phase?: 'recent' | 'coverage' | 'incremental';
    /** Specific schema to pull (used with coverage phase) */
    schemaKey?: string;
    /** Specific entity IDs to fetch (on-demand) */
    entityIds?: string[];
    /** Entity IDs to exclude (used with coverage phase to skip already-synced) */
    excludeIds?: string[];
}
/**
 * Pull response from server
 */
export interface PullResponse {
    /** Entities to sync */
    entities: Array<{
        entity: Entity;
        crdtState: string;
        version: number;
        operation: 'upsert' | 'delete';
    }>;
    /** Entity schemas (for initial sync) */
    schemas?: Array<{
        key: string;
        name: string;
        fields_schema: Record<string, unknown>;
    }>;
    /** Pagination cursor */
    cursor?: string;
    /** Whether there are more results */
    hasMore: boolean;
    /** Current phase */
    phase?: string;
    /** Progress info for initial sync */
    progress?: {
        current: number;
        total: number;
        schemasComplete: string[];
    };
    /** Server timestamp */
    serverTimestamp: string;
}
//# sourceMappingURL=sync.d.ts.map