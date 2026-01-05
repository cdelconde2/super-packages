import type { PropSchema, StyleGroup, StyleMappings } from "../types";
export declare const STYLE_MAPPINGS: StyleMappings;
/**
 * Style schema for component styling overrides
 * These properties are stored as flat props with style_ prefix
 */
export declare const STYLE_SCHEMA: PropSchema[];
/**
 * Style groups for organizing in the inspector
 */
export declare const STYLE_GROUPS: StyleGroup[];
/**
 * Convert style props to inline CSS string
 * @param props Component props containing style_* properties
 * @returns CSS string for inline styles
 */
export declare function getStyleFromProps(props: Record<string, unknown>): string;
/**
 * Convert style props to React style object
 * @param props Component props containing style_* properties
 * @returns React CSSProperties object
 */
export declare function getStyleObjectFromProps(props: Record<string, unknown>): React.CSSProperties;
/**
 * Check if a prop key is a style prop
 */
export declare function isStyleProp(key: string): boolean;
/**
 * Get style prop schema by key
 */
export declare function getStylePropSchema(key: string): PropSchema | undefined;
/**
 * Check if a background color represents a dark theme
 */
export declare function isDarkBackground(backgroundColor: string): boolean;
/**
 * Get contrasting text color for a background
 */
export declare function getContrastColor(backgroundColor: string): string;
/**
 * Get muted foreground color based on theme
 */
export declare function getMutedForegroundColor(backgroundColor: string): string;
/**
 * Get muted background color based on theme
 */
export declare function getMutedBackgroundColor(backgroundColor: string): string;
/**
 * Get border color based on theme
 */
export declare function getBorderColor(backgroundColor: string): string;
//# sourceMappingURL=styles.d.ts.map