/**
 * CRDT utility functions for encoding/decoding and merging states
 */
/**
 * Encode a Uint8Array state to base64 string
 */
export declare function encodeState(state: Uint8Array): string;
/**
 * Decode a base64 string to Uint8Array state
 */
export declare function decodeState(base64: string): Uint8Array;
/**
 * Merge two CRDT states and return the merged state
 * @param state1 - First encoded state
 * @param state2 - Second encoded state
 * @returns Merged encoded state
 */
export declare function mergeStates(state1: Uint8Array, state2: Uint8Array): Uint8Array;
/**
 * Check if two states are equal
 */
export declare function statesEqual(state1: Uint8Array, state2: Uint8Array): boolean;
/**
 * Create an empty CRDT state
 */
export declare function createEmptyState(): Uint8Array;
/**
 * Compute the diff between two states
 * @param baseState - The base state
 * @param targetState - The target state
 * @returns The updates needed to go from base to target
 */
export declare function computeStateDiff(baseState: Uint8Array, targetState: Uint8Array): Uint8Array;
//# sourceMappingURL=utils.d.ts.map