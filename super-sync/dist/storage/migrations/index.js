/**
 * Migration runner
 */
import { migration001, MIGRATION_VERSION } from './001_initial';
const MIGRATIONS = {
    1: migration001,
};
/**
 * Run all pending migrations
 */
export async function runMigrations(adapter) {
    // Ensure migrations table exists
    await adapter.execute(`
    CREATE TABLE IF NOT EXISTS _migrations (
      version INTEGER PRIMARY KEY,
      applied_at TEXT NOT NULL DEFAULT (datetime('now'))
    )
  `);
    // Get current version
    const rows = await adapter.query('SELECT MAX(version) as version FROM _migrations');
    const currentVersion = rows[0]?.version || 0;
    // Apply pending migrations
    for (let version = currentVersion + 1; version <= MIGRATION_VERSION; version++) {
        const migration = MIGRATIONS[version];
        if (migration) {
            console.log(`Applying migration ${version}...`);
            await adapter.execute(migration);
            await adapter.execute('INSERT OR IGNORE INTO _migrations (version) VALUES (?)', [version]);
            console.log(`Migration ${version} applied.`);
        }
    }
}
export { MIGRATION_VERSION };
//# sourceMappingURL=index.js.map