/**
 * SyncClient - HTTP client for sync API endpoints
 */
import { generateUUID } from '../utils/uuid';
export class SyncClient {
    config;
    deviceId;
    constructor(config) {
        this.config = config;
        this.deviceId = config.deviceId || this.generateDeviceId();
    }
    /**
     * Push mutations to server
     */
    async push(mutations) {
        const token = await this.config.authToken();
        const requestBody = {
            deviceId: this.deviceId,
            mutations: mutations.map(m => ({
                entityId: m.entityId,
                operation: m.operation,
                schemaKey: m.schemaKey,
                crdtUpdate: this.bytesToBase64(m.crdtUpdate),
                timestamp: m.timestamp,
                userId: '', // Will be filled by server from auth
                payload: m.changes,
            }))
        };
        const response = await fetch(`${this.config.apiUrl}/api/sync/push`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,
                'X-Organization-Id': this.config.organizationId,
            },
            body: JSON.stringify(requestBody),
        });
        if (!response.ok) {
            const error = await response.json().catch(() => ({ error: 'Unknown error' }));
            throw new Error(error.error || `Push failed with status ${response.status}`);
        }
        return response.json();
    }
    /**
     * Pull changes from server
     */
    async pull(params) {
        const token = await this.config.authToken();
        // Use POST if there are many IDs to avoid URL length limits
        const hasLargePayload = (params.entityIds?.length || 0) > 10 ||
            (params.excludeIds?.length || 0) > 10;
        const url = `${this.config.apiUrl}/api/sync/pull`;
        let response;
        try {
            if (hasLargePayload) {
                // Use POST with body for large requests
                response = await fetch(url, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`,
                        'X-Organization-Id': this.config.organizationId,
                    },
                    body: JSON.stringify(params),
                });
            }
            else {
                // Use GET with query params for small requests
                const searchParams = new URLSearchParams();
                if (params.since)
                    searchParams.set('since', params.since);
                if (params.cursor)
                    searchParams.set('cursor', params.cursor);
                if (params.limit)
                    searchParams.set('limit', String(params.limit));
                if (params.scope)
                    searchParams.set('scope', params.scope);
                if (params.phase)
                    searchParams.set('phase', params.phase);
                if (params.schemaKey)
                    searchParams.set('schemaKey', params.schemaKey);
                if (params.entityIds?.length)
                    searchParams.set('entityIds', params.entityIds.join(','));
                if (params.excludeIds?.length)
                    searchParams.set('excludeIds', params.excludeIds.join(','));
                const getUrl = `${url}?${searchParams.toString()}`;
                response = await fetch(getUrl, {
                    method: 'GET',
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'X-Organization-Id': this.config.organizationId,
                    },
                });
            }
        }
        catch (networkError) {
            console.error(`Sync pull network error: ${url}`, networkError);
            throw new Error(`Network error: ${networkError instanceof Error ? networkError.message : 'Unable to connect'}`);
        }
        if (!response.ok) {
            const errorText = await response.text().catch(() => 'Unable to read response');
            let errorMessage;
            try {
                const errorJson = JSON.parse(errorText);
                errorMessage = errorJson.error || errorJson.message || `Pull failed with status ${response.status}`;
            }
            catch {
                errorMessage = `Pull failed with status ${response.status}: ${errorText.slice(0, 200)}`;
            }
            console.error(`Sync pull failed: ${url}`, errorMessage);
            throw new Error(errorMessage);
        }
        return response.json();
    }
    /**
     * Fetch specific entities on-demand
     */
    async fetchEntities(entityIds) {
        return this.pull({ entityIds });
    }
    /**
     * Check if server is reachable
     */
    async ping() {
        try {
            const response = await fetch(`${this.config.apiUrl}/api/auth/me`, {
                method: 'HEAD',
            });
            return response.ok || response.status === 401; // 401 means server is up
        }
        catch {
            return false;
        }
    }
    // ─────────────────────────────────────────────────────────
    // Private Helpers
    // ─────────────────────────────────────────────────────────
    generateDeviceId() {
        // Try to get stored device ID
        if (typeof localStorage !== 'undefined') {
            const stored = localStorage.getItem('super_sync_device_id');
            if (stored)
                return stored;
            const newId = `device_${generateUUID()}`;
            localStorage.setItem('super_sync_device_id', newId);
            return newId;
        }
        // Fallback for non-browser environments
        return `device_${generateUUID()}`;
    }
    bytesToBase64(bytes) {
        if (typeof Buffer !== 'undefined') {
            return Buffer.from(bytes).toString('base64');
        }
        let binary = '';
        for (let i = 0; i < bytes.length; i++) {
            binary += String.fromCharCode(bytes[i]);
        }
        return btoa(binary);
    }
}
//# sourceMappingURL=SyncClient.js.map