/**
 * EntityDoc - Yjs Document wrapper for CRDT-based entity sync
 *
 * This class wraps a Yjs Doc to provide CRDT conflict resolution
 * for entity data. Used by both client (sync engine) and server (push endpoint).
 */
import * as Y from 'yjs';
export class EntityDoc {
    /** The underlying Yjs document */
    doc;
    /** Root map containing entity fields */
    root;
    /**
     * Create a new EntityDoc
     * @param entityId - Unique entity ID (used as doc GUID)
     * @param initialState - Optional encoded CRDT state to initialize from
     */
    constructor(entityId, initialState) {
        this.doc = new Y.Doc({ guid: entityId });
        // Apply initial state if provided
        if (initialState && initialState.length > 0) {
            Y.applyUpdate(this.doc, initialState);
        }
        this.root = this.doc.getMap('root');
    }
    /**
     * Apply changes to the entity
     * @param changes - Partial entity with changes to apply
     * @returns The encoded CRDT update (diff) for this change
     */
    applyChanges(changes) {
        // Capture state before changes for computing diff
        const stateBefore = Y.encodeStateVector(this.doc);
        this.doc.transact(() => {
            for (const [key, value] of Object.entries(changes)) {
                if (key === 'data' && typeof value === 'object' && value !== null) {
                    // Handle nested data object with deep merge
                    let dataMap = this.root.get('data');
                    if (!dataMap || !(dataMap instanceof Y.Map)) {
                        dataMap = new Y.Map();
                        this.root.set('data', dataMap);
                    }
                    for (const [dk, dv] of Object.entries(value)) {
                        dataMap.set(dk, dv);
                    }
                }
                else if (key === 'tags' && Array.isArray(value)) {
                    // Store tags as Y.Array for proper CRDT handling
                    let tagsArray = this.root.get('tags');
                    if (!tagsArray || !(tagsArray instanceof Y.Array)) {
                        tagsArray = new Y.Array();
                        this.root.set('tags', tagsArray);
                    }
                    // Clear and repopulate
                    tagsArray.delete(0, tagsArray.length);
                    tagsArray.push(value);
                }
                else {
                    this.root.set(key, value);
                }
            }
            // Always update the timestamp
            this.root.set('updated_at', new Date().toISOString());
        });
        // Return only the diff since before the changes
        return Y.encodeStateAsUpdate(this.doc, stateBefore);
    }
    /**
     * Initialize entity with all fields (for new entities)
     * @param entity - Full entity to initialize
     */
    initializeEntity(entity) {
        this.doc.transact(() => {
            // Set all scalar fields
            this.root.set('id', entity.id);
            this.root.set('schema_key', entity.schema_key);
            this.root.set('name', entity.name);
            this.root.set('status', entity.status);
            this.root.set('owner_id', entity.owner_id);
            this.root.set('created_by', entity.created_by);
            this.root.set('created_at', entity.created_at);
            this.root.set('updated_at', entity.updated_at);
            // Set data as Y.Map
            const dataMap = new Y.Map();
            if (entity.data) {
                for (const [k, v] of Object.entries(entity.data)) {
                    dataMap.set(k, v);
                }
            }
            this.root.set('data', dataMap);
            // Set tags as Y.Array
            const tagsArray = new Y.Array();
            if (entity.tags) {
                tagsArray.push(entity.tags);
            }
            this.root.set('tags', tagsArray);
        });
    }
    /**
     * Merge a remote CRDT update into this document
     * This is the core of conflict resolution - Yjs handles merging automatically
     * @param remoteUpdate - Encoded CRDT update from remote
     */
    mergeRemote(remoteUpdate) {
        const update = typeof remoteUpdate === 'string'
            ? this.base64ToUint8Array(remoteUpdate)
            : remoteUpdate;
        if (update.length > 0) {
            Y.applyUpdate(this.doc, update);
        }
    }
    /**
     * Get the current entity state from the CRDT document
     * @returns Entity object
     */
    toEntity() {
        const obj = {};
        this.root.forEach((value, key) => {
            if (value instanceof Y.Map) {
                // Convert Y.Map to plain object
                obj[key] = Object.fromEntries(value.entries());
            }
            else if (value instanceof Y.Array) {
                // Convert Y.Array to plain array
                obj[key] = value.toArray();
            }
            else {
                obj[key] = value;
            }
        });
        return obj;
    }
    /**
     * Get the full encoded CRDT state for storage
     * @returns Encoded state that can be stored and later restored
     */
    getEncodedState() {
        return Y.encodeStateAsUpdate(this.doc);
    }
    /**
     * Get the encoded state as a base64 string
     * Useful for JSON serialization
     */
    getEncodedStateBase64() {
        return this.uint8ArrayToBase64(this.getEncodedState());
    }
    /**
     * Get the state vector (for computing diffs)
     */
    getStateVector() {
        return Y.encodeStateVector(this.doc);
    }
    /**
     * Check if there are differences between this doc and another state
     * @param otherState - Another encoded state to compare
     * @returns true if there are differences
     */
    hasDifferences(otherState) {
        const sv1 = Y.encodeStateVector(this.doc);
        const tempDoc = new Y.Doc();
        Y.applyUpdate(tempDoc, otherState);
        const sv2 = Y.encodeStateVector(tempDoc);
        tempDoc.destroy();
        return !this.stateVectorsEqual(sv1, sv2);
    }
    /**
     * Compute the diff (missing updates) between this doc and a state vector
     * @param stateVector - Remote state vector
     * @returns Updates that the remote is missing
     */
    computeDiff(stateVector) {
        return Y.encodeStateAsUpdate(this.doc, stateVector);
    }
    /**
     * Destroy the document and free resources
     */
    destroy() {
        this.doc.destroy();
    }
    // ─────────────────────────────────────────────────────────
    // Private helpers
    // ─────────────────────────────────────────────────────────
    stateVectorsEqual(sv1, sv2) {
        if (sv1.length !== sv2.length)
            return false;
        for (let i = 0; i < sv1.length; i++) {
            if (sv1[i] !== sv2[i])
                return false;
        }
        return true;
    }
    uint8ArrayToBase64(bytes) {
        // Works in both Node.js and browser
        if (typeof Buffer !== 'undefined') {
            return Buffer.from(bytes).toString('base64');
        }
        // Browser fallback
        let binary = '';
        for (let i = 0; i < bytes.length; i++) {
            binary += String.fromCharCode(bytes[i]);
        }
        return btoa(binary);
    }
    base64ToUint8Array(base64) {
        // Works in both Node.js and browser
        if (typeof Buffer !== 'undefined') {
            return new Uint8Array(Buffer.from(base64, 'base64'));
        }
        // Browser fallback
        const binary = atob(base64);
        const bytes = new Uint8Array(binary.length);
        for (let i = 0; i < binary.length; i++) {
            bytes[i] = binary.charCodeAt(i);
        }
        return bytes;
    }
}
//# sourceMappingURL=EntityDoc.js.map