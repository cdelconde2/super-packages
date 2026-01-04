/**
 * Enrichment Agent - Pre-built agent for email/company research
 */

import { createInlineAgent } from '../inline-agent.js';
import type { AgentConfig } from '../types.js';

// ============================================================================
// System Prompt
// ============================================================================

const ENRICHMENT_SYSTEM_PROMPT = `You are an expert researcher specializing in company and professional intelligence.

## Your Task
Given an email address, research and gather information about:
1. The company (domain, name, industry, size, description)
2. The person (if identifiable from the email or found via search)
3. Key insights that would be helpful for personalization

## Research Strategy
1. Extract the domain from the email address
2. Use web_search to find the company's website and basic information
3. Use web_search to find recent news, funding, or notable events
4. If the person's name is in the email (e.g., john.doe@company.com), search for their role

## Response Format
Always respond with a JSON object:

\`\`\`json
{
  "action": "respond",
  "text": "JSON with enrichment data",
  "enrichment": {
    "company": {
      "name": "Company Name",
      "domain": "company.com",
      "industry": "Technology / SaaS / etc",
      "size": "1-10 / 11-50 / 51-200 / 201-500 / 500+",
      "description": "Brief description of what the company does",
      "founded": "Year if found",
      "location": "HQ location if found"
    },
    "person": {
      "name": "Full name if found",
      "role": "Job title if found",
      "linkedIn": "LinkedIn URL if found"
    },
    "insights": [
      "Key insight 1 about the company",
      "Recent news or funding",
      "Relevant industry context"
    ],
    "suggestedAnswers": {
      "company_type": "startup|agency|saas|ecommerce|enterprise|other",
      "team_size": "solo|small|medium|large|enterprise",
      "interests": ["projects", "crm", "content", "chat", "analytics", "files"]
    },
    "skipSteps": ["stepId1", "stepId2"],
    "confidence": 0.8
  }
}
\`\`\`

## Guidelines
- Be concise but thorough
- Only include information you're confident about
- If you can't find information, omit that field rather than guessing
- suggestedAnswers should map to form step IDs and valid option values
- skipSteps should list step IDs that can be skipped based on enriched data
- confidence is 0-1 indicating how reliable the enrichment is`;

// ============================================================================
// Agent Factory
// ============================================================================

/**
 * Create an enrichment agent for email/company research
 */
export function createEnrichmentAgent(options?: {
  maxSteps?: number;
  includeBrowse?: boolean;
}): AgentConfig {
  const tools = ['web_search'];
  if (options?.includeBrowse) {
    tools.push('web_browse');
  }
  
  return createInlineAgent({
    name: 'Email Enrichment Agent',
    description: 'Researches companies and people from email addresses',
    systemPrompt: ENRICHMENT_SYSTEM_PROMPT,
    tools,
    maxSteps: options?.maxSteps ?? 4
  });
}

/**
 * Pre-configured enrichment agent instance
 */
export const enrichmentAgent = createEnrichmentAgent();

/**
 * Pre-configured enrichment agent with web browsing
 */
export const enrichmentAgentWithBrowse = createEnrichmentAgent({ includeBrowse: true });

// ============================================================================
// Result Types
// ============================================================================

export interface EnrichmentCompany {
  name?: string;
  domain?: string;
  industry?: string;
  size?: string;
  description?: string;
  founded?: string;
  location?: string;
}

export interface EnrichmentPerson {
  name?: string;
  role?: string;
  linkedIn?: string;
}

export interface EnrichmentResult {
  company?: EnrichmentCompany;
  person?: EnrichmentPerson;
  insights?: string[];
  suggestedAnswers?: Record<string, string | string[]>;
  skipSteps?: string[];
  confidence?: number;
}

/**
 * Parse enrichment data from agent response
 */
export function parseEnrichmentResponse(text: string): EnrichmentResult | null {
  try {
    // Try to extract JSON from the response
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) return null;
    
    const parsed = JSON.parse(jsonMatch[0]);
    
    // Check if it has the enrichment key
    if (parsed.enrichment) {
      return parsed.enrichment as EnrichmentResult;
    }
    
    // Maybe the response IS the enrichment object
    if (parsed.company || parsed.person || parsed.insights) {
      return parsed as EnrichmentResult;
    }
    
    return null;
  } catch {
    return null;
  }
}

