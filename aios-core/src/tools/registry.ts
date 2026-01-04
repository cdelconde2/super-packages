/**
 * Tool Registry - Pluggable tool management system
 */

import type { 
  ToolRegistry, 
  RegisteredTool, 
  ToolMetadata, 
  ToolExecutor, 
  ToolResult,
  ToolContext 
} from './types.js';
import type { AiosAdapters } from '../adapters/types.js';
import { createWebSearchTool } from './builtin/web-search.js';
import { createWebBrowseTool } from './external/web-browse.js';

// ============================================================================
// Tool Registry Configuration
// ============================================================================

export interface ToolRegistryConfig {
  /** Adapters for app-specific tools */
  adapters?: AiosAdapters;
  
  /** Brave Search API key for web_search tool */
  braveApiKey?: string;
  
  /** Trigger.dev API key for web_browse tool */
  triggerApiKey?: string;
  
  /** Trigger.dev project ID */
  triggerProjectId?: string;
}

// ============================================================================
// Tool Description Builder
// ============================================================================

function formatToolDescription(tool: RegisteredTool): string {
  const { metadata } = tool;
  const lines: string[] = [];
  
  lines.push(`### ${metadata.name}`);
  lines.push(metadata.description);
  
  if (metadata.requires_confirmation) {
    lines.push('⚠️ Requires user confirmation before execution.');
  }
  
  lines.push('\nArguments:');
  for (const [name, def] of Object.entries(metadata.arguments)) {
    const required = def.required ? ' (required)' : '';
    lines.push(`- \`${name}\` (${def.type})${required}: ${def.description}`);
  }
  
  return lines.join('\n');
}

// ============================================================================
// Registry Implementation
// ============================================================================

class ToolRegistryImpl implements ToolRegistry {
  private tools: Map<string, RegisteredTool> = new Map();
  
  constructor(config: ToolRegistryConfig) {
    // Register built-in tools
    if (config.braveApiKey) {
      const webSearchTool = createWebSearchTool(config.braveApiKey);
      this.tools.set('web_search', webSearchTool);
    }
    
    // Register external tools (Trigger.dev)
    if (config.triggerApiKey && config.triggerProjectId) {
      const webBrowseTool = createWebBrowseTool(config.triggerApiKey, config.triggerProjectId);
      this.tools.set('web_browse', webBrowseTool);
    }
    
    // Register adapter-based tools
    if (config.adapters?.entity) {
      this.registerEntityTools(config.adapters);
    }
    
    if (config.adapters?.kb) {
      this.registerKBTools(config.adapters);
    }
  }
  
  get(name: string): RegisteredTool | undefined {
    return this.tools.get(name);
  }
  
  has(name: string): boolean {
    return this.tools.has(name);
  }
  
  list(): string[] {
    return Array.from(this.tools.keys());
  }
  
  async execute(name: string, args: Record<string, unknown>, ctx: ToolContext): Promise<ToolResult> {
    const tool = this.tools.get(name);
    if (!tool) {
      return { success: false, error: `Unknown tool: ${name}` };
    }
    
    try {
      return await tool.executor(args, ctx);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Tool execution failed';
      return { success: false, error: message };
    }
  }
  
  getDescriptions(names: string[]): string {
    const descriptions: string[] = [];
    
    for (const name of names) {
      const tool = this.tools.get(name);
      if (tool) {
        descriptions.push(formatToolDescription(tool));
      }
    }
    
    return descriptions.join('\n\n');
  }
  
  register(name: string, tool: RegisteredTool): void {
    this.tools.set(name, tool);
  }
  
  requiresConfirmation(name: string): boolean {
    return this.tools.get(name)?.metadata.requires_confirmation ?? false;
  }
  
  // =========================================================================
  // Adapter-Based Tools
  // =========================================================================
  
