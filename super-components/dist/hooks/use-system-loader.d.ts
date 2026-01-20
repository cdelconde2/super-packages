import type { ViewConfig } from '../lib/views/types';
import type { Entity, EntityItem } from '../types/entity';
import type { ApiAdapter } from '../types/api';
export interface SystemLoaderState<T> {
    config: ViewConfig | null;
    entities: T[];
    total: number;
    loading: boolean;
    error: string | null;
    activated: boolean;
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