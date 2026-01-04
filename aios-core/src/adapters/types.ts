/**
 * Adapter Types - Interfaces for app-specific tool implementations
 */

// ============================================================================
// Entity Adapter
// ============================================================================

export interface Entity {
  id: string;
  schema_key: string;
  name: string;
  status: string;
  data: Record<string, unknown>;
  tags?: string[];
  owner_id?: string;
  created_by?: string;
  created_at?: string;
  updated_at?: string;
}

export interface EntityListOptions {
  status?: string;
  ownerId?: string;
  limit?: number;
  offset?: number;
}

export interface CreateEntityData {
  name: string;
  status?: string;
  data?: Record<string, unknown>;
  tags?: string[];
}

export interface UpdateEntityData {
  name?: string;
  status?: string;
  data?: Record<string, unknown>;
  tags?: string[];
}

export interface EntityQueryParams {
  schema_key?: string;
  name?: string;
  status?: string;
  owner_id?: string;
  data_params?: Record<string, unknown>;
  limit?: number;
}

export interface EntitySchema {
  key: string;
  name: string;
  description?: string;
  icon?: string;
  color?: string;
  is_system?: boolean;
  fields_schema?: Record<string, unknown>;
}

export interface EntityAdapter {
  list(schemaKey: string, options?: EntityListOptions): Promise<Entity[]>;
  get(id: string): Promise<Entity | null>;
  create(schemaKey: string, data: CreateEntityData, userId?: string): Promise<Entity>;
  update(id: string, data: UpdateEntityData, userId?: string): Promise<Entity | null>;
  delete(id: string, userId?: string): Promise<boolean>;
  getByParams(params: EntityQueryParams): Promise<Entity | null>;
  getSchema?(schemaKey: string): Promise<EntitySchema | null>;
  listSchemas?(): Promise<EntitySchema[]>;
}

// ============================================================================
// Knowledge Base Adapter
// ============================================================================

export type KBScope = 'global' | 'system' | 'user' | 'entity';

export interface KBEntry {
  id: string;
  name: string;
  content: string;
  scope: KBScope;
  category?: string;
  system_key?: string;
  level?: number;
}

export interface KBCreateInput {
  title: string;
  content: string;
  scope: KBScope;
  category?: string;
  system_key?: string;
  level?: number;
  sources?: Array<{ schema_key: string; entity_id: string }>;
}

export interface KBSearchOptions {
  scope?: KBScope;
  category?: string;
  system_key?: string;
  limit?: number;
}

export interface KBSearchResult {
  id: string;
  name: string;
  content: string;
  score: number;
  scope: KBScope;
  category?: string;
}

export interface KBAdapter {
  create(entry: KBCreateInput): Promise<KBEntry>;
  search(query: string, options?: KBSearchOptions): Promise<KBSearchResult[]>;
  list(options?: KBSearchOptions): Promise<KBEntry[]>;
  linkToEntity?(kbId: string, entityId: string, entitySchema: string): Promise<void>;
}

// ============================================================================
// Integration Adapter
// ============================================================================

export interface Integration {
  id: string;
  name: string;
  type: string;
  status: string;
  actions: string[];
}

export interface IntegrationAdapter {
  list(): Promise<Integration[]>;
  get(id: string): Promise<Integration | null>;
  execute(integrationId: string, action: string, params: unknown): Promise<unknown>;
}

// ============================================================================
// Combined Adapters Interface
// ============================================================================

export interface AiosAdapters {
  entity?: EntityAdapter;
  kb?: KBAdapter;
  integration?: IntegrationAdapter;
  
  // App-specific context
  orgSchema?: string;
  userId?: string;
}

