/**
 * Inline Agent - Create agents from configuration without database
 */

import type { AgentConfig, InlineAgentConfig } from './types.js';

// ============================================================================
// Default Configuration
// ============================================================================

const DEFAULT_MODEL = 'anthropic/claude-sonnet-4';
const DEFAULT_TEMPERATURE = 0.1;
const DEFAULT_MAX_TOKENS = 1024;
const DEFAULT_MAX_STEPS = 6;

// ============================================================================
// Inline Agent Factory
// ============================================================================

/**
 * Create an agent configuration from inline config.
 * This allows defining agents without storing them in a database.
 */
export function createInlineAgent(config: InlineAgentConfig): AgentConfig {
  return {
    id: `inline-${crypto.randomUUID()}`,
    name: config.name,
    description: config.description || '',
    system_prompt: config.systemPrompt,
    max_steps: config.maxSteps ?? DEFAULT_MAX_STEPS,
    tools: config.tools,
    child_agents: config.childAgents || [],
    models: {
      orchestrator: {
        model: config.model?.name || DEFAULT_MODEL,
        temperature: config.model?.temperature ?? DEFAULT_TEMPERATURE,
        max_tokens: config.model?.maxTokens ?? DEFAULT_MAX_TOKENS
      }
    }
  };
}

/**
 * Create a simple agent with just a name, prompt, and tools
 */
export function createSimpleAgent(
  name: string,
  systemPrompt: string,
  tools: string[] = []
): AgentConfig {
  return createInlineAgent({
    name,
    systemPrompt,
    tools
  });
}

/**
 * Create a generative-only agent (no tools, just LLM generation)
 */
export function createGenerativeAgent(
  name: string,
  systemPrompt: string,
  options?: {
    model?: string;
    temperature?: number;
    maxTokens?: number;
  }
): AgentConfig {
  return createInlineAgent({
    name,
    systemPrompt,
    tools: [],
    maxSteps: 1, // Only one step needed for generative
    model: {
      name: options?.model || DEFAULT_MODEL,
      temperature: options?.temperature ?? 0.7, // Higher temp for creative output
      maxTokens: options?.maxTokens ?? 2048
    }
  });
}

