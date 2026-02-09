import { type ReactNode } from 'react';
import type { NavigationAdapter } from '../../types/navigation';
import type { ApiAdapter } from '../../types/api';
import type { EntityItem, EntityTransform } from '../../types/entity';
import type { ViewConfig } from '../../lib/views/types';
import { type LocalCacheAdapter } from '../../hooks/use-system-loader';
export interface SystemPageProps<T extends EntityItem = EntityItem> {
    /** System key (e.g., "projects", "crm") */
    systemKey: string;
    /** Entity schema key (e.g., "project", "contact") */
    schemaKey: string;
    /** Base path for navigation (e.g., "/projects") */
    basePath: string;
    /** Navigation adapter for URL management */
    navigation: NavigationAdapter;
    /** API adapter for requests */
    api: ApiAdapter;
    /** Optional local cache adapter for local-first loading */
    localCache?: LocalCacheAdapter;
    /** Whether initial sync is in progress (waits before loading to avoid duplicate fetches) */
    isSyncing?: boolean;
    /** Transform function to convert raw entity to list item */
    entityTransform?: EntityTransform<T>;
    /** Entity label for singular display */
    entityLabelSingular?: string;
    /** Entity label for plural display */
    entityLabelPlural?: string;
    /** Handler for adding new entity */
    onAdd?: () => void;
    /** Handler for deleting entity */
    onDelete?: (item: T) => Promise<void>;
    /** Handler for archiving entity */
    onArchive?: (item: T) => Promise<void>;
    /** Handler for custom actions */
    onAction?: (action: string, item: T) => Promise<void>;
    /** Enable folder structure */
    enableFolders?: boolean;
    /** Folder entity type */
    folderEntityType?: string;
    /** Handler for creating folder */
    onCreateFolder?: () => Promise<void>;
    /** Handler for moving to folder */
    onMoveToFolder?: (itemId: string, folderId: string | null) => Promise<void>;
    /** Custom empty state when no entities */
    customEmptyState?: ReactNode;
    /** Header content (rendered above entity list) */
    headerContent?: ReactNode;
    /** Footer content (rendered below entity list) */
    footerContent?: ReactNode;
    /** Sidebar content */
    sidebarContent?: ReactNode;
    /** Override view config from API */
    viewConfig?: ViewConfig;
    /** Render function for entity list (receives entities and handlers) */
    renderEntityList?: (props: {
        entities: T[];
        loading: boolean;
        /** True when fetching fresh data with cached data displayed (non-blocking) */
        isRefreshing: boolean;
        onAction: (action: string, item: T) => void;
        onNavigate: (item: T) => void;
        viewConfig: ViewConfig | null;
    }) => ReactNode;
    /** Render function for activated content (receives everything) */
    renderContent?: (props: {
        entities: T[];
        loading: boolean;
        /** True when fetching fresh data with cached data displayed (non-blocking) */
        isRefreshing: boolean;
        error: string | null;
        config: ViewConfig | null;
        onAdd: () => void;
        onAction: (action: string, item: T) => void;
        onNavigate: (item: T) => void;
        reload: () => void;
    }) => ReactNode;
    /** Initial limit for entities */
    initialLimit?: number;
    /** Whether to include entities in initial load */
    includeEntities?: boolean;
}
export declare function SystemPage<T extends EntityItem = EntityItem>({ systemKey, schemaKey, basePath, navigation, api, localCache, isSyncing, entityTransform, entityLabelSingular, entityLabelPlural, onAdd, onDelete, onArchive, onAction, enableFolders, folderEntityType, onCreateFolder, onMoveToFolder, customEmptyState, headerContent, footerContent, sidebarContent, viewConfig: viewConfigOverride, renderEntityList, renderContent, initialLimit, includeEntities, }: SystemPageProps<T>): string | number | bigint | boolean | import("react/jsx-runtime").JSX.Element | Iterable<ReactNode> | Promise<string | number | bigint | boolean | import("react").ReactPortal | import("react").ReactElement<unknown, string | import("react").JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | null | undefined;
//# sourceMappingURL=system-page.d.ts.map