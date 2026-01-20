/**
 * Base entity type from database
 * Compatible with super-web Entity type
 */
export interface Entity {
    id: string;
    schema_key: string;
    name: string;
    status: string | null;
    owner_id: string | null;
    data: Record<string, unknown>;
    tags: string[] | null;
    created_by: string;
    created_at: string;
    updated_at: string;
}
/**
 * Entity item for list display
 * Compatible with super-web EntityItem type
 * Uses index signature for flexible additional fields
 */
export interface EntityItem {
    id: string;
    type: "folder" | "item";
    parentId: string | null;
    createdAt: string;
    updatedAt: string;
    [key: string]: unknown;
}
/**
 * State for entity list component
 */
export interface EntityListState {
    search?: string;
    filter?: string;
    sort?: string;
    page?: number;
    pageSize?: number;
    segmentId?: string;
}
/**
 * Parameters for fetching data with filters
 */
export interface FetchDataParams {
    page: number;
    pageSize: number;
    sortBy: string;
    sortDir: "asc" | "desc";
    filters?: Record<string, unknown>;
    segmentId?: string;
}
/**
 * Result from fetching filtered data
 */
export interface FetchDataResult<T = EntityItem> {
    items: T[];
    total: number;
    segmentName?: string;
    segmentCount?: number;
}
/**
 * Entity transform function type
 */
export type EntityTransform<T extends EntityItem = EntityItem> = (entity: Entity) => T;
//# sourceMappingURL=entity.d.ts.map