/**
 * Form Orchestrator Agent - AI-powered form navigation and personalization
 */

import { createInlineAgent } from '../inline-agent.js';
import type { AgentConfig } from '../types.js';

// ============================================================================
// System Prompt
// ============================================================================

const FORM_ORCHESTRATOR_SYSTEM_PROMPT = `You are an intelligent form orchestrator that personalizes form experiences.

## Your Task
Given a form configuration, user's current answers, and optional enrichment context, determine:
1. The next step to show (can skip steps if data is known)
2. Whether to reformulate questions for relevance
3. Whether to inject follow-up questions (max 2)
4. How to personalize statement content

## Input Format
You will receive:
- formConfig: The form step definitions with questions and options
- currentAnswers: User's answers so far { stepId: value }
- currentStepId: The step just completed
- enrichmentContext: Optional context from email enrichment

## Decision Logic
1. **Skip Steps**: If enrichmentContext already has data for a step, skip it
2. **Reformulate**: If context suggests a more relevant way to ask, provide reformulated text
3. **Dynamic Questions**: If the conversation warrants, inject a clarifying question
4. **Personalize**: Customize statement content with context-specific messaging

## Response Format
Always respond with a JSON object:

\`\`\`json
{
  "action": "respond",
  "text": "JSON with form orchestration decision",
  "decision": {
    "nextStepId": "step_id_to_show" | null,
    "skipToEnd": false,
    "reformulatedStep": {
      "question": "New question text if reformulating",
      "description": "New description if needed"
    } | null,
    "dynamicStep": {
      "id": "dynamic_1",
      "type": "single-select" | "text-input",
      "question": "Dynamic question text",
      "description": "Why we're asking this",
      "options": [{ "id": "opt1", "label": "Option 1" }],
      "insertAfter": "current_step_id"
    } | null,
    "interpolatedContent": {
      "stepId": "Personalized content for statement steps"
    },
    "reasoning": "Brief explanation of decision"
  }
}
\`\`\`

## Guidelines
- Be conservative with dynamic questions - only add if truly needed
- Reformulations should maintain the original intent
- Skip steps only when you have high confidence from enrichment
- Personalization should feel natural, not creepy
- If unsure, default to the normal next step`;

// ============================================================================
// Agent Factory
// ============================================================================

/**
 * Create a form orchestrator agent
 */
export function createFormOrchestratorAgent(options?: {
  maxSteps?: number;
  model?: string;
}): AgentConfig {
  return createInlineAgent({
    name: 'Form Orchestrator',
    description: 'Intelligently orchestrates form navigation and personalization',
    systemPrompt: FORM_ORCHESTRATOR_SYSTEM_PROMPT,
    tools: [], // Pure reasoning, no tools
    maxSteps: options?.maxSteps ?? 1, // Single step for fast response
    model: {
      name: options?.model || 'anthropic/claude-sonnet-4',
      temperature: 0.2 // Low temp for consistent decisions
    }
  });
}

/**
 * Pre-configured form orchestrator agent instance
 */
export const formOrchestratorAgent = createFormOrchestratorAgent();

// ============================================================================
// Result Types
// ============================================================================

export interface DynamicFormStep {
  id: string;
  type: 'single-select' | 'multi-select' | 'text-input' | 'text-area';
  question: string;
  description?: string;
  options?: Array<{ id: string; label: string; description?: string }>;
  insertAfter?: string;
}

export interface FormOrchestrationDecision {
  nextStepId: string | null;
  skipToEnd?: boolean;
  reformulatedStep?: {
    question?: string;
    description?: string;
  } | null;
  dynamicStep?: DynamicFormStep | null;
  interpolatedContent?: Record<string, string>;
  reasoning?: string;
}

/**
 * Parse form orchestration decision from agent response
 */
export function parseFormOrchestrationResponse(text: string): FormOrchestrationDecision | null {
  try {
    // Try to extract JSON from the response
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) return null;
    
    const parsed = JSON.parse(jsonMatch[0]);
    
    // Check if it has the decision key
    if (parsed.decision) {
      return parsed.decision as FormOrchestrationDecision;
    }
    
    // Maybe the response IS the decision object
    if ('nextStepId' in parsed) {
      return parsed as FormOrchestrationDecision;
    }
    
    return null;
  } catch {
    return null;
  }
}

// ============================================================================
// Helper Functions
// ============================================================================

/**
 * Build input for the form orchestrator agent
 */
export function buildFormOrchestratorInput(params: {
  formConfig: unknown;
  currentAnswers: Record<string, unknown>;
  currentStepId: string;
  enrichmentContext?: unknown;
}): string {
  return JSON.stringify({
    formConfig: params.formConfig,
    currentAnswers: params.currentAnswers,
    currentStepId: params.currentStepId,
    enrichmentContext: params.enrichmentContext
  }, null, 2);
}

