/**
 * @aios/core - Portable AI Orchestration System
 * 
 * A Hono-based agent engine that can be used across all Super applications.
 */

// LLM Client
export * from './llm/index.js';

// Orchestrator (excluding AgentConfig to avoid conflict with agent module)
export {
  type HistoryEntry,
  type OrchestratorAction,
  type PlanStep,
  type Plan,
  type PlanExecutionResult,
  type SessionData,
  type Session,
  type PromptContext,
  type VerboseConfig,
  type RuntimeContext,
  type AgentInput,
  type AgentResult,
  type OrchestratorResult
} from './orchestrator/types.js';
export { callOrchestrator } from './orchestrator/orchestrator.js';
export { runAgent } from './orchestrator/runtime.js';
export { buildSystemPrompt, buildOrchestratorMessages, historyToMessages } from './orchestrator/prompt-builder.js';
export { parseMentions, stripMentions, formatMention, type ParsedMention } from './orchestrator/mention-parser.js';

// Agent System
export * from './agent/index.js';

// Tools
export * from './tools/index.js';

// Adapters
export * from './adapters/index.js';

// Events
export * from './events/index.js';

// API (re-export for convenience)
export { createAiosApp, createNextHandler } from './api/index.js';

