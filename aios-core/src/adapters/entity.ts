/**
 * Entity Adapter - Interface for entity operations
 * 
 * This file re-exports the types and provides helper functions.
 * Actual implementations are provided by the host application.
 */

export type { 
  Entity, 
  EntityListOptions, 
  CreateEntityData, 
  UpdateEntityData,
  EntityQueryParams,
  EntitySchema,
  EntityAdapter 
} from './types.js';

/**
 * Create a mock entity adapter for testing
 */
export function createMockEntityAdapter(): import('./types.js').EntityAdapter {
  const entities: Map<string, import('./types.js').Entity> = new Map();
  
  return {
    async list(schemaKey, options) {
      const all = Array.from(entities.values()).filter(e => e.schema_key === schemaKey);
      
      if (options?.status) {
        return all.filter(e => e.status === options.status);
      }
      
      return all.slice(0, options?.limit || 50);
    },
    
    async get(id) {
      return entities.get(id) || null;
    },
    
    async create(schemaKey, data, userId) {
      const id = crypto.randomUUID();
      const entity: import('./types.js').Entity = {
        id,
        schema_key: schemaKey,
        name: data.name,
        status: data.status || 'active',
        data: data.data || {},
        tags: data.tags || [],
        created_by: userId,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      };
      entities.set(id, entity);
      return entity;
    },
    
    async update(id, data, _userId) {
      const entity = entities.get(id);
      if (!entity) return null;
      
      const updated = {
        ...entity,
        ...data,
        data: { ...entity.data, ...data.data },
        updated_at: new Date().toISOString()
      };
      entities.set(id, updated);
      return updated;
    },
    
    async delete(id) {
      return entities.delete(id);
    },
    
    async getByParams(params) {
      const all = Array.from(entities.values());
      
      const filtered = all.filter(e => {
        if (params.schema_key && e.schema_key !== params.schema_key) return false;
        if (params.name && e.name !== params.name) return false;
        if (params.status && e.status !== params.status) return false;
        return true;
      });
      
      return filtered[0] || null;
    }
  };
}

