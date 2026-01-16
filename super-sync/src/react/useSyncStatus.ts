/**
 * useSyncStatus - Hook for monitoring sync status
 */

import { useSyncContext } from './SyncProvider'
import type { SyncStatus } from '../types/sync'

export interface UseSyncStatusResult {
  status: SyncStatus
  isOnline: boolean
  isSyncing: boolean
  isReady: boolean
  sync: () => Promise<void>
}

/**
 * Hook to monitor and control sync status
 */
export function useSyncStatus(): UseSyncStatusResult {
  const context = useSyncContext()
  
  const status = context?.status || 'offline'
  const isOnline = typeof navigator !== 'undefined' ? navigator.onLine : true
  const isSyncing = status === 'syncing'
  const isReady = context?.isReady || false
  
  const sync = async () => {
    if (context?.engine) {
      await context.engine.sync()
    }
  }
  
  return {
    status,
    isOnline,
    isSyncing,
    isReady,
    sync,
  }
}
