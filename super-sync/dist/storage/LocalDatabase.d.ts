/**
 * LocalDatabase - High-level database operations for the sync engine
 */
import type { StorageAdapter, QueryOptions } from '../types/adapter';
import type { Entity, LocalEntity, CreateEntityInput, EntitySchema } from '../types/entity';
import type { Conflict } from '../types/sync';
import { EntityDoc } from '../crdt/EntityDoc';
export declare class LocalDatabase {
    private adapter;
    constructor(adapter: StorageAdapter);
    /**
     * Run database migrations
     */
    runMigrations(): Promise<void>;
    /**
     * Get a single entity by ID
     */
    getEntity(id: string): Promise<Entity | null>;
    /**
     * Get multiple entities by schema key
     */
    getEntities(schemaKey: string, options?: QueryOptions): Promise<Entity[]>;
    /**
     * Create a new entity locally
     */
    createEntity(schemaKey: string, input: CreateEntityInput, userId: string): Promise<Entity>;
    /**
     * Update an entity locally
     */
    updateEntity(id: string, changes: Partial<Entity>): Promise<Entity>;
    /**
     * Delete an entity locally
     */
    deleteEntity(id: string): Promise<void>;
    /**
     * Save an entity (from server sync)
     */
    saveEntity(entity: Entity, crdtState?: Uint8Array | string): Promise<void>;
    /**
     * Get entity CRDT document
     */
    getEntityDoc(id: string): Promise<EntityDoc>;
    /**
     * Get a sync state value
     */
    getSyncState(key: string): Promise<string | null>;
    /**
     * Set a sync state value
     */
    setSyncState(key: string, value: string): Promise<void>;
    /**
     * Get pending entities (not yet synced)
     */
    getPendingEntities(): Promise<LocalEntity[]>;
    /**
     * Mark entity as synced
     */
    markEntitySynced(id: string, serverVersion?: number): Promise<void>;
    /**
     * Save entity schemas (from server)
     */
    saveSchemas(schemas: EntitySchema[]): Promise<void>;
    /**
     * Get all entity schemas
     */
    getSchemas(): Promise<EntitySchema[]>;
    /**
     * Save a conflict for manual resolution
     */
    saveConflict(conflict: Conflict): Promise<void>;
    /**
     * Get unresolved conflicts
     */
    getUnresolvedConflicts(): Promise<Conflict[]>;
    /**
     * Set organization metadata for this database
     * Called when initializing or switching to an org
     */
    setOrgMetadata(organizationId: string, userId: string): Promise<void>;
    /**
     * Get organization metadata for this database
     */
    getOrgMetadata(): Promise<{
        organizationId: string | null;
        userId: string | null;
        createdAt: string | null;
        lastAccessedAt: string | null;
    }>;
    /**
     * Validate that this database belongs to the expected organization
     */
    validateOrg(expectedOrgId: string): Promise<boolean>;
    private getLocalEntity;
    private rowToEntity;
    private base64ToBytes;
}
//# sourceMappingURL=LocalDatabase.d.ts.map