// ============================================================================
// Style Utilities
// ============================================================================
// Provides utilities for parsing and applying component styles.

import type { PropSchema, StyleGroup, StyleMappings } from "../types";

// ============================================================================
// Style Value Mappings
// ============================================================================

export const STYLE_MAPPINGS: StyleMappings = {
  padding: {
    none: "0",
    sm: "0.5rem",
    md: "1rem",
    lg: "1.5rem",
    xl: "2rem",
  },
  margin: {
    none: "0",
    sm: "0.5rem",
    md: "1rem",
    lg: "1.5rem",
    xl: "2rem",
  },
  shadow: {
    none: "none",
    sm: "0 1px 2px 0 rgb(0 0 0 / 0.05)",
    md: "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",
    lg: "0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)",
    xl: "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)",
  },
  borderRadius: {
    none: "0",
    sm: "0.25rem",
    md: "0.5rem",
    lg: "0.75rem",
    xl: "1rem",
    full: "9999px",
  },
  width: {
    full: "100%",
    "3/4": "75%",
    "2/3": "66.666667%",
    "1/2": "50%",
    "1/3": "33.333333%",
    "1/4": "25%",
  },
};

// ============================================================================
// Style Schema
// ============================================================================

/**
 * Style schema for component styling overrides
 * These properties are stored as flat props with style_ prefix
 */
export const STYLE_SCHEMA: PropSchema[] = [
  // Colors
  {
    key: "style_backgroundColor",
    label: "Background Color",
    type: "color",
    description: "Override the theme background color",
  },
  {
    key: "style_textColor",
    label: "Text Color",
    type: "color",
    description: "Override the theme text color",
  },
  // Border
  {
    key: "style_borderWidth",
    label: "Border Width",
    type: "select",
    options: [
      { value: "", label: "None" },
      { value: "1", label: "1px" },
      { value: "2", label: "2px" },
      { value: "4", label: "4px" },
    ],
  },
  {
    key: "style_borderColor",
    label: "Border Color",
    type: "color",
    description: "Border color",
  },
  {
    key: "style_borderRadius",
    label: "Border Radius",
    type: "select",
    options: [
      { value: "", label: "Default" },
      { value: "none", label: "None" },
      { value: "sm", label: "Small" },
      { value: "md", label: "Medium" },
      { value: "lg", label: "Large" },
      { value: "xl", label: "Extra Large" },
      { value: "full", label: "Full" },
    ],
  },
  // Spacing
  {
    key: "style_padding",
    label: "Padding",
    type: "select",
    options: [
      { value: "", label: "Default" },
      { value: "none", label: "None" },
      { value: "sm", label: "Small" },
      { value: "md", label: "Medium" },
      { value: "lg", label: "Large" },
      { value: "xl", label: "Extra Large" },
    ],
  },
  {
    key: "style_margin",
    label: "Margin",
    type: "select",
    options: [
      { value: "", label: "Default" },
      { value: "none", label: "None" },
      { value: "sm", label: "Small" },
      { value: "md", label: "Medium" },
      { value: "lg", label: "Large" },
      { value: "xl", label: "Extra Large" },
    ],
  },
  // Effects
  {
    key: "style_shadow",
    label: "Shadow",
    type: "select",
    options: [
      { value: "", label: "Default" },
      { value: "none", label: "None" },
      { value: "sm", label: "Small" },
      { value: "md", label: "Medium" },
      { value: "lg", label: "Large" },
      { value: "xl", label: "Extra Large" },
    ],
  },
  {
    key: "style_opacity",
    label: "Opacity",
    type: "select",
    options: [
      { value: "", label: "100%" },
      { value: "75", label: "75%" },
      { value: "50", label: "50%" },
      { value: "25", label: "25%" },
    ],
  },
  // Layout
  {
    key: "style_position",
    label: "Position",
    type: "select",
    options: [
      { value: "", label: "Default" },
      { value: "relative", label: "Relative" },
      { value: "sticky", label: "Sticky" },
    ],
  },
  {
    key: "style_width",
    label: "Width",
    type: "select",
    options: [
      { value: "", label: "Auto" },
      { value: "full", label: "Full Width" },
      { value: "3/4", label: "75%" },
      { value: "2/3", label: "66%" },
      { value: "1/2", label: "50%" },
      { value: "1/3", label: "33%" },
      { value: "1/4", label: "25%" },
    ],
  },
  {
    key: "style_zIndex",
    label: "Z-Index",
    type: "select",
    options: [
      { value: "", label: "Auto" },
      { value: "10", label: "10" },
      { value: "20", label: "20" },
      { value: "30", label: "30" },
      { value: "40", label: "40" },
      { value: "50", label: "50" },
    ],
  },
];

/**
 * Style groups for organizing in the inspector
 */
export const STYLE_GROUPS: StyleGroup[] = [
  {
    id: "colors",
    label: "Colors",
    keys: ["style_backgroundColor", "style_textColor"],
  },
  {
    id: "border",
    label: "Border",
    keys: ["style_borderWidth", "style_borderColor", "style_borderRadius"],
  },
  { id: "spacing", label: "Spacing", keys: ["style_padding", "style_margin"] },
  { id: "effects", label: "Effects", keys: ["style_shadow", "style_opacity"] },
  {
    id: "layout",
    label: "Layout",
    keys: ["style_position", "style_width", "style_zIndex"],
  },
];

// ============================================================================
// Style Utility Functions
// ============================================================================

/**
 * Convert style props to inline CSS string
 * @param props Component props containing style_* properties
 * @returns CSS string for inline styles
 */
