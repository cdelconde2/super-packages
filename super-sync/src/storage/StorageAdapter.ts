/**
 * Storage Adapter - Abstract interface for platform-specific SQLite implementations
 */

import type { StorageAdapter, Platform } from '../types/adapter'

export type { StorageAdapter, Platform }

/**
 * Detect the current platform
 */
export function detectPlatform(): Platform {
  // Check for React Native
  if (typeof navigator !== 'undefined' && navigator.product === 'ReactNative') {
    return 'mobile'
  }
  
  // Check for Electron
  if (typeof process !== 'undefined' && process.versions?.electron) {
    return 'desktop'
  }
  
  // Check for Node.js (server-side or Electron main process)
  if (typeof window === 'undefined' && typeof process !== 'undefined') {
    return 'desktop'
  }
  
  // Default to web
  return 'web'
}

/**
 * Create a storage adapter for the current or specified platform
 * 
 * For mobile (React Native), you must pass the adapter directly since
 * dynamic imports don't work with Metro bundler.
 */
export async function createStorageAdapter(
  platform?: Platform,
  /** Pre-constructed adapter for mobile to avoid dynamic import issues */
  prebuiltAdapter?: StorageAdapter
): Promise<StorageAdapter> {
  const p = platform || detectPlatform()
  
  // If a prebuilt adapter is provided, use it (for React Native)
  if (prebuiltAdapter) {
    return prebuiltAdapter
  }
  
  switch (p) {
    case 'web': {
      // Dynamic import works in web bundlers
      const { WebSQLiteAdapter } = await import('./adapters/WebSQLiteAdapter')
      return new WebSQLiteAdapter()
    }
    case 'mobile': {
      // For mobile, the adapter should be passed in via prebuiltAdapter
      // This is because Metro bundler doesn't support dynamic imports
      throw new Error(
        'For React Native (mobile), you must import ExpoSQLiteAdapter directly and pass it to createStorageAdapter as the second argument, or use SyncEngine.createWithAdapter()'
      )
    }
    case 'desktop': {
      const { NodeSQLiteAdapter } = await import('./adapters/NodeSQLiteAdapter')
      return new NodeSQLiteAdapter()
    }
    default: {
      throw new Error(`Unsupported platform: ${p}`)
    }
  }
}
