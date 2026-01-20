/**
 * API client adapter interface
 *
 * Abstracts API calls between platforms
 * - super-web: uses fetch with Next.js conventions
 * - super-desktop: uses custom apiClient with organization context
 */
export interface ApiAdapter {
    /**
     * GET request
     */
    get: <T>(path: string) => Promise<ApiResult<T>>;
    /**
     * POST request
     */
    post: <T>(path: string, body?: unknown) => Promise<ApiResult<T>>;
    /**
     * PATCH request
     */
    patch: <T>(path: string, body?: unknown) => Promise<ApiResult<T>>;
    /**
     * DELETE request
     */
    delete: <T>(path: string) => Promise<ApiResult<T>>;
}
/**
 * API result wrapper
 */
export interface ApiResult<T> {
    data?: T;
    error?: {
        message: string;
        code?: string;
        status?: number;
    };
}
/**
 * System status response from API
 */
export interface SystemStatusResponse {
    activated: boolean;
    config: unknown | null;
    entitySchemas?: string[];
}
/**
 * System load response from API
 */
export interface SystemLoadResponse<T = unknown> {
    activated: boolean;
    config: unknown | null;
    entities?: T[];
    total?: number;
}
//# sourceMappingURL=api.d.ts.map