/**
 * MutationQueue - Manages offline mutations pending sync
 */
export class MutationQueue {
    db;
    constructor(db) {
        this.db = db;
    }
    /**
     * Add a mutation to the queue
     */
    async enqueue(mutation) {
        const { adapter } = this.db;
        await adapter.execute(`INSERT INTO mutation_queue 
       (entity_id, schema_key, operation, changes, crdt_update, timestamp, created_at)
       VALUES (?, ?, ?, ?, ?, ?, datetime('now'))`, [
            mutation.entityId,
            mutation.schemaKey,
            mutation.operation,
            JSON.stringify(mutation.changes),
            mutation.crdtUpdate,
            mutation.timestamp
        ]);
    }
    /**
     * Get all pending mutations
     */
    async getPending() {
        const { adapter } = this.db;
        const rows = await adapter.query(`SELECT * FROM mutation_queue ORDER BY created_at ASC`);
        return rows.map(row => ({
            id: String(row.id),
            entityId: row.entity_id,
            schemaKey: row.schema_key,
            operation: row.operation,
            changes: JSON.parse(row.changes),
            crdtUpdate: row.crdt_update ? new Uint8Array(row.crdt_update) : new Uint8Array(),
            timestamp: row.timestamp,
            retryCount: row.retry_count,
        }));
    }
    /**
     * Get pending mutations for a specific entity
     */
    async getPendingForEntity(entityId) {
        const { adapter } = this.db;
        const rows = await adapter.query(`SELECT * FROM mutation_queue WHERE entity_id = ? ORDER BY created_at ASC`, [entityId]);
        return rows.map(row => ({
            id: String(row.id),
            entityId: row.entity_id,
            schemaKey: row.schema_key,
            operation: row.operation,
            changes: JSON.parse(row.changes),
            crdtUpdate: row.crdt_update ? new Uint8Array(row.crdt_update) : new Uint8Array(),
            timestamp: row.timestamp,
            retryCount: row.retry_count,
        }));
    }
    /**
     * Mark a mutation as synced (remove from queue)
     */
    async markSynced(mutationId) {
        const { adapter } = this.db;
        await adapter.execute(`DELETE FROM mutation_queue WHERE id = ?`, [parseInt(mutationId, 10)]);
    }
    /**
     * Mark multiple mutations as synced
     */
    async markManySynced(mutationIds) {
        if (mutationIds.length === 0)
            return;
        const { adapter } = this.db;
        const placeholders = mutationIds.map(() => '?').join(', ');
        await adapter.execute(`DELETE FROM mutation_queue WHERE id IN (${placeholders})`, mutationIds.map(id => parseInt(id, 10)));
    }
    /**
     * Increment retry count and record error
     */
    async recordError(mutationId, error) {
        const { adapter } = this.db;
        await adapter.execute(`UPDATE mutation_queue 
       SET retry_count = retry_count + 1, last_error = ?
       WHERE id = ?`, [error, parseInt(mutationId, 10)]);
    }
    /**
     * Get count of pending mutations
     */
    async count() {
        const { adapter } = this.db;
        const rows = await adapter.query(`SELECT COUNT(*) as count FROM mutation_queue`);
        return rows[0]?.count || 0;
    }
    /**
     * Clear all mutations (use with caution)
     */
    async clear() {
        const { adapter } = this.db;
        await adapter.execute(`DELETE FROM mutation_queue`);
    }
    /**
     * Remove mutations that have exceeded retry limit
     */
    async removeStale(maxRetries = 10) {
        const { adapter } = this.db;
        const stale = await adapter.query(`SELECT id FROM mutation_queue WHERE retry_count >= ?`, [maxRetries]);
        if (stale.length > 0) {
            const placeholders = stale.map(() => '?').join(', ');
            await adapter.execute(`DELETE FROM mutation_queue WHERE id IN (${placeholders})`, stale.map(r => r.id));
        }
        return stale.length;
    }
}
//# sourceMappingURL=MutationQueue.js.map