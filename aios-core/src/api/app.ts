/**
 * Hono API App - Main AIOS API application
 */

import { Hono } from 'hono';
import { streamSSE } from 'hono/streaming';
import type { AiosAppConfig, AiosEnv, AgentRunRequest, EnrichRequest, FormNextStepRequest } from './types.js';
import type { AiosAdapters } from '../adapters/types.js';
import { createToolRegistry } from '../tools/registry.js';
import { createInlineAgent } from '../agent/inline-agent.js';
import { createEnrichmentAgent, parseEnrichmentResponse } from '../agent/presets/enrichment.js';
import { createFormOrchestratorAgent, parseFormOrchestrationResponse, buildFormOrchestratorInput } from '../agent/presets/form-orchestrator.js';
import { runAgent } from '../orchestrator/runtime.js';
import { formatSSE } from '../events/sse.js';
import { EventCollector } from '../events/events.js';
import type { AgentEvent } from '../events/types.js';

// ============================================================================
// App Factory
// ============================================================================

/**
 * Create the AIOS Hono application
 */
export function createAiosApp(config: AiosAppConfig = {}): Hono<AiosEnv> {
  const app = new Hono<AiosEnv>();
  
  // =========================================================================
  // Middleware: Inject dependencies
  // =========================================================================
  
  app.use('*', async (c, next) => {
    const adapters: AiosAdapters = config.adapters || {};
    
    const toolRegistry = createToolRegistry({
      adapters,
      braveApiKey: config.braveApiKey || process.env.BRAVE_SEARCH_API_KEY,
      triggerApiKey: config.triggerApiKey || process.env.TRIGGER_SECRET_KEY,
      triggerProjectId: config.triggerProjectId || process.env.TRIGGER_PROJECT_ID
    });
    
    c.set('adapters', adapters);
    c.set('toolRegistry', toolRegistry);
    c.set('config', config);
    
    await next();
  });
  
  // =========================================================================
  // Health Check
  // =========================================================================
  
  app.get('/health', (c) => {
    return c.json({ status: 'ok', version: '0.1.0' });
  });
  
  // =========================================================================
  // Agent Run (SSE Streaming)
  // =========================================================================
  
  app.post('/agent/run', async (c) => {
    const body = await c.req.json() as AgentRunRequest;
    const registry = c.get('toolRegistry');
    const appConfig = c.get('config');
    
    const { agent: agentConfig, message, context } = body;
    
    // Create agent from inline config
    const agent = createInlineAgent({
      name: agentConfig.name,
      systemPrompt: agentConfig.systemPrompt,
      tools: agentConfig.tools || [],
      maxSteps: agentConfig.maxSteps,
      model: agentConfig.model?.name ? {
        name: agentConfig.model.name,
        temperature: agentConfig.model.temperature,
        maxTokens: agentConfig.model.maxTokens
      } : undefined
    });
    
    // Stream response using SSE
    return streamSSE(c, async (stream) => {
      try {
        const result = await runAgent(agent, message, {
          toolRegistry: registry,
          emitEvent: async (event: AgentEvent) => {
            await stream.writeSSE({
              event: event.type,
              data: JSON.stringify({ type: event.type, data: event.data }),
              id: event.id
            });
          },
          orgSchema: context?.orgSchema,
          userId: context?.userId,
          sessionId: context?.sessionId,
          verbose: appConfig.verbose,
          promptContext: context ? {
            currentView: context.currentView,
            currentEntityId: context.currentEntityId,
            currentEntitySchema: context.currentEntitySchema
          } : undefined
        });
        
        // Final result
        await stream.writeSSE({
          event: 'complete',
          data: JSON.stringify({ result }),
          id: crypto.randomUUID()
        });
      } catch (err) {
        await stream.writeSSE({
          event: 'error',
          data: JSON.stringify({ 
            error: err instanceof Error ? err.message : 'Unknown error' 
          }),
          id: crypto.randomUUID()
        });
      }
    });
  });
  
  // =========================================================================
  // Enrichment (Non-streaming)
  // =========================================================================
  
  app.post('/enrich', async (c) => {
    const body = await c.req.json() as EnrichRequest;
    const registry = c.get('toolRegistry');
    const appConfig = c.get('config');
    
    const { email, options } = body;
    
    if (!email || !email.includes('@')) {
      return c.json({ success: false, error: 'Valid email required' }, 400);
    }
    
    try {
      // Create enrichment agent
      const agent = createEnrichmentAgent({
        includeBrowse: options?.includeBrowse,
        maxSteps: options?.maxSteps
      });
      
      // Collect events (for debugging if verbose)
      const events: AgentEvent[] = [];
      
      // Run agent
      const result = await runAgent(agent, `Research this email: ${email}`, {
        toolRegistry: registry,
        emitEvent: async (event) => {
          events.push(event);
        },
        verbose: appConfig.verbose
      });
      
      // Parse enrichment from response
      const enrichment = parseEnrichmentResponse(result.text);
      
      if (enrichment) {
        return c.json({
          success: true,
          data: enrichment
        });
      }
      
      // Fallback: return raw text
      return c.json({
        success: true,
        data: {
          insights: [result.text]
        }
      });
    } catch (err) {
      return c.json({
        success: false,
        error: err instanceof Error ? err.message : 'Enrichment failed'
      }, 500);
    }
  });
  
  // =========================================================================
  // Form Next Step (Non-streaming)
  // =========================================================================
  
  app.post('/form/next-step', async (c) => {
    const body = await c.req.json() as FormNextStepRequest;
    const registry = c.get('toolRegistry');
    const appConfig = c.get('config');
    
    const { formConfig, currentAnswers, currentStepId, enrichmentContext } = body;
    
    try {
      // Create form orchestrator agent
      const agent = createFormOrchestratorAgent();
      
      // Build input
      const input = buildFormOrchestratorInput({
        formConfig,
        currentAnswers,
        currentStepId,
        enrichmentContext
      });
      
      // Run agent
      const result = await runAgent(agent, input, {
        toolRegistry: registry,
        emitEvent: async () => {}, // No events needed
        verbose: appConfig.verbose
      });
      
      // Parse decision from response
      const decision = parseFormOrchestrationResponse(result.text);
      
      if (decision) {
        return c.json({
          success: true,
          data: decision
        });
      }
      
      // Fallback: couldn't parse decision
      return c.json({
        success: false,
        error: 'Could not parse orchestration decision'
      }, 500);
    } catch (err) {
      return c.json({
        success: false,
        error: err instanceof Error ? err.message : 'Form orchestration failed'
      }, 500);
    }
  });
  
  // =========================================================================
  // List Available Tools
  // =========================================================================
  
  app.get('/tools', (c) => {
    const registry = c.get('toolRegistry');
    const tools = registry.list();
    
    return c.json({
      tools: tools.map(name => ({
        name,
        requiresConfirmation: registry.requiresConfirmation(name)
      }))
    });
  });
  
  return app;
}

// ============================================================================
// Export for Next.js / Vercel
// ============================================================================

/**
 * Create a handler function for Next.js API routes
 */
export function createNextHandler(config: AiosAppConfig = {}) {
  const app = createAiosApp(config);
  
  return {
    GET: async (request: Request) => app.fetch(request),
    POST: async (request: Request) => app.fetch(request)
  };
}

