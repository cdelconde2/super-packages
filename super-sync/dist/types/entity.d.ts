/**
 * Entity types - matches the server-side entity model
 */
/**
 * Base entity interface matching the server schema
 */
export interface Entity {
    id: string;
    schema_key: string;
    name: string;
    status: string | null;
    owner_id: string | null;
    data: Record<string, unknown>;
    tags: string[] | null;
    created_by: string;
    created_at: string;
    updated_at: string;
}
/**
 * Local entity with sync metadata
 * These fields are stored locally but not synced to server
 */
export interface LocalEntity extends Entity {
    /** Server's version number for this entity */
    _serverVersion: number | null;
    /** Local version, incremented on each local change */
    _localVersion: number;
    /** Encoded CRDT state (Yjs) */
    _crdtState: Uint8Array | null;
    /** Current sync status */
    _syncStatus: 'synced' | 'pending' | 'conflict';
    /** Last time this entity was synced with server */
    _lastSyncedAt: string | null;
}
/**
 * Entity schema definition
 */
export interface EntitySchema {
    id: string;
    key: string;
    name: string;
    description: string | null;
    icon: string | null;
    color: string | null;
    is_system: boolean;
    fields_schema: Record<string, unknown>;
    relationships: unknown[];
    created_at: string;
    updated_at: string;
}
/**
 * Input for creating a new entity
 */
export interface CreateEntityInput {
    name: string;
    status?: string;
    owner_id?: string;
    data?: Record<string, unknown>;
    tags?: string[];
}
/**
 * Input for updating an entity
 */
export interface UpdateEntityInput {
    name?: string;
    status?: string;
    owner_id?: string;
    data?: Record<string, unknown>;
    tags?: string[];
}
//# sourceMappingURL=entity.d.ts.map