export function getStyleFromProps(props: Record<string, unknown>): string {
  const styles: string[] = [];

  // Colors
  if (props.style_backgroundColor) {
    styles.push(`background-color: ${props.style_backgroundColor}`);
  }
  if (props.style_textColor) {
    styles.push(`color: ${props.style_textColor}`);
  }

  // Border
  if (props.style_borderWidth) {
    styles.push(`border-width: ${props.style_borderWidth}px`);
    styles.push(`border-style: solid`);
  }
  if (props.style_borderColor) {
    styles.push(`border-color: ${props.style_borderColor}`);
  }
  if (
    props.style_borderRadius &&
    STYLE_MAPPINGS.borderRadius[props.style_borderRadius as string]
  ) {
    styles.push(
      `border-radius: ${STYLE_MAPPINGS.borderRadius[props.style_borderRadius as string]}`
    );
  }

  // Spacing
  if (
    props.style_padding &&
    STYLE_MAPPINGS.padding[props.style_padding as string]
  ) {
    styles.push(
      `padding: ${STYLE_MAPPINGS.padding[props.style_padding as string]}`
    );
  }
  if (
    props.style_margin &&
    STYLE_MAPPINGS.margin[props.style_margin as string]
  ) {
    styles.push(
      `margin: ${STYLE_MAPPINGS.margin[props.style_margin as string]}`
    );
  }

  // Effects
  if (
    props.style_shadow &&
    STYLE_MAPPINGS.shadow[props.style_shadow as string]
  ) {
    styles.push(
      `box-shadow: ${STYLE_MAPPINGS.shadow[props.style_shadow as string]}`
    );
  }
  if (props.style_opacity) {
    styles.push(`opacity: ${Number(props.style_opacity) / 100}`);
  }

  // Layout
  if (props.style_position) {
    styles.push(`position: ${props.style_position}`);
  }
  if (props.style_width && STYLE_MAPPINGS.width[props.style_width as string]) {
    styles.push(
      `width: ${STYLE_MAPPINGS.width[props.style_width as string]}`
    );
  }
  if (props.style_zIndex) {
    styles.push(`z-index: ${props.style_zIndex}`);
  }

  return styles.join("; ");
}

/**
 * Convert style props to React style object
 * @param props Component props containing style_* properties
 * @returns React CSSProperties object
 */
export function getStyleObjectFromProps(
  props: Record<string, unknown>
): React.CSSProperties {
  const styles: React.CSSProperties = {};

  // Colors
  if (props.style_backgroundColor) {
    styles.backgroundColor = props.style_backgroundColor as string;
  }
  if (props.style_textColor) {
    styles.color = props.style_textColor as string;
  }

  // Border
  if (props.style_borderWidth) {
    styles.borderWidth = `${props.style_borderWidth}px`;
    styles.borderStyle = "solid";
  }
  if (props.style_borderColor) {
    styles.borderColor = props.style_borderColor as string;
  }
  if (
    props.style_borderRadius &&
    STYLE_MAPPINGS.borderRadius[props.style_borderRadius as string]
  ) {
    styles.borderRadius =
      STYLE_MAPPINGS.borderRadius[props.style_borderRadius as string];
  }

  // Spacing
  if (
    props.style_padding &&
    STYLE_MAPPINGS.padding[props.style_padding as string]
  ) {
    styles.padding = STYLE_MAPPINGS.padding[props.style_padding as string];
  }
  if (
    props.style_margin &&
    STYLE_MAPPINGS.margin[props.style_margin as string]
  ) {
    styles.margin = STYLE_MAPPINGS.margin[props.style_margin as string];
  }

  // Effects
  if (
    props.style_shadow &&
    STYLE_MAPPINGS.shadow[props.style_shadow as string]
  ) {
    styles.boxShadow = STYLE_MAPPINGS.shadow[props.style_shadow as string];
  }
  if (props.style_opacity) {
    styles.opacity = Number(props.style_opacity) / 100;
  }

  // Layout
  if (props.style_position) {
    styles.position = props.style_position as React.CSSProperties["position"];
  }
  if (props.style_width && STYLE_MAPPINGS.width[props.style_width as string]) {
    styles.width = STYLE_MAPPINGS.width[props.style_width as string];
  }
  if (props.style_zIndex) {
    styles.zIndex = Number(props.style_zIndex);
  }

  return styles;
}

/**
 * Check if a prop key is a style prop
 */
export function isStyleProp(key: string): boolean {
  return key.startsWith("style_");
}

/**
 * Get style prop schema by key
 */
export function getStylePropSchema(key: string): PropSchema | undefined {
  return STYLE_SCHEMA.find((s) => s.key === key);
}

// ============================================================================
// Theme Helpers
// ============================================================================

/**
 * Check if a background color represents a dark theme
 */
export function isDarkBackground(backgroundColor: string): boolean {
  if (!backgroundColor) return false;
  return (
    backgroundColor === "#0f172a" ||
    backgroundColor === "#1e1b4b" ||
    backgroundColor.startsWith("#0") ||
    backgroundColor.startsWith("#1")
  );
}

/**
 * Get contrasting text color for a background
 */
export function getContrastColor(backgroundColor: string): string {
  return isDarkBackground(backgroundColor) ? "#f8fafc" : "#0f172a";
}

/**
 * Get muted foreground color based on theme
 */
export function getMutedForegroundColor(backgroundColor: string): string {
  return isDarkBackground(backgroundColor) ? "#94a3b8" : "#64748b";
}

/**
 * Get muted background color based on theme
 */
export function getMutedBackgroundColor(backgroundColor: string): string {
  return isDarkBackground(backgroundColor) ? "#1e293b" : "#f1f5f9";
}

/**
 * Get border color based on theme
 */
export function getBorderColor(backgroundColor: string): string {
  return isDarkBackground(backgroundColor) ? "#334155" : "#e2e8f0";
}


