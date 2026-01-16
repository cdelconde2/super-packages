/**
 * useEntity - Hook for working with a single entity
 */
import type { Entity, UpdateEntityInput } from '../types/entity';
export interface UseEntityResult {
    entity: Entity | null;
    loading: boolean;
    error: Error | null;
    update: (changes: UpdateEntityInput) => Promise<Entity | null>;
    refresh: () => Promise<void>;
}
/**
 * Hook to load and update a single entity
 */
export declare function useEntity(id: string | null): UseEntityResult;
//# sourceMappingURL=useEntity.d.ts.map