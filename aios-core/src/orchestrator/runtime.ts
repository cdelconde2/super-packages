/**
 * Runtime - Main agent execution loop
 */

import type {
  AgentConfig,
  AgentInput,
  AgentResult,
  HistoryEntry,
  RuntimeContext,
  OrchestratorAction,
  VerboseConfig
} from './types.js';
import type { ToolContext, ToolResult } from '../tools/types.js';
import { callOrchestrator } from './orchestrator.js';
import { parseMentions } from './mention-parser.js';
import {
  stepEvent,
  thinkingEvent,
  thinkingDoneEvent,
  toolCallEvent,
  toolResultEvent,
  confirmationRequiredEvent,
  confirmationResultEvent,
  clarificationRequiredEvent,
  userInputRequiredEvent,
  agentInvokedEvent,
  agentCompletedEvent,
  textEvent,
  mediaEvent,
  errorEvent,
  doneEvent
} from '../events/events.js';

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
  if (shouldLog(verbose, 'runtime')) {
    console.log('[AIOS Runtime]', ...args);
  }
}

// ============================================================================
// Agent Execution
// ============================================================================

/**
 * Run an agent with a given input
 */
export async function runAgent(
  agent: AgentConfig,
  input: AgentInput,
  context: RuntimeContext
): Promise<AgentResult> {
  const { emitEvent, verbose } = context;
  
  log(verbose, `Running agent: ${agent.name}`);
  log(verbose, `Input: ${typeof input === 'string' ? input : input.text}`);
  
  // Initialize history with user input
  const history: HistoryEntry[] = [];
  
  if (typeof input === 'string') {
    history.push({ role: 'user', text: input });
  } else {
    history.push({ role: 'user', text: input.text, images: input.images });
  }
  
  // Execution loop
  let step = 0;
  const maxSteps = agent.max_steps;
  
  while (step < maxSteps) {
    step++;
    log(verbose, `Step ${step}/${maxSteps}`);
    
    await emitEvent(stepEvent(step, maxSteps));
    await emitEvent(thinkingEvent());
    
    try {
      const result = await callOrchestrator(agent, history, context);
      await emitEvent(thinkingDoneEvent());
      
      const action = result.action;
      log(verbose, `Action: ${action.action}`);
      
      // Handle action
      const outcome = await handleAction(action, agent, history, context);
      
      if (outcome.done) {
        return outcome.result!;
      }
      
      // Continue loop
    } catch (err) {
      await emitEvent(thinkingDoneEvent());
      const message = err instanceof Error ? err.message : 'Unknown error';
      log(verbose, `Error: ${message}`);
      await emitEvent(errorEvent(message));
      
      return { text: `Error: ${message}` };
    }
  }
  
  // Max steps reached
  log(verbose, 'Max steps reached');
  const maxStepsMsg = 'I reached the maximum number of steps. Please try breaking your request into smaller parts.';
  await emitEvent(doneEvent(maxStepsMsg));
  return { text: maxStepsMsg };
}

// ============================================================================
// Action Handler
// ============================================================================

interface ActionOutcome {
  done: boolean;
  result?: AgentResult;
}

