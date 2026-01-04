/**
 * LLM Types - Core types for LLM interactions
 */

// ============================================================================
// Model Configuration
// ============================================================================

export interface AgentModelConfig {
  model: string;
  temperature?: number;
  max_tokens?: number;
}

export interface AgentModelsConfig {
  orchestrator: AgentModelConfig;
}

// ============================================================================
// LLM Messages
// ============================================================================

export type MessageContentPart =
  | { type: 'text'; text: string }
  | { type: 'image_url'; image_url: { url: string } };

export type MessageContent = string | MessageContentPart[];

export interface LLMMessage {
  role: 'system' | 'user' | 'assistant';
  content: MessageContent;
}

// ============================================================================
// LLM Response
// ============================================================================

export interface LLMUsage {
  prompt_tokens: number;
  completion_tokens: number;
  total_tokens: number;
  completion_tokens_details?: {
    image_tokens?: number;
    reasoning_tokens?: number;
    accepted_prediction_tokens?: number;
    rejected_prediction_tokens?: number;
  };
  cost?: number;
  native_tokens_prompt?: number;
  native_tokens_completion?: number;
}

export interface LLMResponse {
  data: Record<string, unknown>;
  usage?: LLMUsage;
  latencyMs: number;
}

// ============================================================================
// Client Options
// ============================================================================

export interface LLMClientOptions {
  verbose?: boolean;
  isImageModel?: boolean;
  isGenerativeOnly?: boolean;
  apiKey?: string;
}

// ============================================================================
// Media Types (for multimodal responses)
// ============================================================================

export interface MediaAttachment {
  type: 'image' | 'audio' | 'video';
  data: string;        // Base64 encoded data (empty string if URL-based)
  mimeType: string;    // e.g., 'image/png', 'image/jpeg'
  url?: string;        // URL to the media (alternative to base64 data)
  metadata?: {
    width?: number;
    height?: number;
    prompt?: string;   // The prompt used to generate this media
  };
}

