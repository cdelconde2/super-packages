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
export declare function generateUUID(): string;
/**
 * Generate a short unique ID (for sync operations, etc.)
 */
export declare function generateShortId(): string;
//# sourceMappingURL=uuid.d.ts.map