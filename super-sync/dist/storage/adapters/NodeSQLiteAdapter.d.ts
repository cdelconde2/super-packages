/**
 * NodeSQLiteAdapter - SQLite adapter for Node.js/Electron using better-sqlite3
 *
 * This adapter is used for desktop apps (Electron).
 * Supports encryption via better-sqlite3-sqlcipher variant.
 */
import type { StorageAdapter, Platform } from '../../types/adapter';
export declare class NodeSQLiteAdapter implements StorageAdapter {
    private db;
    readonly platform: Platform;
    readonly supportsEncryption = true;
    /**
     * Open the database
     */
    open(dbName: string, encryptionKey?: string): Promise<void>;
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
     * Note: better-sqlite3 transactions are synchronous
     */
    transaction<T>(fn: () => Promise<T>): Promise<T>;
    /**
     * Ensure the database is open
     */
    private ensureOpen;
}
//# sourceMappingURL=NodeSQLiteAdapter.d.ts.map