  private registerEntityTools(adapters: AiosAdapters): void {
    const entity = adapters.entity!;
    
    // entity_list
    this.register('entity_list', {
      metadata: {
        name: 'entity_list',
        description: 'List entities of a specific type/schema',
        requires_confirmation: false,
        arguments: {
          schema_key: { type: 'string', description: 'Entity schema key', required: true },
          status: { type: 'string', description: 'Filter by status' },
          limit: { type: 'number', description: 'Maximum number of results' }
        }
      },
      executor: async (args) => {
        try {
          const entities = await entity.list(
            args.schema_key as string,
            {
              status: args.status as string | undefined,
              limit: args.limit as number | undefined
            }
          );
          return { success: true, data: entities };
        } catch (err) {
          return { success: false, error: err instanceof Error ? err.message : 'Failed to list entities' };
        }
      }
    });
    
    // entity_get
    this.register('entity_get', {
      metadata: {
        name: 'entity_get',
        description: 'Get a specific entity by ID',
        requires_confirmation: false,
        arguments: {
          id: { type: 'string', description: 'Entity ID', required: true }
        }
      },
      executor: async (args) => {
        try {
          const result = await entity.get(args.id as string);
          if (!result) {
            return { success: false, error: 'Entity not found' };
          }
          return { success: true, data: result };
        } catch (err) {
          return { success: false, error: err instanceof Error ? err.message : 'Failed to get entity' };
        }
      }
    });
    
    // entity_create
    this.register('entity_create', {
      metadata: {
        name: 'entity_create',
        description: 'Create a new entity',
        requires_confirmation: true,
        arguments: {
          schema_key: { type: 'string', description: 'Entity schema key', required: true },
          name: { type: 'string', description: 'Entity name', required: true },
          data: { type: 'object', description: 'Entity data fields' },
          status: { type: 'string', description: 'Initial status' }
        }
      },
      executor: async (args, ctx) => {
        try {
          const result = await entity.create(
            args.schema_key as string,
            {
              name: args.name as string,
              data: args.data as Record<string, unknown> | undefined,
              status: args.status as string | undefined
            },
            ctx.userId
          );
          return { success: true, data: result };
        } catch (err) {
          return { success: false, error: err instanceof Error ? err.message : 'Failed to create entity' };
        }
      }
    });
    
    // entity_update
    this.register('entity_update', {
      metadata: {
        name: 'entity_update',
        description: 'Update an existing entity',
        requires_confirmation: true,
        arguments: {
          id: { type: 'string', description: 'Entity ID', required: true },
          name: { type: 'string', description: 'New entity name' },
          data: { type: 'object', description: 'Fields to update' },
          status: { type: 'string', description: 'New status' }
        }
      },
      executor: async (args, ctx) => {
        try {
          const result = await entity.update(
            args.id as string,
            {
              name: args.name as string | undefined,
              data: args.data as Record<string, unknown> | undefined,
              status: args.status as string | undefined
            },
            ctx.userId
          );
          if (!result) {
            return { success: false, error: 'Entity not found' };
          }
          return { success: true, data: result };
        } catch (err) {
          return { success: false, error: err instanceof Error ? err.message : 'Failed to update entity' };
        }
      }
    });
    
    // entity_delete
    this.register('entity_delete', {
      metadata: {
        name: 'entity_delete',
        description: 'Delete an entity',
        requires_confirmation: true,
        arguments: {
          id: { type: 'string', description: 'Entity ID', required: true }
        }
      },
      executor: async (args, ctx) => {
        try {
          const deleted = await entity.delete(args.id as string, ctx.userId);
          return { success: deleted, data: { deleted } };
        } catch (err) {
          return { success: false, error: err instanceof Error ? err.message : 'Failed to delete entity' };
        }
      }
    });
  }
  
  private registerKBTools(adapters: AiosAdapters): void {
    const kb = adapters.kb!;
    
    // kb_search
    this.register('kb_search', {
      metadata: {
        name: 'kb_search',
        description: 'Search the knowledge base',
        requires_confirmation: false,
        arguments: {
          query: { type: 'string', description: 'Search query', required: true },
          scope: { type: 'string', description: 'Scope: global, system, user, entity' },
          limit: { type: 'number', description: 'Maximum results' }
        }
      },
      executor: async (args) => {
        try {
          const results = await kb.search(
            args.query as string,
            {
              scope: args.scope as 'global' | 'system' | 'user' | 'entity' | undefined,
              limit: args.limit as number | undefined
            }
          );
          return { success: true, data: results };
        } catch (err) {
          return { success: false, error: err instanceof Error ? err.message : 'KB search failed' };
        }
      }
    });
    
    // kb_create
    this.register('kb_create', {
      metadata: {
        name: 'kb_create',
        description: 'Create a knowledge base entry',
        requires_confirmation: true,
        arguments: {
          title: { type: 'string', description: 'Entry title', required: true },
          content: { type: 'string', description: 'Entry content', required: true },
          scope: { type: 'string', description: 'Scope: global, system, user, entity', required: true },
          category: { type: 'string', description: 'Category/tag' }
        }
      },
      executor: async (args) => {
        try {
          const entry = await kb.create({
            title: args.title as string,
            content: args.content as string,
            scope: args.scope as 'global' | 'system' | 'user' | 'entity',
            category: args.category as string | undefined
          });
          return { success: true, data: entry };
        } catch (err) {
          return { success: false, error: err instanceof Error ? err.message : 'Failed to create KB entry' };
        }
      }
    });
    
    // kb_list
    this.register('kb_list', {
      metadata: {
        name: 'kb_list',
        description: 'List knowledge base entries',
        requires_confirmation: false,
        arguments: {
          scope: { type: 'string', description: 'Filter by scope' },
          category: { type: 'string', description: 'Filter by category' },
          limit: { type: 'number', description: 'Maximum results' }
        }
      },
      executor: async (args) => {
        try {
          const entries = await kb.list({
            scope: args.scope as 'global' | 'system' | 'user' | 'entity' | undefined,
            category: args.category as string | undefined,
            limit: args.limit as number | undefined
          });
          return { success: true, data: entries };
        } catch (err) {
          return { success: false, error: err instanceof Error ? err.message : 'Failed to list KB entries' };
        }
      }
    });
  }
}

// ============================================================================
// Factory
// ============================================================================

/**
 * Create a new tool registry with the given configuration
 */
export function createToolRegistry(config: ToolRegistryConfig = {}): ToolRegistry {
  return new ToolRegistryImpl(config);
}

