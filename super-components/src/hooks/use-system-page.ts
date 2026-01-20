import { useState, useCallback, useMemo } from 'react'
import type { NavigationAdapter } from '../types/navigation'
import type { EntityListState } from '../types/entity'

export interface UseSystemPageOptions {
  /** Navigation adapter for URL management */
  navigation: NavigationAdapter
  /** Default page size */
  defaultPageSize?: number
  /** Default sort field */
  defaultSort?: string
}

export interface UseSystemPageResult {
  /** Current state from URL */
  state: EntityListState
  /** Update URL state */
  setState: (updates: Partial<EntityListState>) => void
  /** Replace entire state (resets pagination) */
  replaceState: (newState: EntityListState) => void
  /** Current search query */
  search: string
  /** Update search query */
  setSearch: (query: string) => void
  /** Current filter value */
  filter: string
  /** Update filter */
  setFilter: (filter: string) => void
  /** Current sort value */
  sort: string
  /** Update sort */
  setSort: (sort: string) => void
  /** Current page */
  page: number
  /** Update page */
  setPage: (page: number) => void
  /** Page size */
  pageSize: number
  /** Current segment ID */
  segmentId: string | undefined
  /** Update segment ID */
  setSegmentId: (id: string | undefined) => void
}

/**
 * Hook to manage system page URL state
 * Syncs search, filter, sort, page, and segment to URL parameters
 */
export function useSystemPage(options: UseSystemPageOptions): UseSystemPageResult {
  const {
    navigation,
    defaultPageSize = 25,
    defaultSort = 'name-asc',
  } = options

  // Read initial state from URL
  const getStateFromUrl = useCallback((): EntityListState => {
    const params = navigation.getSearchParams()
    return {
      search: params.get('search') || '',
      filter: params.get('filter') || 'all',
      sort: params.get('sort') || defaultSort,
      page: parseInt(params.get('page') || '1', 10),
      pageSize: parseInt(params.get('pageSize') || String(defaultPageSize), 10),
      segmentId: params.get('segment') || undefined,
    }
  }, [navigation, defaultPageSize, defaultSort])

  // Local state that tracks URL
  const [state, setLocalState] = useState<EntityListState>(getStateFromUrl)

  // Update URL and local state
  const setState = useCallback((updates: Partial<EntityListState>) => {
    const currentParams = navigation.getSearchParams()
    const newState = { ...state, ...updates }
    
    // Build new params
    const newParams = new URLSearchParams()
    
    if (newState.search) newParams.set('search', newState.search)
    if (newState.filter && newState.filter !== 'all') newParams.set('filter', newState.filter)
    if (newState.sort && newState.sort !== defaultSort) newParams.set('sort', newState.sort)
    if (newState.page && newState.page > 1) newParams.set('page', String(newState.page))
    if (newState.pageSize && newState.pageSize !== defaultPageSize) newParams.set('pageSize', String(newState.pageSize))
    if (newState.segmentId) newParams.set('segment', newState.segmentId)

    // Update URL
    navigation.setSearchParams(newParams, { replace: true })
    
    // Update local state
    setLocalState(newState)
  }, [state, navigation, defaultSort, defaultPageSize])

  const replaceState = useCallback((newState: EntityListState) => {
    const newParams = new URLSearchParams()
    
    if (newState.search) newParams.set('search', newState.search)
    if (newState.filter && newState.filter !== 'all') newParams.set('filter', newState.filter)
    if (newState.sort && newState.sort !== defaultSort) newParams.set('sort', newState.sort)
    if (newState.page && newState.page > 1) newParams.set('page', String(newState.page))
    if (newState.pageSize && newState.pageSize !== defaultPageSize) newParams.set('pageSize', String(newState.pageSize))
    if (newState.segmentId) newParams.set('segment', newState.segmentId)

    navigation.setSearchParams(newParams, { replace: true })
    setLocalState(newState)
  }, [navigation, defaultSort, defaultPageSize])

  // Individual setters for convenience
  const setSearch = useCallback((search: string) => {
    setState({ search, page: 1 }) // Reset page on search
  }, [setState])

  const setFilter = useCallback((filter: string) => {
    setState({ filter, page: 1 }) // Reset page on filter
  }, [setState])

  const setSort = useCallback((sort: string) => {
    setState({ sort })
  }, [setState])

  const setPage = useCallback((page: number) => {
    setState({ page })
  }, [setState])

  const setSegmentId = useCallback((segmentId: string | undefined) => {
    setState({ segmentId, page: 1 }) // Reset page on segment change
  }, [setState])

  return {
    state,
    setState,
    replaceState,
    search: state.search || '',
    setSearch,
    filter: state.filter || 'all',
    setFilter,
    sort: state.sort || defaultSort,
    setSort,
    page: state.page || 1,
    setPage,
    pageSize: state.pageSize || defaultPageSize,
    segmentId: state.segmentId,
    setSegmentId,
  }
}
