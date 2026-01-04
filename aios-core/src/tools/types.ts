/**
 * Tool Types - Core types for the tool system
 */

import type { AgentEvent } from '../events/types.js';

// ============================================================================
// Tool Result
// ============================================================================

export interface ToolResult {
  success: boolean;
  data?: unknown;
  error?: string;
}

// ============================================================================
// Tool Metadata
// ============================================================================

export interface ToolArgumentDef {
  type: string;
  description: string;
  required?: boolean;
}

export interface ToolMetadata {
  name: string;
  description: string;
  requires_confirmation: boolean;
  arguments: Record<string, ToolArgumentDef>;
}

// ============================================================================
// Tool Context
// ============================================================================

export interface ToolContext {
  /** Organization schema (for multi-tenant apps) */
  orgSchema?: string;
  /** User ID executing the tool */
  userId?: string;
  /** Session ID */
  sessionId?: string;
  /** Emit events during tool execution */
  emitEvent?: (event: AgentEvent) => void;
  /** Additional context from adapters */
  adapters?: Record<string, unknown>;
}

// ============================================================================
// Tool Executor
// ============================================================================

export type ToolExecutor = (
  args: Record<string, unknown>,
  context: ToolContext
) => Promise<ToolResult>;

// ============================================================================
// Registered Tool
// ============================================================================

export interface RegisteredTool {
  metadata: ToolMetadata;
  executor: ToolExecutor;
}

// ============================================================================
// Tool Registry Interface
// ============================================================================

export interface ToolRegistry {
  /** Get a registered tool by name */
  get(name: string): RegisteredTool | undefined;
  
  /** Check if a tool exists */
  has(name: string): boolean;
  
  /** List all registered tool names */
  list(): string[];
  
  /** Execute a tool by name */
  execute(name: string, args: Record<string, unknown>, ctx: ToolContext): Promise<ToolResult>;
  
  /** Get descriptions for multiple tools (for prompts) */
  getDescriptions(names: string[]): string;
  
  /** Register a new tool */
  register(name: string, tool: RegisteredTool): void;
  
  /** Check if a tool requires confirmation */
  requiresConfirmation(name: string): boolean;
}

