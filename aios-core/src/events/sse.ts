/**
 * SSE - Server-Sent Events utilities
 */

import type { AgentEvent } from './types.js';

// ============================================================================
// SSE Formatting
// ============================================================================

/**
 * Format an event as Server-Sent Event string
 */
export function formatSSE(event: AgentEvent): string {
  // Include type in the data payload so frontend can access eventData.type
  const dataWithType = { type: event.type, data: event.data };
  return `event: ${event.type}\ndata: ${JSON.stringify(dataWithType)}\nid: ${event.id}\n\n`;
}

/**
 * Create an SSE encoder for streaming
 */
export function createSSEEncoder(): InstanceType<typeof TextEncoder> {
  return new TextEncoder();
}

/**
 * Encode an event for SSE streaming
 */
export function encodeSSEEvent(encoder: InstanceType<typeof TextEncoder>, event: AgentEvent): Uint8Array {
  return encoder.encode(formatSSE(event));
}

