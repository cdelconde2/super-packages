/**
 * Agent Types - Agent configuration and loader interfaces
 */

import type { AgentModelsConfig } from '../llm/types.js';

// ============================================================================
// Agent Configuration
// ============================================================================

export interface AgentConfig {
  id: string;
  name: string;
  description: string;
  system_prompt: string;
  max_steps: number;
  models: AgentModelsConfig;
  tools: string[];
  child_agents: string[];
}

// ============================================================================
// Inline Agent Configuration
// ============================================================================

export interface InlineAgentConfig {
  /** Agent name */
  name: string;
  
  /** Agent description (optional) */
  description?: string;
  
  /** System prompt / instructions */
  systemPrompt: string;
  
  /** List of tool names this agent can use */
  tools: string[];
  
  /** Maximum execution steps (default: 6) */
  maxSteps?: number;
  
  /** Model configuration */
  model?: {
    name: string;
    temperature?: number;
    maxTokens?: number;
  };
  
  /** Child agent IDs that can be invoked */
  childAgents?: string[];
}

// ============================================================================
// Agent Loader
// ============================================================================

export type AgentLoader = (agentId: string) => Promise<AgentConfig | null>;

