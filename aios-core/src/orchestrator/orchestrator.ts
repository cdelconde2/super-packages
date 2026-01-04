/**
 * Orchestrator - Makes decisions by calling the LLM
 */

import type { AgentConfig, HistoryEntry, OrchestratorResult, RuntimeContext, VerboseConfig } from './types.js';
import type { ToolRegistry } from '../tools/types.js';
import { callLLM, isImageCapableModel } from '../llm/client.js';
import { parseLLMResponse } from '../llm/response-parser.js';
import { buildOrchestratorMessages } from './prompt-builder.js';

// ============================================================================
// Logging
// ============================================================================

function shouldLog(verbose: VerboseConfig, module: string): boolean {
  if (!verbose) return false;
  if (verbose === true) return true;
  if (typeof verbose === 'string') return verbose === module || verbose === '*';
  if (Array.isArray(verbose)) return verbose.includes(module) || verbose.includes('*');
  return false;
}

function log(verbose: VerboseConfig, ...args: unknown[]) {
  if (shouldLog(verbose, 'orchestrator')) {
    console.log('[AIOS Orchestrator]', ...args);
  }
}

// ============================================================================
// Orchestrator
// ============================================================================

/**
 * Call the orchestrator to get the next action
 */
export async function callOrchestrator(
  agent: AgentConfig,
  history: HistoryEntry[],
  context: RuntimeContext
): Promise<OrchestratorResult> {
  const { toolRegistry, verbose, promptContext } = context;
  
  log(verbose, `Calling orchestrator for agent: ${agent.name}`);
  log(verbose, `History length: ${history.length}`);
  
  const modelConfig = agent.models.orchestrator;
  const isImageModel = isImageCapableModel(modelConfig.model);
  const isGenerativeOnly = agent.tools.length === 0 && agent.child_agents.length === 0;
  
  log(verbose, `Model: ${modelConfig.model}`);
  log(verbose, `Is image model: ${isImageModel}`);
  log(verbose, `Is generative only: ${isGenerativeOnly}`);
  
  // Build messages
  const messages = buildOrchestratorMessages(agent, toolRegistry, history, {
    context: promptContext,
    verbose: shouldLog(verbose, 'prompt-builder')
  });
  
  // Call LLM
  const response = await callLLM(modelConfig, messages, {
    verbose: shouldLog(verbose, 'llm'),
    isImageModel,
    isGenerativeOnly
  });
  
  log(verbose, `LLM response received in ${response.latencyMs}ms`);
  
  // Parse response
  const parsed = parseLLMResponse(response.data, {
    isImageModel,
    isGenerativeOnly,
    verbose: shouldLog(verbose, 'response-parser')
  });
  
  log(verbose, `Parsed action: ${parsed.action.action}`);
  
  return {
    action: parsed.action,
    usage: response.usage,
    latencyMs: response.latencyMs
  };
}

