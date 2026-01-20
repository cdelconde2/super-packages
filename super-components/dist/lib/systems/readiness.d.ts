/**
 * System readiness configuration
 * Defines which systems are ready for use vs coming soon
 */
import { type LucideIcon } from "lucide-react";
export type SystemReadiness = "ready" | "beta" | "coming_soon";
export interface SystemReadinessInfo {
    key: string;
    name: string;
    description: string;
    icon: LucideIcon;
    color: string;
    bgColor: string;
    readiness: SystemReadiness;
    href: string;
    section: string;
    features?: string[];
}
export declare const systemReadiness: SystemReadinessInfo[];
/**
 * Get systems by readiness status
 */
export declare function getSystemsByReadiness(readiness: SystemReadiness): SystemReadinessInfo[];
/**
 * Get systems by section
 */
export declare function getSystemsBySection(section: string): SystemReadinessInfo[];
/**
 * Get all ready systems
 */
export declare function getReadySystems(): SystemReadinessInfo[];
/**
 * Get all coming soon systems
 */
export declare function getComingSoonSystems(): SystemReadinessInfo[];
/**
 * Get system info by key
 */
export declare function getSystemByKey(key: string): SystemReadinessInfo | undefined;
/**
 * Check if a system is ready for use
 */
export declare function isSystemReady(key: string): boolean;
/**
 * Get unique sections with system counts
 */
export declare function getSectionSummaries(): {
    section: string;
    ready: number;
    total: number;
}[];
/**
 * Get readiness label for display
 */
export declare function getReadinessLabel(readiness: SystemReadiness): string;
/**
 * Get readiness color for display
 */
export declare function getReadinessColor(readiness: SystemReadiness): string;
//# sourceMappingURL=readiness.d.ts.map