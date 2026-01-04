/**
 * LLM Client - OpenRouter API client
 * 
 * Handles API calls to OpenRouter with error handling.
 */

import type { AgentModelConfig, LLMMessage, LLMResponse, LLMUsage, LLMClientOptions } from './types.js';

// ============================================================================
// Constants
// ============================================================================

const OPENROUTER_ENDPOINT = 'https://openrouter.ai/api/v1/chat/completions';

// ============================================================================
// Logging
// ============================================================================

function log(verbose: boolean, ...args: unknown[]) {
  if (verbose) {
    console.log('[AIOS LLMClient]', ...args);
  }
}

// ============================================================================
// Model Detection
// ============================================================================

/**
 * Check if a model is capable of generating images
 */
export function isImageCapableModel(modelName: string): boolean {
  const imageModels = [
    'gemini-2.0-flash-exp-image',
    'gemini-2.5-flash-image',
    'gemini-2.0-flash-thinking-exp',
    'gemini-exp-1206',
    'gemini-2.0-flash',
    'gemini-3',
    'image-preview',
    'gpt-5-image',
    'gpt-4o-image',
    'gpt-image',
    'dall-e',
  ];
  return imageModels.some(m => modelName.toLowerCase().includes(m.toLowerCase()));
}

// ============================================================================
// LLM Client
// ============================================================================

/**
 * Call the LLM via OpenRouter API
 */
export async function callLLM(
  modelConfig: AgentModelConfig,
  messages: LLMMessage[],
  options: LLMClientOptions = {}
): Promise<LLMResponse> {
  const { verbose = false, isImageModel = false, isGenerativeOnly = false, apiKey } = options;
  
  const resolvedApiKey = apiKey || process.env.OPENROUTER_API_KEY;
  if (!resolvedApiKey) {
    throw new Error('OPENROUTER_API_KEY not set in environment');
  }

  log(verbose, `Calling model: ${modelConfig.model}`);
  log(verbose, `Messages count: ${messages.length}`);
  
  if (verbose) {
    console.log('[AIOS LLMClient] Messages being sent:');
    messages.forEach((m, i) => {
      const content = typeof m.content === 'string' ? m.content : JSON.stringify(m.content);
      const preview = content.length > 200 ? content.slice(0, 200) + '...' : content;
      console.log(`  [${i}] ${m.role}: ${preview}`);
    });
  }

  // Build request body
  const defaultMaxTokens = (isImageModel && isGenerativeOnly) ? 16384 : 1024;
  const requestBody: Record<string, unknown> = {
    model: modelConfig.model,
    messages,
    max_tokens: modelConfig.max_tokens ?? defaultMaxTokens
  };
  
  // Some image models don't support temperature parameter
  if (!isImageModel || !isGenerativeOnly) {
    requestBody.temperature = modelConfig.temperature ?? 0.1;
  }
  
  if (isImageModel && isGenerativeOnly) {
    log(verbose, `Native image generation mode - max_tokens: ${requestBody.max_tokens}, no temperature param`);
  }

  const startTime = Date.now();
  
  const response = await fetch(OPENROUTER_ENDPOINT, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${resolvedApiKey}`,
      'Content-Type': 'application/json',
      'HTTP-Referer': 'https://super.atomico.dev',
      'X-Title': 'Super AIOS'
    },
    body: JSON.stringify(requestBody)
  });

  const latencyMs = Date.now() - startTime;
  log(verbose, `Response received in ${latencyMs}ms, status: ${response.status}`);

  if (!response.ok) {
    const errorText = await response.text();
    log(verbose, `ERROR: API request failed: ${response.status} ${errorText}`);
    throw new Error(`API request failed: ${response.status} ${errorText}`);
  }

  const data = await response.json() as Record<string, unknown>;
  
  if (verbose) {
    console.log('[AIOS LLMClient] Full API response:', JSON.stringify(data, null, 2));
  }

  const usage = data.usage as LLMUsage | undefined;

  return {
    data,
    usage,
    latencyMs
  };
}

