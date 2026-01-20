import { useState, useCallback } from 'react';
/**
 * Hook to manage system page URL state
 * Syncs search, filter, sort, page, and segment to URL parameters
 */
export function useSystemPage(options) {
    const { navigation, defaultPageSize = 25, defaultSort = 'name-asc', } = options;
    // Read initial state from URL
    const getStateFromUrl = useCallback(() => {
        const params = navigation.getSearchParams();
        return {
            search: params.get('search') || '',
            filter: params.get('filter') || 'all',
            sort: params.get('sort') || defaultSort,
            page: parseInt(params.get('page') || '1', 10),
            pageSize: parseInt(params.get('pageSize') || String(defaultPageSize), 10),
            segmentId: params.get('segment') || undefined,
        };
    }, [navigation, defaultPageSize, defaultSort]);
    // Local state that tracks URL
    const [state, setLocalState] = useState(getStateFromUrl);
    // Update URL and local state
    const setState = useCallback((updates) => {
        const currentParams = navigation.getSearchParams();
        const newState = { ...state, ...updates };
        // Build new params
        const newParams = new URLSearchParams();
        if (newState.search)
            newParams.set('search', newState.search);
        if (newState.filter && newState.filter !== 'all')
            newParams.set('filter', newState.filter);
        if (newState.sort && newState.sort !== defaultSort)
            newParams.set('sort', newState.sort);
        if (newState.page && newState.page > 1)
            newParams.set('page', String(newState.page));
        if (newState.pageSize && newState.pageSize !== defaultPageSize)
            newParams.set('pageSize', String(newState.pageSize));
        if (newState.segmentId)
            newParams.set('segment', newState.segmentId);
        // Update URL
        navigation.setSearchParams(newParams, { replace: true });
        // Update local state
        setLocalState(newState);
    }, [state, navigation, defaultSort, defaultPageSize]);
    const replaceState = useCallback((newState) => {
        const newParams = new URLSearchParams();
        if (newState.search)
            newParams.set('search', newState.search);
        if (newState.filter && newState.filter !== 'all')
            newParams.set('filter', newState.filter);
        if (newState.sort && newState.sort !== defaultSort)
            newParams.set('sort', newState.sort);
        if (newState.page && newState.page > 1)
            newParams.set('page', String(newState.page));
        if (newState.pageSize && newState.pageSize !== defaultPageSize)
            newParams.set('pageSize', String(newState.pageSize));
        if (newState.segmentId)
            newParams.set('segment', newState.segmentId);
        navigation.setSearchParams(newParams, { replace: true });
        setLocalState(newState);
    }, [navigation, defaultSort, defaultPageSize]);
    // Individual setters for convenience
    const setSearch = useCallback((search) => {
        setState({ search, page: 1 }); // Reset page on search
    }, [setState]);
    const setFilter = useCallback((filter) => {
        setState({ filter, page: 1 }); // Reset page on filter
    }, [setState]);
    const setSort = useCallback((sort) => {
        setState({ sort });
    }, [setState]);
    const setPage = useCallback((page) => {
        setState({ page });
    }, [setState]);
    const setSegmentId = useCallback((segmentId) => {
        setState({ segmentId, page: 1 }); // Reset page on segment change
    }, [setState]);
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
    };
}
//# sourceMappingURL=use-system-page.js.map