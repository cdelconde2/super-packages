/**
 * WebSQLiteAdapter - SQLite adapter for web browsers using sql.js with OPFS persistence
 *
 * This adapter is the last priority, for limited web offline scenarios.
 * Uses sql.js (SQLite compiled to WebAssembly) with OPFS for persistence.
 */
import type { StorageAdapter, Platform } from '../../types/adapter';
export declare class WebSQLiteAdapter implements StorageAdapter {
    private db;
    private SQL;
    private dbName;
    private persistTimeout;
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
     * Load database from OPFS
     */
    private loadFromOPFS;
    /**
     * Persist database to OPFS
     */
    private persist;
    /**
     * Schedule a debounced persist operation
     */
    private schedulePersist;
    /**
     * Ensure the database is open
     */
    private ensureOpen;
}
//# sourceMappingURL=WebSQLiteAdapter.d.ts.map