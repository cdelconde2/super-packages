import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { useCallback } from 'react';
import { useSystemLoader } from '../../hooks/use-system-loader';
import { LoadingState } from '../ui/loading-state';
import { ErrorState } from '../ui/error-state';
import { SystemActivationCard } from '../ui/system-activation-card';
import { NoEntitiesState } from '../ui/empty-state';
// ============================================================================
// Default entity transform
// ============================================================================
function defaultEntityTransform(entity) {
    return {
        id: entity.id,
        name: entity.name,
        type: "item",
        parentId: null,
        createdAt: entity.created_at,
        updatedAt: entity.updated_at,
        status: entity.status || undefined,
        description: entity.data?.description,
    };
}
// ============================================================================
// SystemPage Component
// ============================================================================
export function SystemPage({ systemKey, schemaKey, basePath, navigation, api, localCache, isSyncing = false, entityTransform, entityLabelSingular, entityLabelPlural, onAdd, onDelete, onArchive, onAction, enableFolders = false, folderEntityType, onCreateFolder, onMoveToFolder, customEmptyState, headerContent, footerContent, sidebarContent, viewConfig: viewConfigOverride, renderEntityList, renderContent, initialLimit = 100, includeEntities = true, }) {
    // Transform with default fallback
    const transform = entityTransform || defaultEntityTransform;
    // System loader hook
    const { config, entities, total, loading, isRefreshing, error, activated, reload, activate, activating, } = useSystemLoader(systemKey, {
        api,
        entityTransform: transform,
        limit: initialLimit,
        includeEntities,
        localCache,
        isSyncing,
    });
    // Use view config override if provided
    const effectiveConfig = viewConfigOverride || config;
    // Get labels from config or props
    const singularLabel = entityLabelSingular || effectiveConfig?.entityLabel?.singular || schemaKey;
    const pluralLabel = entityLabelPlural || effectiveConfig?.entityLabel?.plural || `${schemaKey}s`;
    // Navigation handler
    const handleNavigate = useCallback((item) => {
        navigation.push(`${basePath}/${item.id}`);
    }, [navigation, basePath]);
    // Default add handler
    const handleAdd = useCallback(() => {
        if (onAdd) {
            onAdd();
        }
        else {
            navigation.push(`${basePath}/new`);
        }
    }, [onAdd, navigation, basePath]);
    // Action handler
    const handleAction = useCallback(async (action, item) => {
        switch (action) {
            case 'navigate':
            case 'view':
                handleNavigate(item);
                break;
            case 'edit':
                navigation.push(`${basePath}/${item.id}/edit`);
                break;
            case 'delete':
                if (onDelete) {
                    await onDelete(item);
                    await reload();
                }
                break;
            case 'archive':
                if (onArchive) {
                    await onArchive(item);
                    await reload();
                }
                break;
            default:
                if (onAction) {
                    await onAction(action, item);
                }
        }
    }, [handleNavigate, navigation, basePath, onDelete, onArchive, onAction, reload]);
    // ============================================================================
    // Render states
    // ============================================================================
    // Loading state
    if (loading && !activated) {
        return _jsx(LoadingState, { message: `Loading ${pluralLabel}...` });
    }
    // Error state
    if (error && !activated) {
        return _jsx(ErrorState, { description: error, onRetry: reload });
    }
    // Not activated state
    if (!activated) {
        return (_jsx(SystemActivationCard, { systemKey: systemKey, onActivate: async () => { await activate(); }, isActivating: activating, navigation: navigation, api: api }));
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
        });
    }
    // No entities state
    if (!loading && entities.length === 0) {
        if (customEmptyState) {
            return _jsx(_Fragment, { children: customEmptyState });
        }
        return (_jsx(NoEntitiesState, { entityName: singularLabel, entityNamePlural: pluralLabel, onAdd: handleAdd, systemKey: systemKey }));
    }
    // ============================================================================
    // Main content with entity list
    // ============================================================================
    return (_jsxs("div", { className: "flex flex-col flex-1 overflow-hidden", children: [headerContent, _jsxs("div", { className: "flex flex-1 overflow-hidden", children: [_jsx("div", { className: "flex-1 overflow-auto", children: renderEntityList ? (renderEntityList({
                            entities,
                            loading,
                            isRefreshing,
                            onAction: handleAction,
                            onNavigate: handleNavigate,
                            viewConfig: effectiveConfig,
                        })) : (
                        // Default placeholder - consumers should provide renderEntityList
                        // or use the full EntityList component from their app
                        _jsxs("div", { className: "p-6", children: [_jsxs("p", { className: "text-sm text-muted-foreground", children: [entities.length, " ", entities.length === 1 ? singularLabel : pluralLabel] }), loading && _jsx(LoadingState, { message: "Loading more..." })] })) }), sidebarContent && (_jsx("div", { className: "w-80 border-l overflow-auto", children: sidebarContent }))] }), footerContent] }));
}
//# sourceMappingURL=system-page.js.map