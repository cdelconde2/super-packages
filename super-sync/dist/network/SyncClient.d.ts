/**
 * SyncClient - HTTP client for sync API endpoints
 */
import type { Mutation, PushResponse, PullParams, PullResponse } from '../types/sync';
export interface SyncClientConfig {
    apiUrl: string;
    organizationId: string;
    authToken: () => Promise<string>;
    deviceId?: string;
}
export declare class SyncClient {
    private config;
    private deviceId;
    constructor(config: SyncClientConfig);
    /**
     * Push mutations to server
     */
    push(mutations: Mutation[]): Promise<PushResponse>;
    /**
     * Pull changes from server
     */
    pull(params: PullParams): Promise<PullResponse>;
    /**
     * Fetch specific entities on-demand
     */
    fetchEntities(entityIds: string[]): Promise<PullResponse>;
    /**
     * Check if server is reachable
     */
    ping(): Promise<boolean>;
    private generateDeviceId;
    private bytesToBase64;
}
//# sourceMappingURL=SyncClient.d.ts.map