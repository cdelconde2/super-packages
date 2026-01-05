import type { ComponentType, ComponentCategory, ComponentDefinition, LogoItem } from "./types";
/**
 * Preset logos for common integrations/partners
 * These can be used directly or as starting points
 */
export declare const PRESET_LOGOS: Record<string, LogoItem[]>;
export declare const COMPONENT_DEFINITIONS: ComponentDefinition[];
/**
 * Component categories with display info
 */
export declare const COMPONENT_CATEGORIES: {
    id: ComponentCategory;
    name: string;
    icon: string;
}[];
/**
 * Get a component definition by type
 */
export declare function getComponentDefinition(type: ComponentType): ComponentDefinition | undefined;
/**
 * Get all components in a category
 */
export declare function getComponentsByCategory(category: ComponentCategory): ComponentDefinition[];
/**
 * Generate a unique component ID
 */
export declare function generateComponentId(): string;
/**
 * Create a new component instance with default props
 */
export declare function createComponentInstance(type: ComponentType): {
    id: string;
    type: ComponentType;
    props: {
        [x: string]: unknown;
    };
    children: never[] | undefined;
};
/**
 * Check if a component type can be added as a child to a parent component
 */
export declare function canAddChildToComponent(parentType: ComponentType, childType: ComponentType): boolean;
/**
 * Get all component types that can be added as children
 */
export declare function getChildableComponentTypes(): ComponentType[];
/**
 * Get all component types that can have children
 */
export declare function getParentableComponentTypes(): ComponentType[];
/**
 * Get preset logos by preset ID
 */
export declare function getPresetLogos(presetId: string): LogoItem[];
//# sourceMappingURL=definitions.d.ts.map