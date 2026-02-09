import { useCallback, type ReactNode } from 'react'
import type { NavigationAdapter } from '../../types/navigation'
import type { ApiAdapter } from '../../types/api'
import type { Entity, EntityItem, EntityTransform } from '../../types/entity'
import type { ViewConfig } from '../../lib/views/types'
import { useSystemLoader, type LocalCacheAdapter } from '../../hooks/use-system-loader'
import { useSystemPage } from '../../hooks/use-system-page'
import { LoadingState } from '../ui/loading-state'
import { ErrorState } from '../ui/error-state'
import { SystemActivationCard } from '../ui/system-activation-card'
import { NoEntitiesState } from '../ui/empty-state'

// ============================================================================
// Types
// ============================================================================

export interface SystemPageProps<T extends EntityItem = EntityItem> {
  /** System key (e.g., "projects", "crm") */
  systemKey: string
  /** Entity schema key (e.g., "project", "contact") */
  schemaKey: string
  /** Base path for navigation (e.g., "/projects") */
  basePath: string
  /** Navigation adapter for URL management */
  navigation: NavigationAdapter
  /** API adapter for requests */
  api: ApiAdapter
  /** Optional local cache adapter for local-first loading */
  localCache?: LocalCacheAdapter
  /** Whether initial sync is in progress (waits before loading to avoid duplicate fetches) */
  isSyncing?: boolean
  
  // Entity handling
  /** Transform function to convert raw entity to list item */
  entityTransform?: EntityTransform<T>
  /** Entity label for singular display */
  entityLabelSingular?: string
  /** Entity label for plural display */
  entityLabelPlural?: string
  
  // Actions
  /** Handler for adding new entity */
  onAdd?: () => void
  /** Handler for deleting entity */
  onDelete?: (item: T) => Promise<void>
  /** Handler for archiving entity */
  onArchive?: (item: T) => Promise<void>
  /** Handler for custom actions */
  onAction?: (action: string, item: T) => Promise<void>
  
  // Folder support
  /** Enable folder structure */
  enableFolders?: boolean
  /** Folder entity type */
  folderEntityType?: string
  /** Handler for creating folder */
  onCreateFolder?: () => Promise<void>
  /** Handler for moving to folder */
  onMoveToFolder?: (itemId: string, folderId: string | null) => Promise<void>
  
  // Customization slots
  /** Custom empty state when no entities */
  customEmptyState?: ReactNode
  /** Header content (rendered above entity list) */
  headerContent?: ReactNode
  /** Footer content (rendered below entity list) */
  footerContent?: ReactNode
  /** Sidebar content */
  sidebarContent?: ReactNode
  
  // View config override
  /** Override view config from API */
  viewConfig?: ViewConfig
  
  // Render slots for customization
  /** Render function for entity list (receives entities and handlers) */
  renderEntityList?: (props: {
    entities: T[]
    loading: boolean
    /** True when fetching fresh data with cached data displayed (non-blocking) */
    isRefreshing: boolean
    onAction: (action: string, item: T) => void
    onNavigate: (item: T) => void
    viewConfig: ViewConfig | null
  }) => ReactNode
  
  /** Render function for activated content (receives everything) */
  renderContent?: (props: {
    entities: T[]
    loading: boolean
    /** True when fetching fresh data with cached data displayed (non-blocking) */
    isRefreshing: boolean
    error: string | null
    config: ViewConfig | null
    onAdd: () => void
    onAction: (action: string, item: T) => void
    onNavigate: (item: T) => void
    reload: () => void
  }) => ReactNode
  
  // Initial load options
  /** Initial limit for entities */
  initialLimit?: number
  /** Whether to include entities in initial load */
  includeEntities?: boolean
}

// ============================================================================
// Default entity transform
// ============================================================================

function defaultEntityTransform(entity: Entity): EntityItem {
  return {
    id: entity.id,
    name: entity.name,
    type: "item",
    parentId: null,
    createdAt: entity.created_at,
    updatedAt: entity.updated_at,
    status: entity.status || undefined,
    description: (entity.data as Record<string, unknown>)?.description as string | undefined,
  }
}

// ============================================================================
// SystemPage Component
// ============================================================================

