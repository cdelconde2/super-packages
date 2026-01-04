/**
 * Web Search Tool - Uses Brave Search API
 */

import type { RegisteredTool, ToolResult, ToolContext } from '../types.js';

// ============================================================================
// Types
// ============================================================================

interface BraveSearchResult {
  title: string;
  url: string;
  description: string;
  extra_snippets?: string[];
}

interface BraveSearchResponse {
  web?: {
    results?: BraveSearchResult[];
  };
  query?: {
    original: string;
  };
}

// ============================================================================
// Tool Factory
// ============================================================================

/**
 * Create a web_search tool using Brave Search API
 */
export function createWebSearchTool(apiKey: string): RegisteredTool {
  return {
    metadata: {
      name: 'web_search',
      description: 'Search the web for current information using Brave Search. Useful for finding recent news, company information, product details, and general web content.',
      requires_confirmation: false,
      arguments: {
        query: {
          type: 'string',
          description: 'The search query to look up',
          required: true
        },
        count: {
          type: 'number',
          description: 'Number of results to return (1-20, default: 5)'
        }
      }
    },
    executor: async (args: Record<string, unknown>, ctx: ToolContext): Promise<ToolResult> => {
      const query = args.query as string;
      const count = Math.min(Math.max(1, (args.count as number) || 5), 20);
      
      if (!query || query.trim() === '') {
        return { success: false, error: 'Query is required' };
      }
      
      try {
        const url = new URL('https://api.search.brave.com/res/v1/web/search');
        url.searchParams.set('q', query);
        url.searchParams.set('count', String(count));
        url.searchParams.set('text_decorations', 'false');
        url.searchParams.set('safesearch', 'off');
        
        const response = await fetch(url.toString(), {
          headers: {
            'Accept': 'application/json',
            'Accept-Encoding': 'gzip',
            'X-Subscription-Token': apiKey
          }
        });
        
        if (!response.ok) {
          const errorText = await response.text();
          return { 
            success: false, 
            error: `Brave Search API error: ${response.status} ${errorText}` 
          };
        }
        
        const data = await response.json() as BraveSearchResponse;
        
        const results = data.web?.results?.map(r => ({
          title: r.title,
          url: r.url,
          description: r.description,
          snippets: r.extra_snippets || []
        })) || [];
        
        return {
          success: true,
          data: {
            query: data.query?.original || query,
            results,
            resultCount: results.length
          }
        };
      } catch (err) {
        return {
          success: false,
          error: err instanceof Error ? err.message : 'Web search failed'
        };
      }
    }
  };
}

