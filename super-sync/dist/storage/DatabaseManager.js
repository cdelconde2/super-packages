/**
 * DatabaseManager - Utility for managing per-organization local databases
 *
 * Provides methods for:
 * - Listing all local org databases
 * - Deleting an org's local database (for logout/cleanup)
 * - Getting database info per org
 */
/**
 * Get the database name pattern for matching org databases
 */
const ORG_DB_PREFIX = 'super_org_';
const ORG_DB_SUFFIX = '.db';
/**
 * Extract organization ID from database filename
 */
function extractOrgId(filename) {
    if (!filename.startsWith(ORG_DB_PREFIX) || !filename.endsWith(ORG_DB_SUFFIX)) {
        return null;
    }
    return filename.slice(ORG_DB_PREFIX.length, -ORG_DB_SUFFIX.length);
}
/**
 * DatabaseManager for web platform using OPFS
 */
async function listDatabasesWeb() {
    if (typeof navigator === 'undefined' || !navigator.storage?.getDirectory) {
        return [];
    }
    try {
        const root = await navigator.storage.getDirectory();
        const databases = [];
        // @ts-expect-error - TypeScript doesn't know about async iterator on FileSystemDirectoryHandle
        for await (const [name, handle] of root.entries()) {
            const orgId = extractOrgId(name);
            if (orgId && handle.kind === 'file') {
                const fileHandle = handle;
                const file = await fileHandle.getFile();
                databases.push({
                    organizationId: orgId,
                    databaseName: name,
                    size: file.size,
                    lastModified: new Date(file.lastModified),
                });
            }
        }
        return databases;
    }
    catch (error) {
        console.error('Failed to list OPFS databases:', error);
        return [];
    }
}
/**
 * Delete a database on web platform using OPFS
 */
async function deleteDatabaseWeb(organizationId) {
    if (typeof navigator === 'undefined' || !navigator.storage?.getDirectory) {
        return false;
    }
    try {
        const root = await navigator.storage.getDirectory();
        const dbName = `${ORG_DB_PREFIX}${organizationId}${ORG_DB_SUFFIX}`;
        await root.removeEntry(dbName);
        return true;
    }
    catch (error) {
        console.error(`Failed to delete database for org ${organizationId}:`, error);
        return false;
    }
}
/**
 * DatabaseManager for Node.js/Electron platform
 */
async function listDatabasesNode(dataPath) {
    try {
        // Dynamic import for Node.js modules
        const fs = await import('fs/promises');
        const path = await import('path');
        const dbPath = dataPath || process.cwd();
        const files = await fs.readdir(dbPath);
        const databases = [];
        for (const file of files) {
            const orgId = extractOrgId(file);
            if (orgId) {
                const filePath = path.join(dbPath, file);
                const stats = await fs.stat(filePath);
                databases.push({
                    organizationId: orgId,
                    databaseName: file,
                    size: stats.size,
                    lastModified: stats.mtime,
                });
            }
        }
        return databases;
    }
    catch (error) {
        console.error('Failed to list Node databases:', error);
        return [];
    }
}
/**
 * Delete a database on Node.js/Electron platform
 */
async function deleteDatabaseNode(organizationId, dataPath) {
    try {
        const fs = await import('fs/promises');
        const path = await import('path');
        const dbPath = dataPath || process.cwd();
        const dbName = `${ORG_DB_PREFIX}${organizationId}${ORG_DB_SUFFIX}`;
        const filePath = path.join(dbPath, dbName);
        await fs.unlink(filePath);
        return true;
    }
    catch (error) {
        console.error(`Failed to delete database for org ${organizationId}:`, error);
        return false;
    }
}
/**
 * Map abstract Platform type to internal platform for database operations
 */
function mapToInternalPlatform(platform) {
    switch (platform) {
        case 'web':
            return 'web';
        case 'mobile':
            return 'expo';
        case 'desktop':
            return 'node';
        default:
            return 'web';
    }
}
/**
 * DatabaseManager - Cross-platform database management utilities
 */
export class DatabaseManager {
    internalPlatform;
    dataPath;
    constructor(platform, dataPath) {
        this.internalPlatform = platform ? mapToInternalPlatform(platform) : this.detectPlatform();
        this.dataPath = dataPath;
    }
    detectPlatform() {
        if (typeof window !== 'undefined' && typeof navigator !== 'undefined') {
            // Check if we're in Electron renderer
            if (typeof process !== 'undefined' && process.versions?.electron) {
                return 'node'; // Electron uses node-based storage
            }
            return 'web';
        }
        return 'node';
    }
    /**
     * List all organization databases on this device
     */
    async listDatabases() {
        switch (this.internalPlatform) {
            case 'web':
                return listDatabasesWeb();
            case 'node':
                return listDatabasesNode(this.dataPath);
            case 'expo':
                // Expo databases are managed through expo-file-system
                // This would need native module access to list SQLite databases
                console.warn('listDatabases not fully implemented for Expo');
                return [];
            default:
                return [];
        }
    }
    /**
     * Delete a specific organization's local database
     * Use this on logout or when cleaning up stale data
     */
    async deleteDatabase(organizationId) {
        switch (this.internalPlatform) {
            case 'web':
                return deleteDatabaseWeb(organizationId);
            case 'node':
                return deleteDatabaseNode(organizationId, this.dataPath);
            case 'expo':
                // Expo databases would need expo-file-system to delete
                console.warn('deleteDatabase not fully implemented for Expo');
                return false;
            default:
                return false;
        }
    }
    /**
     * Delete all local databases
     * Use this for full logout across all organizations
     */
    async deleteAllDatabases() {
        const databases = await this.listDatabases();
        const deleted = [];
        const failed = [];
        for (const db of databases) {
            const success = await this.deleteDatabase(db.organizationId);
            if (success) {
                deleted.push(db.organizationId);
            }
            else {
                failed.push(db.organizationId);
            }
        }
        return { deleted, failed };
    }
    /**
     * Get total storage used by all org databases
     */
    async getTotalStorageUsed() {
        const databases = await this.listDatabases();
        return databases.reduce((total, db) => total + (db.size || 0), 0);
    }
    /**
     * Get database info for a specific organization
     */
    async getDatabaseInfo(organizationId) {
        const databases = await this.listDatabases();
        return databases.find(db => db.organizationId === organizationId) || null;
    }
    /**
     * Check if a database exists for an organization
     */
    async databaseExists(organizationId) {
        const info = await this.getDatabaseInfo(organizationId);
        return info !== null;
    }
}
export default DatabaseManager;
//# sourceMappingURL=DatabaseManager.js.map