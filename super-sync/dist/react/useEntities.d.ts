/**
 * useEntities - Hook for working with a list of entities
 */
import type { Entity, CreateEntityInput } from '../types/entity';
import type { QueryOptions } from '../types/adapter';
export interface UseEntitiesResult {
    entities: Entity[];
    loading: boolean;
    error: Error | null;
    create: (input: CreateEntityInput) => Promise<Entity | null>;
    remove: (id: string) => Promise<boolean>;
    refresh: () => Promise<void>;
}
/**
 * Hook to load and manage a list of entities by schema key
 */
export declare function useEntities(schemaKey: string, options?: QueryOptions): UseEntitiesResult;
//# sourceMappingURL=useEntities.d.ts.map