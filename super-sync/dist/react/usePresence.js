/**
 * usePresence - Hook for tracking who's editing what
 */
import { useState, useCallback } from 'react';
/**
 * Hook to track presence and who's editing what
 *
 * Note: This is a placeholder implementation. Full integration
 * with RealtimeManager will be added when the engine exposes
 * realtime capabilities.
 */
export function usePresence() {
    const [users, setUsers] = useState([]);
    const editingEntity = useCallback((entityId) => {
        return users.filter(u => u.editing === entityId);
    }, [users]);
    const trackEditing = useCallback((_entityId) => {
        // TODO: Integrate with RealtimeManager when available through SyncEngine
        console.log('Presence tracking not yet integrated');
    }, []);
    return {
        users,
        editingEntity,
        trackEditing,
    };
}
//# sourceMappingURL=usePresence.js.map