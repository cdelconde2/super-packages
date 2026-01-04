/**
 * Event Types - Definitions for agent events and SSE streaming
 */

import type { MediaAttachment } from '../llm/types.js';

// ============================================================================
// Event Types
// ============================================================================

export type AgentEventType =
  | 'step'
  | 'thinking'
  | 'thinking_done'
  | 'tool_call'
  | 'tool_result'
  | 'confirmation_required'
  | 'confirmation_result'
  | 'clarification_required'
  | 'user_input_required'
  | 'user_input_result'
  | 'agent_invoked'
  | 'agent_completed'
  | 'plan_created'
  | 'plan_step'
  | 'plan_result'
  | 'navigate'
  | 'text'
  | 'media'
  | 'error'
  | 'done';

export interface AgentEvent {
  id: string;
  type: AgentEventType;
  data: Record<string, unknown>;
}

// ============================================================================
// Specific Event Interfaces
// ============================================================================

export interface StepEvent extends AgentEvent {
  type: 'step';
  data: { step: number; max_steps: number };
}

export interface ThinkingEvent extends AgentEvent {
  type: 'thinking';
  data: Record<string, never>;
}

export interface ToolCallEvent extends AgentEvent {
  type: 'tool_call';
  data: { tool: string; arguments: Record<string, unknown> };
}

export interface ToolResultEvent extends AgentEvent {
  type: 'tool_result';
  data: { success: boolean; result: unknown };
}

export interface ConfirmationRequiredEvent extends AgentEvent {
  type: 'confirmation_required';
  data: { confirmation_id: string; tool: string; arguments: Record<string, unknown> };
}

export interface ClarificationRequiredEvent extends AgentEvent {
  type: 'clarification_required';
  data: { clarification_id: string; question: string };
}

export interface UserInputRequiredEvent extends AgentEvent {
  type: 'user_input_required';
  data: {
    input_id: string;
    input_type: string;
    prompt: string;
    options: Array<{ id: string; label: string; description?: string; imageUrl?: string; icon?: string }>;
  };
}

export interface NavigateEvent extends AgentEvent {
  type: 'navigate';
  data: { path: string };
}

export interface TextEvent extends AgentEvent {
  type: 'text';
  data: { content: string; mentions?: unknown[] };
}

export interface MediaEvent extends AgentEvent {
  type: 'media';
  data: { media: MediaAttachment[] };
}

export interface ErrorEvent extends AgentEvent {
  type: 'error';
  data: { message: string };
}

export interface DoneEvent extends AgentEvent {
  type: 'done';
  data: { response: string; media?: MediaAttachment[]; mentions?: unknown[] };
}

// ============================================================================
// Event Callback
// ============================================================================

export type EventCallback = (event: AgentEvent) => void | Promise<void>;

