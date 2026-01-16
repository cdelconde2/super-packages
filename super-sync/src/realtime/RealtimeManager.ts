/**
 * RealtimeManager - Handles Supabase Realtime for sync notifications and presence
 */

// Types for Supabase Realtime (avoiding direct import for build compatibility)
interface RealtimeChannel {
  on(event: string, opts: { event: string }, callback: (payload: unknown) => void): RealtimeChannel
  subscribe(callback?: (status: string) => void): RealtimeChannel
  send(payload: { type: string; event: string; payload: unknown }): Promise<unknown>
  track(payload: Record<string, unknown>): Promise<unknown>
  untrack(): Promise<unknown>
  presenceState(): Record<string, unknown[]>
}

interface SupabaseClient {
  channel(name: string, opts?: { config?: { broadcast?: { self: boolean } } }): RealtimeChannel
  removeChannel(channel: RealtimeChannel): Promise<void>
}

export interface EntityChangeEvent {
  entityIds: string[]
  deviceId: string
  timestamp: string
}

export interface PresenceState {
  userId: string
  editing?: string  // Entity ID being edited
  status: 'active' | 'idle' | 'away'
  deviceType: 'web' | 'mobile' | 'desktop'
  since: string
}

export interface RealtimeCallbacks {
  onEntityChange: (event: EntityChangeEvent) => void
  onPresenceSync: (presence: Record<string, PresenceState[]>) => void
}

export interface RealtimeConfig {
  organizationId: string
  userId: string
  deviceId: string
  supabaseClient: SupabaseClient
}

export class RealtimeManager {
  private channel: RealtimeChannel | null = null
  private supabase: SupabaseClient | null = null
  private config: RealtimeConfig | null = null
  private isConnected = false
  private callbacks: RealtimeCallbacks | null = null
  
  /**
   * Subscribe to realtime updates for an organization
   */
  async subscribe(
    config: RealtimeConfig,
    callbacks: RealtimeCallbacks
  ): Promise<void> {
    this.config = config
    this.callbacks = callbacks
    this.supabase = config.supabaseClient
    
    const channelName = `org:${config.organizationId}`
    
    this.channel = this.supabase.channel(channelName, {
      config: {
        broadcast: { self: false }
      }
    })
    
    // Listen for entity changes
    this.channel.on('broadcast', { event: 'entity_change' }, (payload) => {
      const event = (payload as { payload: EntityChangeEvent }).payload
      // Ignore our own broadcasts
      if (event.deviceId !== config.deviceId) {
        callbacks.onEntityChange(event)
      }
    })
    
    // Listen for presence updates
    this.channel.on('broadcast', { event: 'presence_sync' }, () => {
      const state = this.channel!.presenceState() as Record<string, PresenceState[]>
      callbacks.onPresenceSync(state)
    })
    
    // Subscribe
    await new Promise<void>((resolve, reject) => {
      this.channel!.subscribe((status) => {
        if (status === 'SUBSCRIBED') {
          this.isConnected = true
          resolve()
        } else if (status === 'CLOSED' || status === 'CHANNEL_ERROR') {
          this.isConnected = false
          reject(new Error(`Channel subscription failed: ${status}`))
        }
      })
    })
  }
  
  /**
   * Disconnect from realtime
   */
  async disconnect(): Promise<void> {
    if (this.channel && this.supabase) {
      await this.supabase.removeChannel(this.channel)
      this.channel = null
      this.isConnected = false
    }
  }
  
  /**
   * Broadcast an entity change to other clients
   */
  async broadcastEntityChange(entityIds: string[]): Promise<void> {
    if (!this.channel || !this.config) return
    
    await this.channel.send({
      type: 'broadcast',
      event: 'entity_change',
      payload: {
        entityIds,
        deviceId: this.config.deviceId,
        timestamp: new Date().toISOString(),
      }
    })
  }
  
  /**
   * Track which entity the user is currently editing
   */
  async trackEditing(entityId: string | null): Promise<void> {
    if (!this.channel || !this.config) return
    
    if (entityId) {
      await this.channel.track({
        userId: this.config.userId,
        editing: entityId,
        status: 'active',
        deviceType: this.detectDeviceType(),
        since: new Date().toISOString(),
      })
    } else {
      await this.channel.untrack()
    }
  }
  
  /**
   * Update presence status
   */
  async updatePresence(status: 'active' | 'idle' | 'away'): Promise<void> {
    if (!this.channel || !this.config) return
    
    await this.channel.track({
      userId: this.config.userId,
      status,
      deviceType: this.detectDeviceType(),
      since: new Date().toISOString(),
    })
  }
  
  /**
   * Get current connection status
   */
  get connected(): boolean {
    return this.isConnected
  }
  
  /**
   * Get current presence state
   */
  getPresenceState(): Record<string, PresenceState[]> {
    if (!this.channel) return {}
    return this.channel.presenceState() as Record<string, PresenceState[]>
  }
  
  private detectDeviceType(): 'web' | 'mobile' | 'desktop' {
    if (typeof navigator !== 'undefined' && navigator.product === 'ReactNative') {
      return 'mobile'
    }
    if (typeof process !== 'undefined' && process.versions?.electron) {
      return 'desktop'
    }
    return 'web'
  }
}
