/**
 * useEntity - Hook for working with a single entity
 */
import * as React from 'react';
const { useState, useEffect, useCallback } = React;
import { useSyncContext } from './SyncProvider';
/**
 * Hook to load and update a single entity
 */
export function useEntity(id) {
    const context = useSyncContext();
    const [entity, setEntity] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    // Load entity
    useEffect(() => {
        if (!context?.engine || !id) {
            setEntity(null);
            setLoading(false);
            return;
        }
        let mounted = true;
        async function load() {
            try {
                setLoading(true);
                setError(null);
                const result = await context.engine.getEntity(id);
                if (mounted) {
                    setEntity(result);
                }
            }
            catch (err) {
                if (mounted) {
                    setError(err instanceof Error ? err : new Error(String(err)));
                }
            }
            finally {
                if (mounted) {
                    setLoading(false);
                }
            }
        }
        load();
        return () => {
            mounted = false;
        };
    }, [context?.engine, id]);
    // Update entity
    const update = useCallback(async (changes) => {
        if (!context?.engine || !id)
            return null;
        try {
            const updated = await context.engine.updateEntity(id, changes);
            setEntity(updated);
            return updated;
        }
        catch (err) {
            setError(err instanceof Error ? err : new Error(String(err)));
            return null;
        }
    }, [context?.engine, id]);
    // Refresh entity
    const refresh = useCallback(async () => {
        if (!context?.engine || !id)
            return;
        try {
            setLoading(true);
            const result = await context.engine.getEntity(id);
            setEntity(result);
        }
        catch (err) {
            setError(err instanceof Error ? err : new Error(String(err)));
        }
        finally {
            setLoading(false);
        }
    }, [context?.engine, id]);
    return { entity, loading, error, update, refresh };
}
//# sourceMappingURL=useEntity.js.map