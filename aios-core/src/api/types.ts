/**
 * API Types - Hono app configuration and request/response types
 */

import type { AiosAdapters } from '../adapters/types.js';
import type { ToolRegistry } from '../tools/types.js';

// ============================================================================
// App Configuration
// ============================================================================

export interface AiosAppConfig {
  /** Brave Search API key for web_search tool */
  braveApiKey?: string;
  
  /** Trigger.dev API key for web_browse tool */
  triggerApiKey?: string;
  
  /** Trigger.dev project ID */
  triggerProjectId?: string;
  
  /** OpenRouter API key */
  openRouterApiKey?: string;
  
  /** Adapters for entity, KB, integration tools */
  adapters?: AiosAdapters;
  
  /** Enable verbose logging */
  verbose?: boolean;
}

// ============================================================================
// Hono Environment
// ============================================================================

export type AiosEnv = {
  Variables: {
    adapters: AiosAdapters;
    toolRegistry: ToolRegistry;
    config: AiosAppConfig;
  };
};

// ============================================================================
// Request/Response Types
// ============================================================================

// Agent Run
export interface AgentRunRequest {
  agent: {
    name: string;
    systemPrompt: string;
    tools?: string[];
    maxSteps?: number;
    model?: {
      name?: string;
      temperature?: number;
      maxTokens?: number;
    };
  };
  message: string | { text: string; images?: string[] };
  context?: {
    orgSchema?: string;
    userId?: string;
    sessionId?: string;
    currentView?: string;
    currentEntityId?: string;
    currentEntitySchema?: string;
  };
}

// Enrichment
export interface EnrichRequest {
  email: string;
  formId?: string;
  options?: {
    includeBrowse?: boolean;
    maxSteps?: number;
  };
}

export interface EnrichResponse {
  success: boolean;
  data?: {
    company?: {
      name?: string;
      domain?: string;
      industry?: string;
      size?: string;
      description?: string;
    };
    person?: {
      name?: string;
      role?: string;
    };
    insights?: string[];
    suggestedAnswers?: Record<string, string | string[]>;
    skipSteps?: string[];
    confidence?: number;
  };
  error?: string;
}

// Form Orchestration
export interface FormNextStepRequest {
  formConfig: unknown;
  currentAnswers: Record<string, unknown>;
  currentStepId: string;
  enrichmentContext?: unknown;
}

export interface FormNextStepResponse {
  success: boolean;
  data?: {
    nextStepId: string | null;
    skipToEnd?: boolean;
    reformulatedStep?: {
      question?: string;
      description?: string;
    } | null;
    dynamicStep?: unknown;
    interpolatedContent?: Record<string, string>;
    reasoning?: string;
  };
  error?: string;
}

