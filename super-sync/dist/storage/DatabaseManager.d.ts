/**
 * DatabaseManager - Utility for managing per-organization local databases
 *
 * Provides methods for:
 * - Listing all local org databases
 * - Deleting an org's local database (for logout/cleanup)
 * - Getting database info per org
 */
import type { Platform } from '../types/adapter';
export interface OrgDatabaseInfo {
    organizationId: string;
    databaseName: string;
    /** Size in bytes (if available) */
    size?: number;
    /** Last modified date (if available) */
    lastModified?: Date;
}
/**
 * DatabaseManager - Cross-platform database management utilities
 */
export declare class DatabaseManager {
    private internalPlatform;
    private dataPath?;
    constructor(platform?: Platform, dataPath?: string);
    private detectPlatform;
    /**
     * List all organization databases on this device
     */
    listDatabases(): Promise<OrgDatabaseInfo[]>;
    /**
     * Delete a specific organization's local database
     * Use this on logout or when cleaning up stale data
     */
    deleteDatabase(organizationId: string): Promise<boolean>;
    /**
     * Delete all local databases
     * Use this for full logout across all organizations
     */
    deleteAllDatabases(): Promise<{
        deleted: string[];
        failed: string[];
    }>;
    /**
     * Get total storage used by all org databases
     */
    getTotalStorageUsed(): Promise<number>;
    /**
     * Get database info for a specific organization
     */
    getDatabaseInfo(organizationId: string): Promise<OrgDatabaseInfo | null>;
    /**
     * Check if a database exists for an organization
     */
    databaseExists(organizationId: string): Promise<boolean>;
}
export default DatabaseManager;
//# sourceMappingURL=DatabaseManager.d.ts.map