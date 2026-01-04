/**
 * Orchestrator Types - Types for the agent orchestration system
 */

import type { MediaAttachment, AgentModelsConfig, LLMUsage } from '../llm/types.js';
import type { ToolResult, ToolRegistry } from '../tools/types.js';
import type { AgentEvent } from '../events/types.js';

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
// Orchestrator Actions
// ============================================================================

export type OrchestratorAction =
  | { action: 'respond'; text: string; media?: MediaAttachment[] }
  | { action: 'use_tool'; tool: string; arguments: Record<string, unknown> }
  | { action: 'invoke_agent'; agent_id: string; prompt: string }
  | { action: 'ask_clarification'; text: string }
  | { action: 'create_plan'; goal: string; steps: Omit<PlanStep, 'status' | 'result' | 'error'>[] }
  | { action: 'abort'; reason: string }
  | { action: 'request_user_input'; input_type: string; prompt: string; options: Array<{ id: string; label: string; description?: string; imageUrl?: string; icon?: string }> };

// ============================================================================
// History Entries
// ============================================================================

export type HistoryEntry =
  | { role: 'user'; text: string; images?: string[] }
  | { role: 'assistant'; text: string; media?: MediaAttachment[] }
  | { role: 'tool'; name: string; result: ToolResult }
  | { role: 'agent_result'; agent_id: string; result: string; media?: MediaAttachment[] }
  | { role: 'plan_result'; goal: string; result: PlanExecutionResult };

// ============================================================================
// Planning
// ============================================================================

export type PlanStepAction = 'use_tool' | 'invoke_agent';
export type PlanStepStatus = 'pending' | 'running' | 'completed' | 'failed';

export interface PlanStep {
  id: string;
  action: PlanStepAction;
  target: string;
  input: Record<string, unknown>;
  depends_on: string[];
  status: PlanStepStatus;
  result?: unknown;
  error?: string;
}

export interface Plan {
  goal: string;
  steps: PlanStep[];
  status: 'pending' | 'running' | 'completed' | 'failed';
}

export interface PlanExecutionResult {
  status: 'completed' | 'failed';
  total_steps: number;
  completed: number;
  failed: number;
  results: Record<string, { status: PlanStepStatus; result?: unknown; error?: string }>;
}

// ============================================================================
// Session
// ============================================================================

export interface SessionData {
  agent_id: string;
  history: HistoryEntry[];
  pending_confirmations: Record<string, { tool: string; arguments: Record<string, unknown> }>;
  pending_clarifications: Record<string, { question: string }>;
}

export interface Session {
  id: string;
  orgSchema?: string;
  userId?: string;
  agentConfig: AgentConfig;
  data: SessionData;
}

// ============================================================================
// Runtime Context
// ============================================================================

export interface PromptContext {
  /** Current view/system the user is in */
  currentView?: string;
  /** Entity being viewed */
  currentEntityId?: string;
  currentEntitySchema?: string;
  /** Navigation breadcrumb */
  navigationPath?: string[];
}

export type VerboseConfig = boolean | string | string[] | undefined;

export interface RuntimeContext {
  /** Tool registry for executing tools */
  toolRegistry: ToolRegistry;
  
  /** Emit events during execution */
  emitEvent: (event: AgentEvent) => void | Promise<void>;
  
  /** Wait for user to confirm a tool execution */
  waitForConfirmation?: (confirmationId: string) => Promise<boolean>;
  
  /** Wait for user to provide clarification */
  waitForClarification?: (clarificationId: string) => Promise<string>;
  
  /** Wait for structured user input */
  waitForUserInput?: (inputId: string) => Promise<Record<string, unknown>>;
  
  /** Agent loader for child agents */
  loadAgent?: (agentId: string) => Promise<AgentConfig | null>;
  
  /** Organization schema (for multi-tenant) */
  orgSchema?: string;
  
  /** User ID */
  userId?: string;
  
  /** Session ID */
  sessionId?: string;
  
  /** Enable verbose logging */
  verbose?: VerboseConfig;
  
  /** Organization ID for usage tracking */
  orgId?: string;
  
  /** View context for enhanced prompts */
  promptContext?: PromptContext;
}

// ============================================================================
// Agent Input
// ============================================================================

export type AgentInput = string | {
  text: string;
  images?: string[];
};

// ============================================================================
// Agent Result
// ============================================================================

export interface AgentResult {
  text: string;
  media?: MediaAttachment[];
  mentions?: unknown[];
}

// ============================================================================
// Orchestrator Result
// ============================================================================

export interface OrchestratorResult {
  action: OrchestratorAction;
  usage?: LLMUsage;
  latencyMs?: number;
}

