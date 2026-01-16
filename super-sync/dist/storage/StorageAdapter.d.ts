/**
 * Storage Adapter - Abstract interface for platform-specific SQLite implementations
 */
import type { StorageAdapter, Platform } from '../types/adapter';
export type { StorageAdapter, Platform };
/**
 * Detect the current platform
 */
export declare function detectPlatform(): Platform;
/**
 * Create a storage adapter for the current or specified platform
 *
 * For mobile (React Native), you must pass the adapter directly since
 * dynamic imports don't work with Metro bundler.
 */
export declare function createStorageAdapter(platform?: Platform, 
/** Pre-constructed adapter for mobile to avoid dynamic import issues */
prebuiltAdapter?: StorageAdapter): Promise<StorageAdapter>;
//# sourceMappingURL=StorageAdapter.d.ts.map