/**
 * Migration runner
 */
import { MIGRATION_VERSION } from './001_initial';
import type { StorageAdapter } from '../../types/adapter';
/**
 * Run all pending migrations
 */
export declare function runMigrations(adapter: StorageAdapter): Promise<void>;
export { MIGRATION_VERSION };
//# sourceMappingURL=index.d.ts.map