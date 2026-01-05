import { type LucideIcon } from "lucide-react";
/**
 * Icon registry mapping icon names to Lucide components
 */
export declare const iconRegistry: Record<string, LucideIcon>;
/**
 * Get an icon component by name
 */
export declare function getIcon(name: string): LucideIcon | null;
/**
 * Get all available icon names
 */
export declare function getIconNames(): string[];
/**
 * Icon categories for organization in the UI
 */
export declare const iconCategories: {
    id: string;
    label: string;
    icons: string[];
}[];
/**
 * Default icon to use when specified icon is not found
 */
export declare const DEFAULT_ICON: import("react").ForwardRefExoticComponent<Omit<import("lucide-react").LucideProps, "ref"> & import("react").RefAttributes<SVGSVGElement>>;
//# sourceMappingURL=icons.d.ts.map