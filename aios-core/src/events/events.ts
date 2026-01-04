/**
 * Events - Event creation utilities
 */

import type { AgentEvent, AgentEventType, EventCallback } from './types.js';
import type { MediaAttachment } from '../llm/types.js';
import type { ToolResult } from '../tools/types.js';
import type { ParsedMention } from '../orchestrator/mention-parser.js';

// ============================================================================
// Event Creation Helpers
// ============================================================================

/**
 * Create an event with auto-generated ID
 */
export function createEvent(type: AgentEventType, data: Record<string, unknown> = {}): AgentEvent {
  return {
    id: crypto.randomUUID(),
    type,
    data
  };
}

export function stepEvent(step: number, maxSteps: number): AgentEvent {
  return createEvent('step', { step, max_steps: maxSteps });
}

export function thinkingEvent(): AgentEvent {
  return createEvent('thinking', {});
}

export function thinkingDoneEvent(): AgentEvent {
  return createEvent('thinking_done', {});
}

export function toolCallEvent(tool: string, args: Record<string, unknown>): AgentEvent {
  return createEvent('tool_call', { tool, arguments: args });
}

export function toolResultEvent(success: boolean, result: ToolResult): AgentEvent {
  return createEvent('tool_result', { success, result });
}

export function confirmationRequiredEvent(
  confirmationId: string,
  tool: string,
  args: Record<string, unknown>
): AgentEvent {
  return createEvent('confirmation_required', {
    confirmation_id: confirmationId,
    tool,
    arguments: args
  });
}

export function confirmationResultEvent(approved: boolean): AgentEvent {
  return createEvent('confirmation_result', { approved });
}

export function clarificationRequiredEvent(
  clarificationId: string,
  question: string
): AgentEvent {
  return createEvent('clarification_required', {
    clarification_id: clarificationId,
    question
  });
}

export function userInputRequiredEvent(
  inputId: string,
  inputType: string,
  prompt: string,
  options: Array<{ id: string; label: string; description?: string; imageUrl?: string; icon?: string }>
): AgentEvent {
  return createEvent('user_input_required', {
    input_id: inputId,
    input_type: inputType,
    prompt,
    options
  });
}

export function userInputResultEvent(inputId: string, response: unknown): AgentEvent {
  return createEvent('user_input_result', { input_id: inputId, response });
}

export function agentInvokedEvent(agentId: string, prompt: string): AgentEvent {
  return createEvent('agent_invoked', { agent_id: agentId, prompt });
}

export function agentCompletedEvent(agentId: string): AgentEvent {
  return createEvent('agent_completed', { agent_id: agentId });
}

export function planCreatedEvent(goal: string, stepCount: number): AgentEvent {
  return createEvent('plan_created', { goal, step_count: stepCount });
}

export function planStepEvent(
  stepId: string, 
  status: string, 
  result?: unknown, 
  error?: string
): AgentEvent {
  return createEvent('plan_step', { step_id: stepId, status, result, error });
}

export function planResultEvent(
  success: boolean, 
  completed: number, 
  total: number
): AgentEvent {
  return createEvent('plan_result', { success, completed, total });
}

export function navigateEvent(path: string): AgentEvent {
  return createEvent('navigate', { path });
}

export function textEvent(content: string, mentions?: ParsedMention[]): AgentEvent {
  return createEvent('text', mentions?.length ? { content, mentions } : { content });
}

export function mediaEvent(media: MediaAttachment[]): AgentEvent {
  return createEvent('media', { media });
}

export function errorEvent(message: string): AgentEvent {
  return createEvent('error', { message });
}

export function doneEvent(response: string, media?: MediaAttachment[], mentions?: ParsedMention[]): AgentEvent {
  const data: Record<string, unknown> = { response };
  if (media?.length) data.media = media;
  if (mentions?.length) data.mentions = mentions;
  return createEvent('done', data);
}

// ============================================================================
// Event Collector
// ============================================================================

/**
 * Simple event emitter for collecting events during agent execution
 */
export class EventCollector {
  private events: AgentEvent[] = [];
  private callback?: EventCallback;

  constructor(callback?: EventCallback) {
    this.callback = callback;
  }

  emit(event: AgentEvent): void {
    this.events.push(event);
    this.callback?.(event);
  }

  getEvents(): AgentEvent[] {
    return [...this.events];
  }

  clear(): void {
    this.events = [];
  }
}

