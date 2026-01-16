/**
 * useSyncStatus - Hook for monitoring sync status
 */
import { useSyncContext } from './SyncProvider';
/**
 * Hook to monitor and control sync status
 */
export function useSyncStatus() {
    const context = useSyncContext();
    const status = context?.status || 'offline';
    const isOnline = typeof navigator !== 'undefined' ? navigator.onLine : true;
    const isSyncing = status === 'syncing';
    const isReady = context?.isReady || false;
    const sync = async () => {
        if (context?.engine) {
            await context.engine.sync();
        }
    };
    return {
        status,
        isOnline,
        isSyncing,
        isReady,
        sync,
    };
}
//# sourceMappingURL=useSyncStatus.js.map