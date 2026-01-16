/**
 * useEntities - Hook for working with a list of entities
 */

import { useState, useEffect, useCallback } from 'react'
import type { Entity, CreateEntityInput } from '../types/entity'
import type { QueryOptions } from '../types/adapter'
import { useSyncContext } from './SyncProvider'

export interface UseEntitiesResult {
  entities: Entity[]
  loading: boolean
  error: Error | null
  create: (input: CreateEntityInput) => Promise<Entity | null>
  remove: (id: string) => Promise<boolean>
  refresh: () => Promise<void>
}

/**
 * Hook to load and manage a list of entities by schema key
 */
export function useEntities(
  schemaKey: string,
  options?: QueryOptions
): UseEntitiesResult {
  const context = useSyncContext()
  const [entities, setEntities] = useState<Entity[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)
  
  // Stringify options for dependency comparison
  const optionsKey = JSON.stringify(options || {})
  
  // Load entities
  useEffect(() => {
    if (!context?.engine) {
      setEntities([])
      setLoading(false)
      return
    }
    
    let mounted = true
    
    async function load() {
      try {
        setLoading(true)
        setError(null)
        const result = await context!.engine!.getEntities(schemaKey, options)
        if (mounted) {
          setEntities(result)
        }
      } catch (err) {
        if (mounted) {
          setError(err instanceof Error ? err : new Error(String(err)))
        }
      } finally {
        if (mounted) {
          setLoading(false)
        }
      }
    }
    
    load()
    
    return () => {
      mounted = false
    }
  }, [context?.engine, schemaKey, optionsKey])
  
  // Create entity
  const create = useCallback(async (input: CreateEntityInput): Promise<Entity | null> => {
    if (!context?.engine) return null
    
    try {
      const entity = await context.engine.createEntity(schemaKey, input)
      setEntities(prev => [...prev, entity])
      return entity
    } catch (err) {
      setError(err instanceof Error ? err : new Error(String(err)))
      return null
    }
  }, [context?.engine, schemaKey])
  
  // Remove entity
  const remove = useCallback(async (id: string): Promise<boolean> => {
    if (!context?.engine) return false
    
    try {
      await context.engine.deleteEntity(id)
      setEntities(prev => prev.filter(e => e.id !== id))
      return true
    } catch (err) {
      setError(err instanceof Error ? err : new Error(String(err)))
      return false
    }
  }, [context?.engine])
  
  // Refresh entities
  const refresh = useCallback(async () => {
    if (!context?.engine) return
    
    try {
      setLoading(true)
      const result = await context.engine.getEntities(schemaKey, options)
      setEntities(result)
    } catch (err) {
      setError(err instanceof Error ? err : new Error(String(err)))
    } finally {
      setLoading(false)
    }
  }, [context?.engine, schemaKey, optionsKey])
  
  return { entities, loading, error, create, remove, refresh }
}
