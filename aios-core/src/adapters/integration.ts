/**
 * Integration Adapter - Interface for external integrations
 * 
 * This file re-exports the types and provides helper functions.
 * Actual implementations are provided by the host application.
 */

export type { 
  Integration,
  IntegrationAdapter 
} from './types.js';

/**
 * Create a mock integration adapter for testing
 */
export function createMockIntegrationAdapter(): import('./types.js').IntegrationAdapter {
  const integrations: Map<string, import('./types.js').Integration> = new Map();
  
  // Add some mock integrations
  integrations.set('slack', {
    id: 'slack',
    name: 'Slack',
    type: 'communication',
    status: 'active',
    actions: ['send_message', 'create_channel', 'invite_user']
  });
  
  integrations.set('github', {
    id: 'github',
    name: 'GitHub',
    type: 'development',
    status: 'active',
    actions: ['create_issue', 'create_pr', 'add_comment']
  });
  
  return {
    async list() {
      return Array.from(integrations.values());
    },
    
    async get(id) {
      return integrations.get(id) || null;
    },
    
    async execute(integrationId, action, params) {
      const integration = integrations.get(integrationId);
      if (!integration) {
        throw new Error(`Integration not found: ${integrationId}`);
      }
      
      if (!integration.actions.includes(action)) {
        throw new Error(`Action not supported: ${action}`);
      }
      
      // Mock execution
      return {
        success: true,
        integration: integrationId,
        action,
        params,
        result: 'Mock execution completed'
      };
    }
  };
}

