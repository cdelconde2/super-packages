/**
 * Knowledge Base Adapter - Interface for KB operations
 * 
 * This file re-exports the types and provides helper functions.
 * Actual implementations are provided by the host application.
 */

export type { 
  KBScope,
  KBEntry, 
  KBCreateInput,
  KBSearchOptions,
  KBSearchResult,
  KBAdapter 
} from './types.js';

/**
 * Create a mock KB adapter for testing
 */
export function createMockKBAdapter(): import('./types.js').KBAdapter {
  const entries: Map<string, import('./types.js').KBEntry> = new Map();
  
  return {
    async create(input) {
      const id = crypto.randomUUID();
      const entry: import('./types.js').KBEntry = {
        id,
        name: input.title,
        content: input.content,
        scope: input.scope,
        category: input.category,
        system_key: input.system_key,
        level: input.level
      };
      entries.set(id, entry);
      return entry;
    },
    
    async search(query, options) {
      const all = Array.from(entries.values());
      const queryLower = query.toLowerCase();
      
      // Simple text search
      const results = all
        .filter(e => {
          if (options?.scope && e.scope !== options.scope) return false;
          if (options?.category && e.category !== options.category) return false;
          
          return e.name.toLowerCase().includes(queryLower) ||
                 e.content.toLowerCase().includes(queryLower);
        })
        .map(e => ({
          id: e.id,
          name: e.name,
          content: e.content,
          scope: e.scope,
          category: e.category,
          score: 1.0 // Mock score
        }))
        .slice(0, options?.limit || 10);
      
      return results;
    },
    
    async list(options) {
      const all = Array.from(entries.values());
      
      return all
        .filter(e => {
          if (options?.scope && e.scope !== options.scope) return false;
          if (options?.category && e.category !== options.category) return false;
          return true;
        })
        .slice(0, options?.limit || 50);
    }
  };
}

