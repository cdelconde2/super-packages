/**
 * SyncEngine - Main orchestrator for offline-first sync
 */
import type { Entity, CreateEntityInput, UpdateEntityInput } from '../types/entity';
import type { Conflict, SyncResult, SyncStatus } from '../types/sync';
import type { StorageAdapter, Platform, QueryOptions } from '../types/adapter';
import { SYNC_SCOPES } from '../network/scopes';
/**
 * Extended sync statistics including progress info
 */
export interface SyncStats {
    entityCount: number;
    schemaCount: number;
    pendingMutations: number;
    lastSyncTime: string | null;
    isInitialSyncComplete: boolean;
    /** Current sync phase (recent/coverage/incremental) */
    phase?: string;
    /** Progress during initial sync */
    progress?: {
        current: number;
        total: number;
    };
}
export interface SyncEngineConfig {
    /** Base URL of the API */
    apiUrl: string;
    /** Organization ID */
    organizationId: string;
    /** User ID */
    userId: string;
    /** Function to get auth token */
    authToken: () => Promise<string>;
    /** Platform override */
    platform?: Platform;
    /** Encryption key for SQLite (desktop only) */
    encryptionKey?: string;
    /** Sync scope for initial sync */
    syncScope?: keyof typeof SYNC_SCOPES;
    /** Callback when sync status changes */
    onSyncStatusChange?: (status: SyncStatus) => void;
    /** Callback when sync stats change */
    onSyncStatsChange?: (stats: SyncStats) => void;
    /** Callback when a conflict is detected */
    onConflict?: (conflict: Conflict) => void;
    /** Callback when sync completes */
    onSyncComplete?: (result: SyncResult) => void;
    /** Callback for sync progress during initial sync */
    onSyncProgress?: (progress: {
        phase: string;
        current: number;
        total: number;
    }) => void;
}
export declare class SyncEngine {
    private config;
    private storage;
    private db;
    private syncClient;
    private mutationQueue;
    private _status;
    private _stats;
    private syncTimer;
    private isOnline;
    private _organizationId;
    private constructor();
    /**
     * Generate database name for an organization
     */
    static getDatabaseName(organizationId: string): string;
    /**
     * Create and initialize a SyncEngine instance
     * Each organization gets its own isolated database file
     *
     * For React Native, use createWithAdapter() instead and pass
     * an ExpoSQLiteAdapter instance directly.
     */
    static create(config: SyncEngineConfig): Promise<SyncEngine>;
    /**
     * Create and initialize a SyncEngine with a pre-built storage adapter
     * Use this for React Native where dynamic imports don't work
     */
    static createWithAdapter(config: SyncEngineConfig, storage: StorageAdapter): Promise<SyncEngine>;
    /**
     * Internal method to initialize engine after storage is ready
     */
    private static initializeEngine;
    /**
     * Current organization ID
     */
    get organizationId(): string;
    /**
     * Current sync statistics (synchronous getter)
     */
    get stats(): SyncStats;
    /**
     * Get sync statistics for the current organization (refreshes from DB)
     */
    getStats(): Promise<SyncStats>;
    /**
     * Update stats and notify listeners
     */
    private updateStats;
    /**
     * Switch to a different organization
     * Closes current database and opens the new org's database
     */
    switchOrganization(newOrgId: string, newConfig?: Partial<SyncEngineConfig>): Promise<void>;
    /**
     * Current sync status
     */
    get status(): SyncStatus;
    /**
     * Get a single entity by ID
     * Falls back to server fetch if not found locally
     */
    getEntity(id: string): Promise<Entity | null>;
    /**
     * Get multiple entities by schema key
     */
    getEntities(schemaKey: string, options?: QueryOptions): Promise<Entity[]>;
    /**
     * Create a new entity
     */
    createEntity(schemaKey: string, input: CreateEntityInput): Promise<Entity>;
    /**
     * Update an entity
     */
    updateEntity(id: string, changes: UpdateEntityInput): Promise<Entity>;
    /**
     * Delete an entity
     */
    deleteEntity(id: string): Promise<void>;
    /**
     * Save entities from API responses to local cache
     * Use this to cache data fetched directly from the API (not via sync)
     */
    saveEntities(entities: Entity[]): Promise<void>;
    /**
     * Perform a full sync (push then pull)
     */
    sync(): Promise<SyncResult>;
    /**
     * Initial sync with two-phase approach:
     * 1. Recent: Fetch X most recent entities regardless of schema
     * 2. Coverage: Ensure minimum Y entities per schema
     */
    initialSync(scope?: string): Promise<SyncResult>;
    /**
     * Check if initial sync has been completed
     */
    hasCompletedInitialSync(): Promise<boolean>;
    /**
     * Push pending mutations to server
     */
    private push;
    /**
     * Pull changes from server
     */
    private pull;
    /**
     * Close the engine and release resources
     */
    close(): Promise<void>;
    private scheduleSync;
    private setStatus;
    private hlcTimestamp;
    private base64ToBytes;
}
//# sourceMappingURL=SyncEngine.d.ts.map