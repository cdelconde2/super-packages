/**
 * Navigation adapter interface
 *
 * Abstracts navigation between Next.js and Electron/custom navigation
 * Each platform provides its own implementation
 */
export interface NavigationAdapter {
    /**
     * Navigate to a new path (adds to history)
     */
    push: (path: string) => void;
    /**
     * Replace current path (no new history entry)
     */
    replace: (path: string, options?: {
        scroll?: boolean;
    }) => void;
    /**
     * Get current URL search params
     */
    getSearchParams: () => URLSearchParams;
    /**
     * Update URL search params
     */
    setSearchParams: (params: URLSearchParams, options?: {
        replace?: boolean;
    }) => void;
}
/**
 * Options for navigation adapter implementations
 */
export interface NavigationAdapterOptions {
    /**
     * Base path for the app (e.g., '/dashboard')
     */
    basePath?: string;
}
//# sourceMappingURL=navigation.d.ts.map