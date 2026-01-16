/**
 * SyncProvider - React context provider for the sync engine
 *
 * Handles per-organization database isolation and auto-switching when
 * the organizationId changes.
 */
import type { ReactNode } from 'react';
import { SyncEngine, type SyncEngineConfig } from '../engine/SyncEngine';
import type { SyncStatus, SyncResult } from '../types/sync';
import type { StorageAdapter } from '../types/adapter';
interface SyncContextValue {
    engine: SyncEngine | null;
    status: SyncStatus;
    isReady: boolean;
    /** Current organization ID */
    organizationId: string;
    /** Trigger a sync with the server */
    sync: () => Promise<SyncResult | null>;
    /** Trigger initial sync (for first-time setup) */
    initialSync: () => Promise<SyncResult | null>;
    /** Switch to a different organization */
    switchOrganization: (newOrgId: string) => Promise<void>;
}
export interface SyncProviderProps {
    children: ReactNode;
    config: SyncEngineConfig;
    /**
     * Pre-built storage adapter for React Native
     * Required for mobile since dynamic imports don't work with Metro
     */
    storageAdapter?: StorageAdapter;
    /** Auto-run initial sync on mount if not completed */
    autoInitialSync?: boolean;
    /** Auto-run sync on mount after initial sync */
    autoSync?: boolean;
    /** Callback when organization switch completes */
    onOrgSwitched?: (orgId: string) => void;
}
export declare function SyncProvider({ children, config, storageAdapter, autoInitialSync, autoSync, onOrgSwitched, }: SyncProviderProps): import("react/jsx-runtime").JSX.Element;
/**
 * Hook to access the sync engine
 */
export declare function useSyncEngine(): SyncEngine;
/**
 * Hook to access sync context (safe version that doesn't throw)
 */
export declare function useSyncContext(): SyncContextValue | null;
export {};
//# sourceMappingURL=SyncProvider.d.ts.map