export function SystemPage<T extends EntityItem = EntityItem>({
  systemKey,
  schemaKey,
  basePath,
  navigation,
  api,
  localCache,
  isSyncing = false,
  entityTransform,
  entityLabelSingular,
  entityLabelPlural,
  onAdd,
  onDelete,
  onArchive,
  onAction,
  enableFolders = false,
  folderEntityType,
  onCreateFolder,
  onMoveToFolder,
  customEmptyState,
  headerContent,
  footerContent,
  sidebarContent,
  viewConfig: viewConfigOverride,
  renderEntityList,
  renderContent,
  initialLimit = 100,
  includeEntities = true,
}: SystemPageProps<T>) {
  // Transform with default fallback
  const transform = entityTransform || (defaultEntityTransform as EntityTransform<T>)

  // System loader hook
  const {
    config,
    entities,
    total,
    loading,
    isRefreshing,
    error,
    activated,
    reload,
    activate,
    activating,
  } = useSystemLoader<T>(systemKey, {
    api,
    entityTransform: transform,
    limit: initialLimit,
    includeEntities,
    localCache,
    isSyncing,
  })

  // Use view config override if provided
  const effectiveConfig = viewConfigOverride || config

  // Get labels from config or props
  const singularLabel = entityLabelSingular || effectiveConfig?.entityLabel?.singular || schemaKey
  const pluralLabel = entityLabelPlural || effectiveConfig?.entityLabel?.plural || `${schemaKey}s`

  // Navigation handler
  const handleNavigate = useCallback((item: T) => {
    navigation.push(`${basePath}/${item.id}`)
  }, [navigation, basePath])

  // Default add handler
  const handleAdd = useCallback(() => {
    if (onAdd) {
      onAdd()
    } else {
      navigation.push(`${basePath}/new`)
    }
  }, [onAdd, navigation, basePath])

  // Action handler
  const handleAction = useCallback(async (action: string, item: T) => {
    switch (action) {
      case 'navigate':
      case 'view':
        handleNavigate(item)
        break
      case 'edit':
        navigation.push(`${basePath}/${item.id}/edit`)
        break
      case 'delete':
        if (onDelete) {
          await onDelete(item)
          await reload()
        }
        break
      case 'archive':
        if (onArchive) {
          await onArchive(item)
          await reload()
        }
        break
      default:
        if (onAction) {
          await onAction(action, item)
        }
    }
  }, [handleNavigate, navigation, basePath, onDelete, onArchive, onAction, reload])

  // ============================================================================
  // Render states
  // ============================================================================

  // Loading state
  if (loading && !activated) {
    return <LoadingState message={`Loading ${pluralLabel}...`} />
  }

  // Error state
  if (error && !activated) {
    return <ErrorState description={error} onRetry={reload} />
  }

  // Not activated state
  if (!activated) {
    return (
      <SystemActivationCard
        systemKey={systemKey}
        onActivate={async () => { await activate() }}
        isActivating={activating}
        navigation={navigation}
        api={api}
      />
    )
  }

  // ============================================================================
  // Activated content
  // ============================================================================

  // If custom render function is provided, use it
  if (renderContent) {
    return renderContent({
      entities,
      loading,
      isRefreshing,
      error,
      config: effectiveConfig,
      onAdd: handleAdd,
      onAction: handleAction,
      onNavigate: handleNavigate,
      reload,
    })
  }

  // No entities state
  if (!loading && entities.length === 0) {
    if (customEmptyState) {
      return <>{customEmptyState}</>
    }
    return (
      <NoEntitiesState
        entityName={singularLabel}
        entityNamePlural={pluralLabel}
        onAdd={handleAdd}
        systemKey={systemKey}
      />
    )
  }

  // ============================================================================
  // Main content with entity list
  // ============================================================================

  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      {/* Header content slot */}
      {headerContent}

      {/* Main content area */}
      <div className="flex flex-1 overflow-hidden">
        {/* Entity list */}
        <div className="flex-1 overflow-auto">
          {renderEntityList ? (
            renderEntityList({
              entities,
              loading,
              isRefreshing,
              onAction: handleAction,
              onNavigate: handleNavigate,
              viewConfig: effectiveConfig,
            })
          ) : (
            // Default placeholder - consumers should provide renderEntityList
            // or use the full EntityList component from their app
            <div className="p-6">
              <p className="text-sm text-muted-foreground">
                {entities.length} {entities.length === 1 ? singularLabel : pluralLabel}
              </p>
              {loading && <LoadingState message="Loading more..." />}
            </div>
          )}
        </div>

        {/* Sidebar content slot */}
        {sidebarContent && (
          <div className="w-80 border-l overflow-auto">
            {sidebarContent}
          </div>
        )}
      </div>

      {/* Footer content slot */}
      {footerContent}
    </div>
  )
}
