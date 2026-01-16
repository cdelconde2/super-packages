/**
 * useSyncStatus - Hook for monitoring sync status
 */
import type { SyncStatus } from '../types/sync';
export interface UseSyncStatusResult {
    status: SyncStatus;
    isOnline: boolean;
    isSyncing: boolean;
    isReady: boolean;
    sync: () => Promise<void>;
}
/**
 * Hook to monitor and control sync status
 */
export declare function useSyncStatus(): UseSyncStatusResult;
//# sourceMappingURL=useSyncStatus.d.ts.map