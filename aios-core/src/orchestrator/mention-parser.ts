/**
 * Mention Parser - Parse entity mentions from LLM responses
 */

// ============================================================================
// Types
// ============================================================================

export interface ParsedMention {
  type: 'entity' | 'agent' | 'user' | 'kb';
  id?: string;
  schema?: string;
  name: string;
  startIndex: number;
  endIndex: number;
  full_mention: string;
}

// ============================================================================
// Parser
// ============================================================================

/**
 * Parse entity mentions from text.
 * Supports formats:
 * - @[Entity Name](type:id) - full format with ID
 * - @[Entity Name](schema_key) - schema-only format
 * - @EntityName - simple format (for agents/users)
 */
export function parseMentions(text: string): ParsedMention[] {
  const mentions: ParsedMention[] = [];
  
  // Pattern for @[Name](type:id) or @[Name](schema)
  const fullPattern = /@\[([^\]]+)\]\(([^:)]+)(?::([^)]+))?\)/g;
  let match: RegExpExecArray | null;
  
  while ((match = fullPattern.exec(text)) !== null) {
    const [fullMatch, name, typeOrSchema, id] = match;
    
    mentions.push({
      type: id ? 'entity' : detectMentionType(typeOrSchema),
      id,
      schema: id ? typeOrSchema : undefined,
      name,
      startIndex: match.index,
      endIndex: match.index + fullMatch.length,
      full_mention: fullMatch
    });
  }
  
  // Pattern for simple @name mentions (for agents, users)
  const simplePattern = /@(\w+)/g;
  let simpleMatch: RegExpExecArray | null;
  while ((simpleMatch = simplePattern.exec(text)) !== null) {
    const [fullMatch, name] = simpleMatch;
    
    // Skip if this is part of a full mention
    const isPartOfFullMention = mentions.some(m => 
      simpleMatch!.index >= m.startIndex && simpleMatch!.index < m.endIndex
    );
    
    if (!isPartOfFullMention) {
      mentions.push({
        type: 'user', // Default to user for simple mentions
        name,
        startIndex: simpleMatch.index,
        endIndex: simpleMatch.index + fullMatch.length,
        full_mention: fullMatch
      });
    }
  }
  
  // Sort by position
  mentions.sort((a, b) => a.startIndex - b.startIndex);
  
  return mentions;
}

/**
 * Detect mention type from schema key
 */
function detectMentionType(typeOrSchema: string): 'entity' | 'agent' | 'user' | 'kb' {
  const lowerType = typeOrSchema.toLowerCase();
  
  if (lowerType === 'agent') return 'agent';
  if (lowerType === 'user' || lowerType === 'users') return 'user';
  if (lowerType === 'kb' || lowerType === 'knowledge') return 'kb';
  
  // Default to entity for schema keys
  return 'entity';
}

/**
 * Remove mention formatting from text
 */
export function stripMentions(text: string): string {
  return text
    .replace(/@\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/@(\w+)/g, '$1');
}

/**
 * Format a mention for display
 */
export function formatMention(mention: ParsedMention): string {
  if (mention.id) {
    return `@[${mention.name}](${mention.schema}:${mention.id})`;
  }
  return `@[${mention.name}](${mention.schema || mention.type})`;
}

