/**
 * ExpoSQLiteAdapter - SQLite adapter for React Native using expo-sqlite
 *
 * This is the primary mobile adapter for the sync engine.
 */
import type { StorageAdapter, Platform } from '../../types/adapter';
export declare class ExpoSQLiteAdapter implements StorageAdapter {
    private db;
    readonly platform: Platform;
    readonly supportsEncryption = false;
    /**
     * Open the database
     */
    open(dbName: string, _encryptionKey?: string): Promise<void>;
    /**
     * Close the database
     */
    close(): Promise<void>;
    /**
     * Execute a SQL statement
     */
    execute(sql: string, params?: unknown[]): Promise<void>;
    /**
     * Execute a query and return results
     */
    query<T>(sql: string, params?: unknown[]): Promise<T[]>;
    /**
     * Execute a function within a transaction
     */
    transaction<T>(fn: () => Promise<T>): Promise<T>;
    /**
     * Ensure the database is open
     */
    private ensureOpen;
}
//# sourceMappingURL=ExpoSQLiteAdapter.d.ts.map