/**
 * CRDT utility functions for encoding/decoding and merging states
 */
import * as Y from 'yjs';
/**
 * Encode a Uint8Array state to base64 string
 */
export function encodeState(state) {
    if (typeof Buffer !== 'undefined') {
        return Buffer.from(state).toString('base64');
    }
    // Browser fallback
    let binary = '';
    for (let i = 0; i < state.length; i++) {
        binary += String.fromCharCode(state[i]);
    }
    return btoa(binary);
}
/**
 * Decode a base64 string to Uint8Array state
 */
export function decodeState(base64) {
    if (typeof Buffer !== 'undefined') {
        return new Uint8Array(Buffer.from(base64, 'base64'));
    }
    // Browser fallback
    const binary = atob(base64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
        bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
}
/**
 * Merge two CRDT states and return the merged state
 * @param state1 - First encoded state
 * @param state2 - Second encoded state
 * @returns Merged encoded state
 */
export function mergeStates(state1, state2) {
    const doc = new Y.Doc();
    if (state1.length > 0) {
        Y.applyUpdate(doc, state1);
    }
    if (state2.length > 0) {
        Y.applyUpdate(doc, state2);
    }
    const merged = Y.encodeStateAsUpdate(doc);
    doc.destroy();
    return merged;
}
/**
 * Check if two states are equal
 */
export function statesEqual(state1, state2) {
    if (state1.length !== state2.length)
        return false;
    for (let i = 0; i < state1.length; i++) {
        if (state1[i] !== state2[i])
            return false;
    }
    return true;
}
/**
 * Create an empty CRDT state
 */
export function createEmptyState() {
    const doc = new Y.Doc();
    const state = Y.encodeStateAsUpdate(doc);
    doc.destroy();
    return state;
}
/**
 * Compute the diff between two states
 * @param baseState - The base state
 * @param targetState - The target state
 * @returns The updates needed to go from base to target
 */
export function computeStateDiff(baseState, targetState) {
    const baseDoc = new Y.Doc();
    const targetDoc = new Y.Doc();
    if (baseState.length > 0) {
        Y.applyUpdate(baseDoc, baseState);
    }
    if (targetState.length > 0) {
        Y.applyUpdate(targetDoc, targetState);
    }
    const baseVector = Y.encodeStateVector(baseDoc);
    const diff = Y.encodeStateAsUpdate(targetDoc, baseVector);
    baseDoc.destroy();
    targetDoc.destroy();
    return diff;
}
//# sourceMappingURL=utils.js.map