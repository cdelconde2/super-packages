/**
 * Response Parser - Handles parsing LLM responses including JSON extraction
 */

import type { MediaAttachment } from './types.js';
import type { OrchestratorAction } from '../orchestrator/types.js';

// ============================================================================
// Logging
// ============================================================================

function log(verbose: boolean, ...args: unknown[]) {
  if (verbose) {
    console.log('[AIOS ResponseParser]', ...args);
  }
}

// ============================================================================
// JSON Extraction
// ============================================================================

/**
 * Extract the first valid JSON object from text.
 * Handles cases where LLM adds extra text before/after JSON.
 */
export function extractJsonObject(text: string): Record<string, unknown> {
  let cleaned = text.trim();
  
  // Strip markdown code fences if present
  if (cleaned.startsWith('```')) {
    const lines = cleaned.split('\n');
    if (lines[lines.length - 1].trim() === '```') {
      cleaned = lines.slice(1, -1).join('\n').trim();
    } else {
      cleaned = lines.slice(1).join('\n').trim();
    }
  }

  // Try parsing as-is first
  try {
    return JSON.parse(cleaned);
  } catch {
    // Continue to bracket matching
  }

  // Find the first { and try to find matching }
  const start = cleaned.indexOf('{');
  if (start === -1) {
    throw new Error('No JSON object found in response');
  }

  let depth = 0;
  let inString = false;
  let escapeNext = false;

  for (let i = start; i < cleaned.length; i++) {
    const char = cleaned[i];
    
    if (escapeNext) {
      escapeNext = false;
      continue;
    }
    if (char === '\\') {
      escapeNext = true;
      continue;
    }
    if (char === '"' && !escapeNext) {
      inString = !inString;
      continue;
    }
    if (inString) continue;

    if (char === '{') depth++;
    else if (char === '}') {
      depth--;
      if (depth === 0) {
        const jsonStr = cleaned.slice(start, i + 1);
        return JSON.parse(jsonStr);
      }
    }
  }

  throw new Error('Could not find complete JSON object in response');
}

// ============================================================================
// Text Extraction
// ============================================================================

/**
 * Extract text content from a potentially multimodal response
 */
export function extractTextFromResponse(data: Record<string, unknown>): string {
  const message = (data.choices as Array<{ message: unknown }>)?.[0]?.message as Record<string, unknown>;
  if (!message) return '';

  const content = message.content;

  // Simple string content
  if (typeof content === 'string') {
    return content;
  }

  // Multipart content - extract text parts
  if (Array.isArray(content)) {
    const textParts: string[] = [];
    for (const part of content) {
      const partObj = part as Record<string, unknown>;
      if (partObj.type === 'text' && typeof partObj.text === 'string') {
        textParts.push(partObj.text);
      } else if (typeof partObj.text === 'string') {
        textParts.push(partObj.text);
      }
    }
    return textParts.join('\n');
  }

  // Object with text property
  if (typeof content === 'object' && content !== null) {
    const contentObj = content as Record<string, unknown>;
    if (typeof contentObj.text === 'string') {
      return contentObj.text;
    }
  }

  return '';
}

// ============================================================================
// Media Extraction
// ============================================================================

/**
 * Extract images from a multimodal LLM response
 */
export function extractMediaFromResponse(
  data: Record<string, unknown>,
  verbose: boolean = false
): MediaAttachment[] {
  const media: MediaAttachment[] = [];
  
  try {
    const choices = data.choices as Array<{ message: unknown; index?: number }> | undefined;
    const message = choices?.[0]?.message as Record<string, unknown>;
    
    if (verbose && message) {
      log(verbose, 'Message keys:', Object.keys(message));
    }
    
    if (!message) return media;

    const content = message.content;
    
    // Handle multipart content (array of content parts)
    if (Array.isArray(content)) {
      log(verbose, `Content is array with ${content.length} parts`);
      for (const part of content) {
        const partObj = part as Record<string, unknown>;
        
        // Check for inline_data (Gemini format)
        if (partObj.inline_data) {
          const inlineData = partObj.inline_data as { mime_type?: string; data?: string };
          if (inlineData.data && inlineData.mime_type?.startsWith('image/')) {
            log(verbose, 'Found inline image data from Gemini');
            media.push({
              type: 'image',
              data: inlineData.data,
              mimeType: inlineData.mime_type,
            });
          }
        }
        
        // Check for image_url format (OpenAI-style)
        if (partObj.type === 'image_url') {
          const imageUrl = partObj.image_url as { url?: string };
          if (imageUrl?.url?.startsWith('data:image/')) {
            const match = imageUrl.url.match(/^data:(image\/[^;]+);base64,(.+)$/);
            if (match) {
              log(verbose, 'Found base64 image URL');
              media.push({
                type: 'image',
                data: match[2],
                mimeType: match[1],
              });
            }
          } else if (imageUrl?.url) {
            log(verbose, 'Found image URL:', imageUrl.url);
            media.push({
              type: 'image',
              url: imageUrl.url,
              mimeType: 'image/png',
              data: '',
            });
          }
        }
        
        // Check for image type with nested image object (OpenAI GPT-Image format)
        if (partObj.type === 'image' && partObj.image) {
          const imgData = partObj.image as { data?: string; mime_type?: string };
          if (imgData.data) {
            log(verbose, 'Found image in content array (OpenAI GPT-Image format)');
            media.push({
              type: 'image',
              data: imgData.data,
              mimeType: imgData.mime_type || 'image/png',
            });
          }
        }
      }
    }

    // Check if content is an object with image property
    if (typeof content === 'object' && content !== null && !Array.isArray(content)) {
      const contentObj = content as Record<string, unknown>;
      if (contentObj.image && typeof contentObj.image === 'string') {
        log(verbose, 'Found image property in content object');
        media.push({
          type: 'image',
          data: contentObj.image as string,
          mimeType: 'image/png',
        });
      }
    }
    
    // Check for image directly on message
    if (message.image && typeof message.image === 'string') {
      log(verbose, 'Found image property on message');
      media.push({
        type: 'image',
        data: message.image as string,
        mimeType: 'image/png',
      });
    }
    
    // Check for images array on message
    if (Array.isArray(message.images)) {
      for (const img of message.images as Array<Record<string, unknown>>) {
        if (img.b64_json && typeof img.b64_json === 'string') {
          media.push({
            type: 'image',
            data: img.b64_json,
            mimeType: 'image/png',
          });
        } else if (img.url && typeof img.url === 'string') {
          media.push({
            type: 'image',
            url: img.url,
            mimeType: 'image/png',
            data: '',
          });
        }
      }
    }

  } catch (err) {
    log(verbose, 'Error extracting media:', err);
  }

  return media;
}

