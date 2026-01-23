import type { ViewConfig } from '../lib/views/types';
import type { Entity, EntityItem } from '../types/entity';
import type { ApiAdapter } from '../types/api';
export interface SystemLoaderState<T> {
    config: ViewConfig | null;
    entities: T[];
    total: number;
    /** True when no data available yet (blocking) */
    loading: boolean;
    /** True when fetching fresh data with cached data already displayed (non-blocking) */
    isRefreshing: boolean;
    error: string | null;
    activated: boolean;
}
/**
 * Cached system data structure (for local-first loading)
 */
export interface CachedSystemData {
    systemKey: string;
    activated: boolean;
    config: unknown | null;
    entities: Entity[];
    total: number;
    timestamp: number;
}
/**
 * Local cache interface for local-first loading
 */
export interface LocalCacheAdapter {
    /** Get cached system data (returns null if not cached or expired) */
    getSystemData: (systemKey: string) => Promise<CachedSystemData | null>;
    /** Save system data to cache */
    saveSystemData: (systemKey: string, data: Omit<CachedSystemData, 'systemKey' | 'timestamp'>) => Promise<void>;
}
export interface SystemLoaderOptions<T> {
    /** API adapter for making requests */
    api: ApiAdapter;
    /** Transform function to convert Entity to your component's format */
    entityTransform?: (entity: Entity) => T;
    /** Maximum number of entities to load initially (default: 100) */
    limit?: number;
    /** Whether to load entities (default: true) */
    includeEntities?: boolean;
    /** Whether to skip loading on mount (default: false) */
    skipInitialLoad?: boolean;
    /** Optional local cache adapter for local-first loading */
    localCache?: LocalCacheAdapter;
    /** Whether initial sync is in progress (if true, wait before fetching) */
    isSyncing?: boolean;
}
export interface SystemLoaderResult<T> extends SystemLoaderState<T> {
    /** Reload data */
    reload: () => Promise<void>;
    /** Activate the system */
    activate: () => Promise<boolean>;
    /** Whether activation is in progress */
    activating: boolean;
}
/**
 * Hook to load system status + initial entities in one request
 * Includes retry logic for transient errors and handles race conditions
 *
 * @param systemKey - The system key (e.g., "crm", "files")
 * @param options - Configuration options including API adapter
 */
export declare function useSystemLoader<T = EntityItem>(systemKey: string, options: SystemLoaderOptions<T>): SystemLoaderResult<T>;
//# sourceMappingURL=use-system-loader.d.ts.map