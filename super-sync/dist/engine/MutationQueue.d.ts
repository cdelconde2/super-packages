/**
 * MutationQueue - Manages offline mutations pending sync
 */
import type { LocalDatabase } from '../storage/LocalDatabase';
import type { Mutation } from '../types/sync';
export declare class MutationQueue {
    private db;
    constructor(db: LocalDatabase);
    /**
     * Add a mutation to the queue
     */
    enqueue(mutation: Omit<Mutation, 'id' | 'retryCount'>): Promise<void>;
    /**
     * Get all pending mutations
     */
    getPending(): Promise<Mutation[]>;
    /**
     * Get pending mutations for a specific entity
     */
    getPendingForEntity(entityId: string): Promise<Mutation[]>;
    /**
     * Mark a mutation as synced (remove from queue)
     */
    markSynced(mutationId: string): Promise<void>;
    /**
     * Mark multiple mutations as synced
     */
    markManySynced(mutationIds: string[]): Promise<void>;
    /**
     * Increment retry count and record error
     */
    recordError(mutationId: string, error: string): Promise<void>;
    /**
     * Get count of pending mutations
     */
    count(): Promise<number>;
    /**
     * Clear all mutations (use with caution)
     */
    clear(): Promise<void>;
    /**
     * Remove mutations that have exceeded retry limit
     */
    removeStale(maxRetries?: number): Promise<number>;
}
//# sourceMappingURL=MutationQueue.d.ts.map