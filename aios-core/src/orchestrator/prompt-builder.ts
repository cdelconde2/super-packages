/**
 * Prompt Builder - Constructs prompts for the orchestrator
 */

import type { AgentConfig, HistoryEntry, PromptContext } from './types.js';
import type { ToolRegistry } from '../tools/types.js';
import type { LLMMessage } from '../llm/types.js';

// ============================================================================
// Logging
// ============================================================================

function log(verbose: boolean, ...args: unknown[]) {
  if (verbose) {
    console.log('[AIOS PromptBuilder]', ...args);
  }
}

// ============================================================================
// System Prompt
// ============================================================================

/**
 * Build the system prompt for the orchestrator
 */
export function buildSystemPrompt(
  agent: AgentConfig,
  toolRegistry: ToolRegistry,
  context?: PromptContext
): string {
  const toolDescriptions = toolRegistry.getDescriptions(agent.tools);
  
  const hasTools = agent.tools.length > 0;
  const hasChildAgents = agent.child_agents.length > 0;
  
  const parts: string[] = [];
  
  // Agent identity
  parts.push(`You are "${agent.name}".`);
  if (agent.description) {
    parts.push(agent.description);
  }
  
  // Custom instructions
  if (agent.system_prompt) {
    parts.push('\n## Custom Instructions\n');
    parts.push(agent.system_prompt);
  }
  
  // Context awareness
  if (context) {
    parts.push('\n## Current Context\n');
    if (context.currentView) {
      parts.push(`- Current view: ${context.currentView}`);
    }
    if (context.currentEntitySchema && context.currentEntityId) {
      parts.push(`- Viewing entity: ${context.currentEntitySchema}/${context.currentEntityId}`);
    }
    if (context.navigationPath?.length) {
      parts.push(`- Navigation: ${context.navigationPath.join(' > ')}`);
    }
  }
  
  // Available tools
  if (hasTools) {
    parts.push('\n## Available Tools\n');
    parts.push(toolDescriptions);
  }
  
  // Child agents
  if (hasChildAgents) {
    parts.push('\n## Available Agents\n');
    parts.push('You can delegate tasks to these specialized agents:');
    agent.child_agents.forEach(id => {
      parts.push(`- ${id}`);
    });
  }
  
  // Response format
  parts.push('\n## Response Format\n');
  parts.push('Always respond with a JSON object. Choose ONE action:\n');
  
  parts.push('```json');
  parts.push('// Direct response to user');
  parts.push('{ "action": "respond", "text": "Your response here" }');
  
  if (hasTools) {
    parts.push('\n// Use a tool');
    parts.push('{ "action": "use_tool", "tool": "tool_name", "arguments": { ... } }');
  }
  
  if (hasChildAgents) {
    parts.push('\n// Delegate to another agent');
    parts.push('{ "action": "invoke_agent", "agent_id": "agent_id", "prompt": "Task for agent" }');
  }
  
  parts.push('\n// Ask user for clarification');
  parts.push('{ "action": "ask_clarification", "text": "What would you like to know?" }');
  
  parts.push('\n// Request structured user input');
  parts.push('{ "action": "request_user_input", "input_type": "selection|text|confirmation", "prompt": "Question", "options": [...] }');
  
  parts.push('\n// Abort with reason');
  parts.push('{ "action": "abort", "reason": "Why the task cannot be completed" }');
  parts.push('```');
  
  // Entity mentions
  parts.push('\n## Entity References\n');
  parts.push('When mentioning entities, use this format: @[Entity Name](schema_key:entity_id)');
  parts.push('Example: @[Acme Corp](accounts:acc_123)');
  
  return parts.join('\n');
}

// ============================================================================
// Message Building
// ============================================================================

/**
 * Convert history entries to LLM messages
 */
export function historyToMessages(history: HistoryEntry[]): LLMMessage[] {
  const messages: LLMMessage[] = [];
  
  for (const entry of history) {
    switch (entry.role) {
      case 'user': {
        if (entry.images?.length) {
          // Multimodal message
          const parts: Array<{ type: 'text'; text: string } | { type: 'image_url'; image_url: { url: string } }> = [
            { type: 'text', text: entry.text }
          ];
          for (const img of entry.images) {
            parts.push({
              type: 'image_url',
              image_url: { url: img }
            });
          }
          messages.push({ role: 'user', content: parts });
        } else {
          messages.push({ role: 'user', content: entry.text });
        }
        break;
      }
      case 'assistant':
        messages.push({ 
          role: 'assistant', 
          content: entry.text 
        });
        break;
      case 'tool':
        messages.push({
          role: 'user',
          content: `Tool "${entry.name}" result:\n${JSON.stringify(entry.result, null, 2)}`
        });
        break;
      case 'agent_result':
        messages.push({
          role: 'user',
          content: `Agent "${entry.agent_id}" completed:\n${entry.result}`
        });
        break;
      case 'plan_result':
        messages.push({
          role: 'user',
          content: `Plan "${entry.goal}" completed:\n${JSON.stringify(entry.result, null, 2)}`
        });
        break;
    }
  }
  
  return messages;
}

/**
 * Build the complete messages array for the orchestrator
 */
export function buildOrchestratorMessages(
  agent: AgentConfig,
  toolRegistry: ToolRegistry,
  history: HistoryEntry[],
  options: {
    context?: PromptContext;
    verbose?: boolean;
  } = {}
): LLMMessage[] {
  const { context, verbose = false } = options;
  
  log(verbose, `Building messages for agent: ${agent.name}`);
  log(verbose, `History entries: ${history.length}`);
  log(verbose, `Tools: ${agent.tools.join(', ') || 'none'}`);
  
  const systemPrompt = buildSystemPrompt(agent, toolRegistry, context);
  
  const messages: LLMMessage[] = [
    { role: 'system', content: systemPrompt },
    ...historyToMessages(history)
  ];
  
  log(verbose, `Total messages: ${messages.length}`);
  
  return messages;
}

