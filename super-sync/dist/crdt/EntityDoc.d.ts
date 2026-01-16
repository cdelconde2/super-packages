/**
 * EntityDoc - Yjs Document wrapper for CRDT-based entity sync
 *
 * This class wraps a Yjs Doc to provide CRDT conflict resolution
 * for entity data. Used by both client (sync engine) and server (push endpoint).
 */
import * as Y from 'yjs';
import type { Entity } from '../types/entity';
export declare class EntityDoc {
    /** The underlying Yjs document */
    readonly doc: Y.Doc;
    /** Root map containing entity fields */
    private root;
    /**
     * Create a new EntityDoc
     * @param entityId - Unique entity ID (used as doc GUID)
     * @param initialState - Optional encoded CRDT state to initialize from
     */
    constructor(entityId: string, initialState?: Uint8Array | null);
    /**
     * Apply changes to the entity
     * @param changes - Partial entity with changes to apply
     * @returns The encoded CRDT update (diff) for this change
     */
    applyChanges(changes: Partial<Entity>): Uint8Array;
    /**
     * Initialize entity with all fields (for new entities)
     * @param entity - Full entity to initialize
     */
    initializeEntity(entity: Entity): void;
    /**
     * Merge a remote CRDT update into this document
     * This is the core of conflict resolution - Yjs handles merging automatically
     * @param remoteUpdate - Encoded CRDT update from remote
     */
    mergeRemote(remoteUpdate: Uint8Array | string): void;
    /**
     * Get the current entity state from the CRDT document
     * @returns Entity object
     */
    toEntity(): Entity;
    /**
     * Get the full encoded CRDT state for storage
     * @returns Encoded state that can be stored and later restored
     */
    getEncodedState(): Uint8Array;
    /**
     * Get the encoded state as a base64 string
     * Useful for JSON serialization
     */
    getEncodedStateBase64(): string;
    /**
     * Get the state vector (for computing diffs)
     */
    getStateVector(): Uint8Array;
    /**
     * Check if there are differences between this doc and another state
     * @param otherState - Another encoded state to compare
     * @returns true if there are differences
     */
    hasDifferences(otherState: Uint8Array): boolean;
    /**
     * Compute the diff (missing updates) between this doc and a state vector
     * @param stateVector - Remote state vector
     * @returns Updates that the remote is missing
     */
    computeDiff(stateVector: Uint8Array): Uint8Array;
    /**
     * Destroy the document and free resources
     */
    destroy(): void;
    private stateVectorsEqual;
    private uint8ArrayToBase64;
    private base64ToUint8Array;
}
//# sourceMappingURL=EntityDoc.d.ts.map