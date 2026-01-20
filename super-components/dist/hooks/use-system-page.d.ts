import type { NavigationAdapter } from '../types/navigation';
import type { EntityListState } from '../types/entity';
export interface UseSystemPageOptions {
    /** Navigation adapter for URL management */
    navigation: NavigationAdapter;
    /** Default page size */
    defaultPageSize?: number;
    /** Default sort field */
    defaultSort?: string;
}
export interface UseSystemPageResult {
    /** Current state from URL */
    state: EntityListState;
    /** Update URL state */
    setState: (updates: Partial<EntityListState>) => void;
    /** Replace entire state (resets pagination) */
    replaceState: (newState: EntityListState) => void;
    /** Current search query */
    search: string;
    /** Update search query */
    setSearch: (query: string) => void;
    /** Current filter value */
    filter: string;
    /** Update filter */
    setFilter: (filter: string) => void;
    /** Current sort value */
    sort: string;
    /** Update sort */
    setSort: (sort: string) => void;
    /** Current page */
    page: number;
    /** Update page */
    setPage: (page: number) => void;
    /** Page size */
    pageSize: number;
    /** Current segment ID */
    segmentId: string | undefined;
    /** Update segment ID */
    setSegmentId: (id: string | undefined) => void;
}
/**
 * Hook to manage system page URL state
 * Syncs search, filter, sort, page, and segment to URL parameters
 */
export declare function useSystemPage(options: UseSystemPageOptions): UseSystemPageResult;
//# sourceMappingURL=use-system-page.d.ts.map