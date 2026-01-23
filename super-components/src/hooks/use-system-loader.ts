import { useState, useEffect, useCallback, useRef } from 'react'
import type { ViewConfig } from '../lib/views/types'
import type { Entity, EntityItem } from '../types/entity'
import type { ApiAdapter, SystemLoadResponse } from '../types/api'

// Maximum number of retries for transient errors
const MAX_RETRIES = 2
// Initial delay for exponential backoff (ms)
const INITIAL_RETRY_DELAY = 500

export interface SystemLoaderState<T> {
  config: ViewConfig | null
  entities: T[]
  total: number
  /** True when no data available yet (blocking) */
  loading: boolean
  /** True when fetching fresh data with cached data already displayed (non-blocking) */
  isRefreshing: boolean
  error: string | null
  activated: boolean
}

/**
 * Cached system data structure (for local-first loading)
 */
export interface CachedSystemData {
  systemKey: string
  activated: boolean
  config: unknown | null
  entities: Entity[]
  total: number
  timestamp: number
}

/**
 * Local cache interface for local-first loading
 */
export interface LocalCacheAdapter {
  /** Get cached system data (returns null if not cached or expired) */
  getSystemData: (systemKey: string) => Promise<CachedSystemData | null>
  /** Save system data to cache */
  saveSystemData: (systemKey: string, data: Omit<CachedSystemData, 'systemKey' | 'timestamp'>) => Promise<void>
}

export interface SystemLoaderOptions<T> {
  /** API adapter for making requests */
  api: ApiAdapter
  /** Transform function to convert Entity to your component's format */
  entityTransform?: (entity: Entity) => T
  /** Maximum number of entities to load initially (default: 100) */
  limit?: number
  /** Whether to load entities (default: true) */
  includeEntities?: boolean
  /** Whether to skip loading on mount (default: false) */
  skipInitialLoad?: boolean
  /** Optional local cache adapter for local-first loading */
  localCache?: LocalCacheAdapter
  /** Whether initial sync is in progress (if true, wait before fetching) */
  isSyncing?: boolean
}

export interface SystemLoaderResult<T> extends SystemLoaderState<T> {
  /** Reload data */
  reload: () => Promise<void>
  /** Activate the system */
  activate: () => Promise<boolean>
  /** Whether activation is in progress */
  activating: boolean
}

/**
 * Hook to load system status + initial entities in one request
 * Includes retry logic for transient errors and handles race conditions
 * 
 * @param systemKey - The system key (e.g., "crm", "files")
 * @param options - Configuration options including API adapter
 */
