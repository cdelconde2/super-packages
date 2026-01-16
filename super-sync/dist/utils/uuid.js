/**
 * UUID generation utilities
 *
 * Provides cross-platform UUID generation that works in:
 * - Node.js (uses crypto.randomUUID)
 * - Browser (uses crypto.randomUUID)
 * - React Native (uses crypto.getRandomValues polyfill)
 */
/**
 * Generate a UUID v4
 * Uses native randomUUID when available, falls back to getRandomValues
 */
export function generateUUID() {
    // Try native randomUUID first (Node.js, modern browsers)
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
        return crypto.randomUUID();
    }
    // Fallback for React Native (with react-native-get-random-values polyfill)
    if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
        const bytes = new Uint8Array(16);
        crypto.getRandomValues(bytes);
        // Set version (4) and variant (RFC4122)
        bytes[6] = (bytes[6] & 0x0f) | 0x40;
        bytes[8] = (bytes[8] & 0x3f) | 0x80;
        // Convert to hex string with dashes
        const hex = Array.from(bytes)
            .map(b => b.toString(16).padStart(2, '0'))
            .join('');
        return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20, 32)}`;
    }
    // Last resort fallback (not cryptographically secure)
    console.warn('No secure random source available, using Math.random()');
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
        const r = (Math.random() * 16) | 0;
        const v = c === 'x' ? r : (r & 0x3) | 0x8;
        return v.toString(16);
    });
}
/**
 * Generate a short unique ID (for sync operations, etc.)
 */
export function generateShortId() {
    return `${Date.now()}-${generateUUID().slice(0, 8)}`;
}
//# sourceMappingURL=uuid.js.map