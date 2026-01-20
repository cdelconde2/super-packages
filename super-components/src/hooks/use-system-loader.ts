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
  loading: boolean
  error: string | null
  activated: boolean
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
  } = options

  const [state, setState] = useState<SystemLoaderState<T>>({
    config: null,
    entities: [],
    total: 0,
    loading: !skipInitialLoad,
    error: null,
    activated: false,
  })
  const [activating, setActivating] = useState(false)

  // Track if component is mounted
  const isMountedRef = useRef(true)
  // Track current request ID to handle race conditions
  const requestIdRef = useRef(0)

  // Sleep helper for retry delay
  const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

  const load = useCallback(async (retryCount = 0) => {
    const currentRequestId = ++requestIdRef.current

    try {
      setState(prev => ({ ...prev, loading: true, error: null }))

      const params = new URLSearchParams({
        limit: String(limit),
        includeEntities: String(includeEntities),
      })

      const result = await api.get<SystemLoadResponse<Entity>>(
        `/api/systems/${systemKey}/load?${params}`
      )

      // Check if this is still the current request
      if (currentRequestId !== requestIdRef.current || !isMountedRef.current) {
        return
      }

      if (result.error) {
        throw new Error(result.error.message || `Failed to load ${systemKey}`)
      }

      const data = result.data!

      // Transform entities if needed
      const transformedEntities = data.entities
        ? (entityTransform
            ? data.entities.map(entityTransform)
            : data.entities as unknown as T[])
        : []

      setState({
        config: data.config as ViewConfig | null,
        entities: transformedEntities,
        total: data.total || 0,
        loading: false,
        error: null,
        activated: data.activated,
      })
    } catch (err) {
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
        error: err instanceof Error ? err.message : 'Failed to load',
      }))
    }
  }, [systemKey, limit, includeEntities, entityTransform, api])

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
  useEffect(() => {
    isMountedRef.current = true

    if (!skipInitialLoad) {
      load()
    }

    return () => {
      isMountedRef.current = false
    }
  }, [load, skipInitialLoad])

  return {
    ...state,
    reload: load,
    activate,
    activating,
  }
}
