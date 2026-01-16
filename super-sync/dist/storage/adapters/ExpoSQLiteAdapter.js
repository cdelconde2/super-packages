/**
 * ExpoSQLiteAdapter - SQLite adapter for React Native using expo-sqlite
 *
 * This is the primary mobile adapter for the sync engine.
 */
import * as ExpoSQLite from 'expo-sqlite';
export class ExpoSQLiteAdapter {
    db = null;
    platform = 'mobile';
    supportsEncryption = false; // expo-sqlite/next supports SQLCipher
    /**
     * Open the database
     */
    async open(dbName, _encryptionKey) {
        this.db = await ExpoSQLite.openDatabaseAsync(dbName);
    }
    /**
     * Close the database
     */
    async close() {
        if (this.db) {
            await this.db.closeAsync();
            this.db = null;
        }
    }
    /**
     * Execute a SQL statement
     */
    async execute(sql, params) {
        this.ensureOpen();
        // Handle multiple statements (for migrations)
        if (sql.includes(';') && !params?.length) {
            await this.db.execAsync(sql);
        }
        else {
            await this.db.runAsync(sql, (params || []));
        }
    }
    /**
     * Execute a query and return results
     */
    async query(sql, params) {
        this.ensureOpen();
        return this.db.getAllAsync(sql, (params || []));
    }
    /**
     * Execute a function within a transaction
     */
    async transaction(fn) {
        this.ensureOpen();
        // expo-sqlite's withTransactionAsync returns void, so we handle it
        let result;
        await this.db.withTransactionAsync(async () => {
            result = await fn();
        });
        return result;
    }
    /**
     * Ensure the database is open
     */
    ensureOpen() {
        if (!this.db) {
            throw new Error('Database is not open. Call open() first.');
        }
    }
}
//# sourceMappingURL=ExpoSQLiteAdapter.js.map