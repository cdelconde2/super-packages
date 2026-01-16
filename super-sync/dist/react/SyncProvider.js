import { jsx as _jsx } from "react/jsx-runtime";
/**
 * SyncProvider - React context provider for the sync engine
 *
 * Handles per-organization database isolation and auto-switching when
 * the organizationId changes.
 */
import * as React from 'react';
// Use React.* to ensure compatibility with React Native bundling
const { createContext, useContext, useEffect, useState, useCallback, useRef } = React;
import { SyncEngine } from '../engine/SyncEngine';
const SyncContext = createContext(null);
export function SyncProvider({ children, config, storageAdapter, autoInitialSync = true, autoSync = true, onOrgSwitched, }) {
    const [engine, setEngine] = useState(null);
    const [status, setStatus] = useState('idle');
    const [isReady, setIsReady] = useState(false);
    const [currentOrgId, setCurrentOrgId] = useState(config.organizationId);
    // Track the previous org to detect changes
    const prevOrgIdRef = useRef(config.organizationId);
    const engineRef = useRef(null);
    // Initialize engine on mount or when org changes
    useEffect(() => {
        let mounted = true;
        async function init() {
            // If org changed, close the old engine first
            if (engineRef.current && prevOrgIdRef.current !== config.organizationId) {
                setIsReady(false);
                setStatus('syncing');
                await engineRef.current.close();
                engineRef.current = null;
                setEngine(null);
            }
            prevOrgIdRef.current = config.organizationId;
            try {
                const engineConfig = {
                    ...config,
                    onSyncStatusChange: (s) => {
                        if (mounted)
                            setStatus(s);
                    },
                };
                // Use createWithAdapter for React Native (when storageAdapter is provided)
                const engineInstance = storageAdapter
                    ? await SyncEngine.createWithAdapter(engineConfig, storageAdapter)
                    : await SyncEngine.create(engineConfig);
                if (!mounted) {
                    await engineInstance.close();
                    return;
                }
                engineRef.current = engineInstance;
                setEngine(engineInstance);
                setCurrentOrgId(config.organizationId);
                // Check if initial sync needed
                const hasInitialSync = await engineInstance.hasCompletedInitialSync();
                if (!hasInitialSync && autoInitialSync) {
                    await engineInstance.initialSync();
                }
                else if (hasInitialSync && autoSync) {
                    await engineInstance.sync();
                }
                if (mounted) {
                    setIsReady(true);
                    onOrgSwitched?.(config.organizationId);
                }
            }
            catch (error) {
                console.error('Error initializing sync engine:', error);
                if (mounted)
                    setStatus('error');
            }
        }
        init();
        return () => {
            mounted = false;
            // Note: We don't close the engine here to allow reuse
            // The engine is closed when switching orgs or unmounting completely
        };
    }, [config.organizationId, config.userId, config.apiUrl]);
    // Cleanup on unmount
    useEffect(() => {
        return () => {
            if (engineRef.current) {
                engineRef.current.close();
                engineRef.current = null;
            }
        };
    }, []);
    const sync = useCallback(async () => {
        if (!engine)
            return null;
        return engine.sync();
    }, [engine]);
    const initialSync = useCallback(async () => {
        if (!engine)
            return null;
        return engine.initialSync();
    }, [engine]);
    const switchOrganization = useCallback(async (newOrgId) => {
        if (!engine) {
            throw new Error('SyncEngine not initialized');
        }
        if (newOrgId === currentOrgId) {
            return; // Already on this org
        }
        setIsReady(false);
        setStatus('syncing');
        try {
            await engine.switchOrganization(newOrgId, {
                ...config,
                organizationId: newOrgId,
            });
            setCurrentOrgId(newOrgId);
            setIsReady(true);
            onOrgSwitched?.(newOrgId);
        }
        catch (error) {
            console.error('Error switching organization:', error);
            setStatus('error');
            throw error;
        }
    }, [engine, currentOrgId, config, onOrgSwitched]);
    const value = {
        engine,
        status,
        isReady,
        organizationId: currentOrgId,
        sync,
        initialSync,
        switchOrganization,
    };
    return (_jsx(SyncContext.Provider, { value: value, children: children }));
}
/**
 * Hook to access the sync engine
 */
export function useSyncEngine() {
    const context = useContext(SyncContext);
    if (!context) {
        throw new Error('useSyncEngine must be used within a SyncProvider');
    }
    if (!context.engine) {
        throw new Error('SyncEngine is not initialized yet');
    }
    return context.engine;
}
/**
 * Hook to access sync context (safe version that doesn't throw)
 */
export function useSyncContext() {
    return useContext(SyncContext);
}
//# sourceMappingURL=SyncProvider.js.map