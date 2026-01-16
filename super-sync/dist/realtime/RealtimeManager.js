/**
 * RealtimeManager - Handles Supabase Realtime for sync notifications and presence
 */
export class RealtimeManager {
    channel = null;
    supabase = null;
    config = null;
    isConnected = false;
    callbacks = null;
    /**
     * Subscribe to realtime updates for an organization
     */
    async subscribe(config, callbacks) {
        this.config = config;
        this.callbacks = callbacks;
        this.supabase = config.supabaseClient;
        const channelName = `org:${config.organizationId}`;
        this.channel = this.supabase.channel(channelName, {
            config: {
                broadcast: { self: false }
            }
        });
        // Listen for entity changes
        this.channel.on('broadcast', { event: 'entity_change' }, (payload) => {
            const event = payload.payload;
            // Ignore our own broadcasts
            if (event.deviceId !== config.deviceId) {
                callbacks.onEntityChange(event);
            }
        });
        // Listen for presence updates
        this.channel.on('broadcast', { event: 'presence_sync' }, () => {
            const state = this.channel.presenceState();
            callbacks.onPresenceSync(state);
        });
        // Subscribe
        await new Promise((resolve, reject) => {
            this.channel.subscribe((status) => {
                if (status === 'SUBSCRIBED') {
                    this.isConnected = true;
                    resolve();
                }
                else if (status === 'CLOSED' || status === 'CHANNEL_ERROR') {
                    this.isConnected = false;
                    reject(new Error(`Channel subscription failed: ${status}`));
                }
            });
        });
    }
    /**
     * Disconnect from realtime
     */
    async disconnect() {
        if (this.channel && this.supabase) {
            await this.supabase.removeChannel(this.channel);
            this.channel = null;
            this.isConnected = false;
        }
    }
    /**
     * Broadcast an entity change to other clients
     */
    async broadcastEntityChange(entityIds) {
        if (!this.channel || !this.config)
            return;
        await this.channel.send({
            type: 'broadcast',
            event: 'entity_change',
            payload: {
                entityIds,
                deviceId: this.config.deviceId,
                timestamp: new Date().toISOString(),
            }
        });
    }
    /**
     * Track which entity the user is currently editing
     */
    async trackEditing(entityId) {
        if (!this.channel || !this.config)
            return;
        if (entityId) {
            await this.channel.track({
                userId: this.config.userId,
                editing: entityId,
                status: 'active',
                deviceType: this.detectDeviceType(),
                since: new Date().toISOString(),
            });
        }
        else {
            await this.channel.untrack();
        }
    }
    /**
     * Update presence status
     */
    async updatePresence(status) {
        if (!this.channel || !this.config)
            return;
        await this.channel.track({
            userId: this.config.userId,
            status,
            deviceType: this.detectDeviceType(),
            since: new Date().toISOString(),
        });
    }
    /**
     * Get current connection status
     */
    get connected() {
        return this.isConnected;
    }
    /**
     * Get current presence state
     */
    getPresenceState() {
        if (!this.channel)
            return {};
        return this.channel.presenceState();
    }
    detectDeviceType() {
        if (typeof navigator !== 'undefined' && navigator.product === 'ReactNative') {
            return 'mobile';
        }
        if (typeof process !== 'undefined' && process.versions?.electron) {
            return 'desktop';
        }
        return 'web';
    }
}
//# sourceMappingURL=RealtimeManager.js.map