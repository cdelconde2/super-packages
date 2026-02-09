/**
 * UpdateRunner - Core logic for checking and applying updates
 */
import type { SupabaseClient } from '@supabase/supabase-js';
import type { DatabaseClient, CheckStatusResult, ApplyResult, UpdateDefinition } from './types';
export declare class UpdateRunner {
    private db;
    private supabase;
    constructor(db: DatabaseClient, supabase: SupabaseClient);
    /**
     * Check if an update is applied and auto-record if applied but not tracked
     */
    checkAndRecordStatus(orgId: string, schemaName: string, updateId: string): Promise<CheckStatusResult>;
    /**
     * Apply an update to a tenant schema
     * @param force - If true, re-applies the update even if already applied
     */
    applyUpdate(orgId: string, schemaName: string, updateId: string, userId: string, source: 'admin' | 'web', force?: boolean): Promise<void>;
    /**
     * Apply an update to multiple organizations
     */
    applyUpdateToMany(organizations: Array<{
        orgId: string;
        schemaName: string;
    }>, updateId: string, userId: string, source: 'admin' | 'web'): Promise<ApplyResult[]>;
    /**
     * Sync update definitions from code to the database
     * Should be called from admin to populate the updates table
     */
    syncUpdatesToDatabase(): Promise<{
        synced: number;
        errors: string[];
    }>;
    /**
     * Check all updates for an organization and return their statuses
     */
    checkAllUpdatesForOrg(orgId: string, schemaName: string): Promise<Array<{
        updateId: string;
        isApplied: boolean;
        wasAutoRecorded: boolean;
    }>>;
    /**
     * Get all update definitions
     */
    static getAllUpdates(): UpdateDefinition[];
    /**
     * Get update definition by ID
     */
    static getUpdate(id: string): UpdateDefinition | undefined;
}
//# sourceMappingURL=runner.d.ts.map