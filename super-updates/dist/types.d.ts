/**
 * Types for the centralized updates management system
 */
/**
 * Database client interface for executing queries
 * Implemented by consumers (super-web, super-admin)
 */
export interface DatabaseClient {
    query<T = Record<string, unknown>>(sql: string, params?: unknown[]): Promise<T[]>;
    execute(sql: string, params?: unknown[]): Promise<void>;
}
/**
 * Definition of an update that can be applied to tenant schemas
 */
export interface UpdateDefinition {
    /** Unique identifier for the update */
    id: string;
    /** Human-readable name */
    name: string;
    /** Description of what this update does */
    description: string;
    /** Semantic version */
    version: string;
    /** Category of update */
    category: 'schema' | 'data' | 'feature';
    /** Check if this update has been applied to a tenant schema */
    checkApplied: (schemaName: string, db: DatabaseClient) => Promise<boolean>;
    /** Apply this update to a tenant schema */
    apply: (schemaName: string, db: DatabaseClient) => Promise<void>;
}
/**
 * Update record as stored in the database
 */
export interface UpdateRecord {
    id: string;
    name: string;
    description: string;
    version: string;
    release_date: string;
    category: string;
    is_active: boolean;
    created_at: string;
    updated_at: string;
}
/**
 * Organization update status as stored in the database
 */
export interface OrganizationUpdateRecord {
    id: string;
    organization_id: string;
    update_id: string;
    status: 'pending' | 'applied' | 'failed';
    applied_at: string | null;
    applied_by: string | null;
    applied_from: 'admin' | 'web' | 'auto' | null;
    error_message: string | null;
    created_at: string;
    updated_at: string;
}
/**
 * Result of checking update status
 */
export interface CheckStatusResult {
    isApplied: boolean;
    wasAutoRecorded: boolean;
}
/**
 * Result of applying an update to an organization
 */
export interface ApplyResult {
    organizationId: string;
    success: boolean;
    error?: string;
}
/**
 * Update with aggregate counts for admin display
 */
export interface UpdateWithCounts extends UpdateRecord {
    applied_count: number;
    pending_count: number;
    failed_count: number;
    total_orgs: number;
}
/**
 * Organization with update status for admin display
 */
export interface OrganizationWithUpdateStatus {
    id: string;
    name: string;
    schema_name: string;
    status: 'pending' | 'applied' | 'failed' | 'unknown';
    applied_at: string | null;
    applied_by: string | null;
    applied_from: string | null;
    error_message: string | null;
}
//# sourceMappingURL=types.d.ts.map