import type React from "react";
import type { ComponentInstance, SiteConfig, WebsiteComponentProps } from "../types";
/**
 * Map of component type strings to their React components
 */
export declare const componentRegistry: Record<string, React.ComponentType<WebsiteComponentProps>>;
/**
 * Render a single component instance
 */
export declare function renderComponent(instance: ComponentInstance, siteConfig: SiteConfig): React.ReactNode;
/**
 * Render an array of component instances
 */
export declare function renderComponents(instances: ComponentInstance[], siteConfig: SiteConfig): React.ReactNode[];
/**
 * Helper to extract typed props from an instance
 */
export declare function getProps<T>(instance: ComponentInstance): T;
/**
 * Get a component from the registry by type
 */
export declare function getComponent(type: string): React.ComponentType<WebsiteComponentProps> | undefined;
/**
 * Check if a component type exists in the registry
 */
export declare function hasComponent(type: string): boolean;
//# sourceMappingURL=registry.d.ts.map