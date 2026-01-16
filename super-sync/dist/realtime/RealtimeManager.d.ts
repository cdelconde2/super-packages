/**
 * RealtimeManager - Handles Supabase Realtime for sync notifications and presence
 */
interface RealtimeChannel {
    on(event: string, opts: {
        event: string;
    }, callback: (payload: unknown) => void): RealtimeChannel;
    subscribe(callback?: (status: string) => void): RealtimeChannel;
    send(payload: {
        type: string;
        event: string;
        payload: unknown;
    }): Promise<unknown>;
    track(payload: Record<string, unknown>): Promise<unknown>;
    untrack(): Promise<unknown>;
    presenceState(): Record<string, unknown[]>;
}
interface SupabaseClient {
    channel(name: string, opts?: {
        config?: {
            broadcast?: {
                self: boolean;
            };
        };
    }): RealtimeChannel;
    removeChannel(channel: RealtimeChannel): Promise<void>;
}
export interface EntityChangeEvent {
    entityIds: string[];
    deviceId: string;
    timestamp: string;
}
export interface PresenceState {
    userId: string;
    editing?: string;
    status: 'active' | 'idle' | 'away';
    deviceType: 'web' | 'mobile' | 'desktop';
    since: string;
}
export interface RealtimeCallbacks {
    onEntityChange: (event: EntityChangeEvent) => void;
    onPresenceSync: (presence: Record<string, PresenceState[]>) => void;
}
export interface RealtimeConfig {
    organizationId: string;
    userId: string;
    deviceId: string;
    supabaseClient: SupabaseClient;
}
export declare class RealtimeManager {
    private channel;
    private supabase;
    private config;
    private isConnected;
    private callbacks;
    /**
     * Subscribe to realtime updates for an organization
     */
    subscribe(config: RealtimeConfig, callbacks: RealtimeCallbacks): Promise<void>;
    /**
     * Disconnect from realtime
     */
    disconnect(): Promise<void>;
    /**
     * Broadcast an entity change to other clients
     */
    broadcastEntityChange(entityIds: string[]): Promise<void>;
    /**
     * Track which entity the user is currently editing
     */
    trackEditing(entityId: string | null): Promise<void>;
    /**
     * Update presence status
     */
    updatePresence(status: 'active' | 'idle' | 'away'): Promise<void>;
    /**
     * Get current connection status
     */
    get connected(): boolean;
    /**
     * Get current presence state
     */
    getPresenceState(): Record<string, PresenceState[]>;
    private detectDeviceType;
}
export {};
//# sourceMappingURL=RealtimeManager.d.ts.map