export function useSystemLoader<T = EntityItem>(
  systemKey: string,
  options: SystemLoaderOptions<T>
): SystemLoaderResult<T> {
  const {
    api,
    entityTransform,
    limit = 100,
    includeEntities = true,
    skipInitialLoad = false,
    localCache,
    isSyncing = false,
  } = options

  const [state, setState] = useState<SystemLoaderState<T>>({
    config: null,
    entities: [],
    total: 0,
    loading: !skipInitialLoad,
    isRefreshing: false,
    error: null,
    activated: false,
  })
  const [activating, setActivating] = useState(false)

  // Track if component is mounted
  const isMountedRef = useRef(true)
  // Track current request ID to handle race conditions
  const requestIdRef = useRef(0)
  // Track if we've shown cached data
  const hasShownCachedRef = useRef(false)

  // Sleep helper for retry delay
  const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

  // Helper to transform entities
  const transformEntities = useCallback((entities: Entity[]): T[] => {
    return entityTransform
      ? entities.map(entityTransform)
      : entities as unknown as T[]
  }, [entityTransform])

  const load = useCallback(async (retryCount = 0) => {
    const currentRequestId = ++requestIdRef.current

    try {
      // 1. Try local cache first (instant)
      if (localCache && !hasShownCachedRef.current) {
        try {
          const cacheStartTime = typeof performance !== 'undefined' ? performance.now() : Date.now()
          const cached = await localCache.getSystemData(systemKey)
          const cacheElapsed = (typeof performance !== 'undefined' ? performance.now() : Date.now()) - cacheStartTime
          
          if (cached && isMountedRef.current && currentRequestId === requestIdRef.current) {
            hasShownCachedRef.current = true
            const transformedEntities = transformEntities(cached.entities)
            const cacheAgeMs = Date.now() - cached.timestamp
            const isVeryFresh = cacheAgeMs < 30000 // 30 seconds
            console.log(`[Sync] ${systemKey}: Cache hit - activated=${cached.activated}, hasConfig=${!!cached.config}, ${cached.entities.length} entities in ${cacheElapsed.toFixed(1)}ms (age: ${(cacheAgeMs/1000).toFixed(0)}s, skipApi: ${isVeryFresh})`)
            setState({
              config: cached.config as ViewConfig | null,
              entities: transformedEntities,
              total: cached.total,
              loading: false, // Stop blocking loading immediately
              isRefreshing: !isVeryFresh, // Show subtle refresh indicator if we'll fetch from API
              error: null,
              activated: cached.activated,
            })
            
            // Skip background API fetch if cache is very fresh (< 30 seconds)
            if (isVeryFresh) {
              return
            }
            // Continue to fetch from API in background for stale data
          } else {
            // No cache - show blocking loading
            setState(prev => ({ ...prev, loading: true, error: null }))
          }
        } catch (cacheErr) {
          console.warn('[Sync] Cache read error:', cacheErr)
          // No cache available - show blocking loading
          setState(prev => ({ ...prev, loading: true, error: null }))
        }
      } else if (!hasShownCachedRef.current) {
        // No local cache adapter - show blocking loading
        setState(prev => ({ ...prev, loading: true, error: null }))
      } else {
        // Already have cached data shown, just set refreshing for background fetch
        setState(prev => ({ ...prev, isRefreshing: true, error: null }))
      }

      // 2. Fetch from API
      const apiStartTime = typeof performance !== 'undefined' ? performance.now() : Date.now()
      const params = new URLSearchParams({
        limit: String(limit),
        includeEntities: String(includeEntities),
      })

      const result = await api.get<SystemLoadResponse<Entity>>(
        `/api/systems/${systemKey}/load?${params}`
      )
      const apiElapsed = (typeof performance !== 'undefined' ? performance.now() : Date.now()) - apiStartTime

      // Check if this is still the current request
      if (currentRequestId !== requestIdRef.current || !isMountedRef.current) {
        return
      }

      if (result.error) {
        throw new Error(result.error.message || `Failed to load ${systemKey}`)
      }

      const data = result.data!

      // Transform entities
      const transformedEntities = data.entities
        ? transformEntities(data.entities)
        : []

      const entityCount = data.entities?.length || 0
      console.log(`[Sync] ${systemKey}: API fetch - activated=${data.activated}, hasConfig=${!!data.config}, ${entityCount} entities in ${apiElapsed.toFixed(0)}ms`)

      setState({
        config: data.config as ViewConfig | null,
        entities: transformedEntities,
        total: data.total || 0,
        loading: false,
        isRefreshing: false,
        error: null,
        activated: data.activated,
      })

      // 3. Save to local cache
      if (localCache) {
        try {
          const cacheWriteStart = typeof performance !== 'undefined' ? performance.now() : Date.now()
          await localCache.saveSystemData(systemKey, {
            activated: data.activated,
            config: data.config,
            entities: data.entities || [],
            total: data.total || 0,
          })
          const cacheWriteElapsed = (typeof performance !== 'undefined' ? performance.now() : Date.now()) - cacheWriteStart
          console.log(`[Sync] ${systemKey}: Cached ${entityCount} entities in ${cacheWriteElapsed.toFixed(1)}ms`)
        } catch (cacheErr) {
          console.warn('[Sync] Cache write error:', cacheErr)
        }
      }
    } catch (err) {
      // If we already showed cached data, don't show error, just stop refreshing
      if (hasShownCachedRef.current && state.entities.length > 0) {
        console.warn('[useSystemLoader] API fetch failed but using cached data:', err)
        setState(prev => ({ ...prev, loading: false, isRefreshing: false }))
        return
      }

      // Retry on transient errors
      if (retryCount < MAX_RETRIES) {
        const delay = INITIAL_RETRY_DELAY * Math.pow(2, retryCount)
        console.log(`[useSystemLoader] Retrying ${systemKey} in ${delay}ms (attempt ${retryCount + 1}/${MAX_RETRIES})`)
        await sleep(delay)
        
        // Check if still mounted and same request before retry
        if (isMountedRef.current && currentRequestId === requestIdRef.current) {
          return load(retryCount + 1)
        }
        return
      }

      console.error(`[useSystemLoader] Error loading ${systemKey}:`, err)
      
      if (!isMountedRef.current || currentRequestId !== requestIdRef.current) return

      setState(prev => ({
        ...prev,
        loading: false,
        isRefreshing: false,
        error: err instanceof Error ? err.message : 'Failed to load',
      }))
    }
  }, [systemKey, limit, includeEntities, transformEntities, api, localCache, state.entities.length])

  const activate = useCallback(async (): Promise<boolean> => {
    try {
      setActivating(true)
      setState(prev => ({ ...prev, error: null }))

      const result = await api.post<{ activated: boolean; error?: string }>(
        `/api/systems/${systemKey}/activate`
      )

      // Check for success or already activated
      if (result.data?.activated) {
        // Reload data after activation
        await load()
        return true
      }

      if (result.error) {
        throw new Error(result.error.message || `Failed to activate ${systemKey}`)
      }

      return true
    } catch (err) {
      console.error(`[useSystemLoader] Error activating ${systemKey}:`, err)
      setState(prev => ({
        ...prev,
        error: err instanceof Error ? err.message : 'Failed to activate',
      }))
      return false
    } finally {
      setActivating(false)
    }
  }, [systemKey, load, api])

  // Initial load
  // Wait for initial sync to complete before loading (to avoid duplicate API calls)
  useEffect(() => {
    isMountedRef.current = true

    // If initial sync is in progress and we don't have cache, wait for it
    if (isSyncing && !localCache) {
      console.log(`[useSystemLoader] ${systemKey}: Waiting for initial sync to complete...`)
      return () => {
        isMountedRef.current = false
      }
    }

    if (!skipInitialLoad) {
      load()
    }

    return () => {
      isMountedRef.current = false
    }
  }, [load, skipInitialLoad, isSyncing, localCache, systemKey])

  return {
    ...state,
    reload: load,
    activate,
    activating,
  }
}
