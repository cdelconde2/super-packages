/**
 * usePresence - Hook for tracking who's editing what
 */
import type { PresenceState } from '../realtime/RealtimeManager';
export interface UsePresenceResult {
    /** Users currently present in the organization */
    users: PresenceState[];
    /** Users editing a specific entity */
    editingEntity: (entityId: string) => PresenceState[];
    /** Track that current user is editing an entity */
    trackEditing: (entityId: string | null) => void;
}
/**
 * Hook to track presence and who's editing what
 *
 * Note: This is a placeholder implementation. Full integration
 * with RealtimeManager will be added when the engine exposes
 * realtime capabilities.
 */
export declare function usePresence(): UsePresenceResult;
//# sourceMappingURL=usePresence.d.ts.map