/**
 * Web Browse Tool - Uses Trigger.dev with Playwright
 * 
 * This tool triggers a remote task on Trigger.dev that uses Playwright
 * to browse web pages and extract content.
 */

import type { RegisteredTool, ToolResult, ToolContext } from '../types.js';

// ============================================================================
// Types
// ============================================================================

interface TriggerRunResponse {
  id: string;
  status: string;
  output?: unknown;
  error?: {
    message: string;
  };
}

// ============================================================================
// Trigger.dev API
// ============================================================================

const TRIGGER_API_URL = 'https://api.trigger.dev/api/v1';

/**
 * Trigger a task on Trigger.dev and wait for completion
 */
async function triggerAndWait<T>(
  taskId: string,
  payload: unknown,
  apiKey: string,
  projectId: string,
  timeout: number = 60000
): Promise<T> {
  // Trigger the task
  const triggerUrl = `${TRIGGER_API_URL}/tasks/${projectId}/${taskId}/trigger`;
  
  const triggerRes = await fetch(triggerUrl, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ payload })
  });
  
  if (!triggerRes.ok) {
    const errorText = await triggerRes.text();
    throw new Error(`Failed to trigger task: ${triggerRes.status} ${errorText}`);
  }
  
  const { id: runId } = await triggerRes.json() as { id: string };
  
  // Poll for completion
  const startTime = Date.now();
  
  while (Date.now() - startTime < timeout) {
    const statusRes = await fetch(`${TRIGGER_API_URL}/runs/${runId}`, {
      headers: { 'Authorization': `Bearer ${apiKey}` }
    });
    
    if (!statusRes.ok) {
      throw new Error(`Failed to get run status: ${statusRes.status}`);
    }
    
    const run = await statusRes.json() as TriggerRunResponse;
    
    if (run.status === 'COMPLETED') {
      return run.output as T;
    }
    
    if (run.status === 'FAILED' || run.status === 'CANCELED') {
      throw new Error(run.error?.message || 'Task failed');
    }
    
    // Wait before polling again
    await new Promise(r => setTimeout(r, 1000));
  }
  
  throw new Error('Task timed out');
}

// ============================================================================
// Tool Factory
// ============================================================================

/**
 * Create a web_browse tool that uses Trigger.dev + Playwright
 */
export function createWebBrowseTool(apiKey: string, projectId: string): RegisteredTool {
  return {
    metadata: {
      name: 'web_browse',
      description: 'Browse a web page and extract its content. Uses a headless browser to handle JavaScript-rendered content. Useful for reading articles, documentation, or any web page that requires browser rendering.',
      requires_confirmation: false,
      arguments: {
        url: {
          type: 'string',
          description: 'The URL of the web page to browse',
          required: true
        },
        selector: {
          type: 'string',
          description: 'Optional CSS selector to extract specific content'
        },
        waitFor: {
          type: 'string',
          description: 'Optional CSS selector to wait for before extracting content'
        },
        extractImages: {
          type: 'boolean',
          description: 'Whether to extract image URLs (default: false)'
        }
      }
    },
    executor: async (args: Record<string, unknown>, ctx: ToolContext): Promise<ToolResult> => {
      const url = args.url as string;
      const selector = args.selector as string | undefined;
      const waitFor = args.waitFor as string | undefined;
      const extractImages = args.extractImages as boolean | undefined;
      
      if (!url || url.trim() === '') {
        return { success: false, error: 'URL is required' };
      }
      
      // Validate URL
      try {
        new URL(url);
      } catch {
        return { success: false, error: 'Invalid URL format' };
      }
      
      try {
        // Call Trigger.dev task
        const result = await triggerAndWait<{
          title: string;
          content: string;
          url: string;
          images?: string[];
          metadata?: Record<string, unknown>;
        }>(
          'web-browse', // Task ID in Trigger.dev
          { url, selector, waitFor, extractImages },
          apiKey,
          projectId,
          120000 // 2 minute timeout
        );
        
        return {
          success: true,
          data: {
            title: result.title,
            content: result.content,
            url: result.url,
            images: result.images || [],
            metadata: result.metadata || {}
          }
        };
      } catch (err) {
        return {
          success: false,
          error: err instanceof Error ? err.message : 'Web browse failed'
        };
      }
    }
  };
}

// ============================================================================
// Local Fallback (for development/testing without Trigger.dev)
// ============================================================================

/**
 * Create a simple fetch-based web browse tool (no JavaScript support)
 * Useful for development when Trigger.dev is not available.
 */
export function createSimpleWebBrowseTool(): RegisteredTool {
  return {
    metadata: {
      name: 'web_browse',
      description: 'Fetch a web page content (simple version, no JavaScript support)',
      requires_confirmation: false,
      arguments: {
        url: {
          type: 'string',
          description: 'The URL of the web page to fetch',
          required: true
        }
      }
    },
    executor: async (args: Record<string, unknown>): Promise<ToolResult> => {
      const url = args.url as string;
      
      if (!url || url.trim() === '') {
        return { success: false, error: 'URL is required' };
      }
      
      try {
        const response = await fetch(url, {
          headers: {
            'User-Agent': 'Mozilla/5.0 (compatible; AiosBot/1.0; +https://super.atomico.dev)'
          }
        });
        
        if (!response.ok) {
          return { 
            success: false, 
            error: `HTTP ${response.status}: ${response.statusText}` 
          };
        }
        
        const html = await response.text();
        
        // Very basic HTML to text conversion
        const textContent = html
          .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '')
          .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '')
          .replace(/<[^>]+>/g, ' ')
          .replace(/\s+/g, ' ')
          .trim()
          .slice(0, 10000); // Limit content length
        
        // Extract title
        const titleMatch = html.match(/<title[^>]*>([^<]+)<\/title>/i);
        const title = titleMatch ? titleMatch[1].trim() : url;
        
        return {
          success: true,
          data: {
            title,
            content: textContent,
            url,
            note: 'Simple fetch without JavaScript rendering'
          }
        };
      } catch (err) {
        return {
          success: false,
          error: err instanceof Error ? err.message : 'Fetch failed'
        };
      }
    }
  };
}