async function handleAction(
  action: OrchestratorAction,
  agent: AgentConfig,
  history: HistoryEntry[],
  context: RuntimeContext
): Promise<ActionOutcome> {
  const { emitEvent, toolRegistry, verbose } = context;
  
  switch (action.action) {
    // ========================================================================
    // Respond - Final response to user
    // ========================================================================
    case 'respond': {
      const mentions = parseMentions(action.text);
      
      await emitEvent(textEvent(action.text, mentions));
      
      if (action.media?.length) {
        await emitEvent(mediaEvent(action.media));
      }
      
      await emitEvent(doneEvent(action.text, action.media, mentions));
      
      return {
        done: true,
        result: {
          text: action.text,
          media: action.media,
          mentions
        }
      };
    }
    
    // ========================================================================
    // Use Tool
    // ========================================================================
    case 'use_tool': {
      const { tool, arguments: args } = action;
      
      await emitEvent(toolCallEvent(tool, args));
      
      // Check if tool requires confirmation
      if (toolRegistry.requiresConfirmation(tool) && context.waitForConfirmation) {
        const confirmationId = crypto.randomUUID();
        await emitEvent(confirmationRequiredEvent(confirmationId, tool, args));
        
        const approved = await context.waitForConfirmation(confirmationId);
        await emitEvent(confirmationResultEvent(approved));
        
        if (!approved) {
          history.push({ 
            role: 'tool', 
            name: tool, 
            result: { success: false, error: 'User declined confirmation' } 
          });
          return { done: false };
        }
      }
      
      // Execute tool
      const toolCtx: ToolContext = {
        orgSchema: context.orgSchema,
        userId: context.userId,
        sessionId: context.sessionId,
        emitEvent
      };
      
      const result = await toolRegistry.execute(tool, args, toolCtx);
      
      await emitEvent(toolResultEvent(result.success, result));
      
      history.push({ role: 'tool', name: tool, result });
      
      return { done: false };
    }
    
    // ========================================================================
    // Invoke Child Agent
    // ========================================================================
    case 'invoke_agent': {
      const { agent_id, prompt } = action;
      
      await emitEvent(agentInvokedEvent(agent_id, prompt));
      
      if (!context.loadAgent) {
        history.push({ 
          role: 'agent_result', 
          agent_id, 
          result: 'Error: Agent loading not supported in this context' 
        });
        return { done: false };
      }
      
      const childAgent = await context.loadAgent(agent_id);
      
      if (!childAgent) {
        history.push({ 
          role: 'agent_result', 
          agent_id, 
          result: `Error: Agent "${agent_id}" not found` 
        });
        return { done: false };
      }
      
      // Run child agent
      const childResult = await runAgent(childAgent, prompt, context);
      
      await emitEvent(agentCompletedEvent(agent_id));
      
      history.push({ 
        role: 'agent_result', 
        agent_id, 
        result: childResult.text,
        media: childResult.media
      });
      
      return { done: false };
    }
    
    // ========================================================================
    // Ask Clarification
    // ========================================================================
    case 'ask_clarification': {
      const clarificationId = crypto.randomUUID();
      
      await emitEvent(clarificationRequiredEvent(clarificationId, action.text));
      
      if (context.waitForClarification) {
        const clarification = await context.waitForClarification(clarificationId);
        history.push({ role: 'user', text: clarification });
      } else {
        // No clarification handler - treat as done
        await emitEvent(doneEvent(action.text));
        return {
          done: true,
          result: { text: action.text }
        };
      }
      
      return { done: false };
    }
    
    // ========================================================================
    // Request User Input
    // ========================================================================
    case 'request_user_input': {
      const inputId = crypto.randomUUID();
      
      await emitEvent(userInputRequiredEvent(
        inputId,
        action.input_type,
        action.prompt,
        action.options
      ));
      
      if (context.waitForUserInput) {
        const userInput = await context.waitForUserInput(inputId);
        history.push({ 
          role: 'user', 
          text: JSON.stringify(userInput) 
        });
      } else {
        // No input handler - treat as done
        await emitEvent(doneEvent(action.prompt));
        return {
          done: true,
          result: { text: action.prompt }
        };
      }
      
      return { done: false };
    }
    
    // ========================================================================
    // Abort
    // ========================================================================
    case 'abort': {
      log(verbose, `Abort: ${action.reason}`);
      await emitEvent(errorEvent(action.reason));
      await emitEvent(doneEvent(action.reason));
      
      return {
        done: true,
        result: { text: action.reason }
      };
    }
    
    // ========================================================================
    // Create Plan (not implemented in core)
    // ========================================================================
    case 'create_plan': {
      // For now, abort with message about planning not being supported
      const msg = 'Planning is not supported in the core runtime. Use super-web for planning capabilities.';
      await emitEvent(errorEvent(msg));
      return {
        done: true,
        result: { text: msg }
      };
    }
    
    default: {
      const msg = `Unknown action: ${(action as { action: string }).action}`;
      await emitEvent(errorEvent(msg));
      return {
        done: true,
        result: { text: msg }
      };
    }
  }
}