// ============================================================================
// Response Parsing
// ============================================================================

export interface ParsedLLMResponse {
  action: OrchestratorAction;
  text: string;
  media: MediaAttachment[];
  imageTokens: number;
}

/**
 * Parse an LLM response into an orchestrator action
 */
export function parseLLMResponse(
  data: Record<string, unknown>,
  options: {
    isImageModel: boolean;
    isGenerativeOnly: boolean;
    verbose?: boolean;
  }
): ParsedLLMResponse {
  const { isImageModel, isGenerativeOnly, verbose = false } = options;
  
  log(verbose, `Is image-capable model: ${isImageModel}`);
  
  // Check usage for image tokens
  const usage = data.usage as { completion_tokens_details?: { image_tokens?: number } } | undefined;
  const imageTokens = usage?.completion_tokens_details?.image_tokens || 0;
  if (imageTokens > 0) {
    log(verbose, `Image tokens generated: ${imageTokens}`);
  }
  
  // Extract media and text
  const media = extractMediaFromResponse(data, verbose);
  if (media.length > 0) {
    log(verbose, `Found ${media.length} media attachment(s) in response`);
  }
  
  const text = extractTextFromResponse(data);
  log(verbose, `Raw LLM response text: ${text?.slice(0, 500)}${text && text.length > 500 ? '...' : ''}`);

  // For image-capable models that generated images, return respond with media
  if (isImageModel && media.length > 0) {
    log(verbose, 'Image model generated images directly - returning respond action with media');
    return {
      action: { action: 'respond', text: text || 'Generated image(s)', media },
      text,
      media,
      imageTokens
    };
  }

  // Handle empty content
  if (!text) {
    if (isGenerativeOnly && isImageModel) {
      const message = (data.choices as Array<{ message: Record<string, unknown> }>)?.[0]?.message;
      const reasoning = message?.reasoning as string || '';
      if (reasoning) {
        return {
          action: { action: 'respond', text: reasoning },
          text: reasoning,
          media,
          imageTokens
        };
      }
    }
    return {
      action: { action: 'abort', reason: 'Empty response from LLM' },
      text: '',
      media,
      imageTokens
    };
  }

  // Try to extract JSON decision
  try {
    const decision = extractJsonObject(text);
    log(verbose, `Parsed decision:`, JSON.stringify(decision, null, 2));

    if (!decision.action) {
      if (media.length > 0) {
        return {
          action: { action: 'respond', text, media },
          text,
          media,
          imageTokens
        };
      }
      return {
        action: { action: 'abort', reason: 'Invalid response: missing action field' },
        text,
        media,
        imageTokens
      };
    }

    // Attach media to respond actions
    if (decision.action === 'respond' && media.length > 0) {
      return {
        action: { ...decision, media } as OrchestratorAction,
        text,
        media,
        imageTokens
      };
    }
    
    return {
      action: decision as OrchestratorAction,
      text,
      media,
      imageTokens
    };
  } catch (jsonError) {
    // JSON parsing failed but we have media
    if (media.length > 0) {
      return {
        action: { action: 'respond', text, media },
        text,
        media,
        imageTokens
      };
    }
    
    // Generative-only agents return plain text
    if (isGenerativeOnly) {
      return {
        action: { action: 'respond', text },
        text,
        media,
        imageTokens
      };
    }
    
    // Image models with plain text
    if (isImageModel) {
      return {
        action: { action: 'respond', text },
        text,
        media,
        imageTokens
      };
    }
    
    // Re-throw for orchestrated agents
    throw jsonError;
  }
}

