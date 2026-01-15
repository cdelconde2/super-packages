"use client";

import type { WebsiteComponentProps } from "../types";

// ============================================================================
// Spacer Component
// ============================================================================

interface SpacerProps {
  height?: "sm" | "md" | "lg" | "xl";
}

const heightMap: Record<string, string> = {
  sm: "24px",
  md: "48px",
  lg: "96px",
  xl: "128px",
};

export function SpacerComponent({ instance }: WebsiteComponentProps) {
  const props = instance.props as SpacerProps;
  const { height = "md" } = props;

  return (
    <div
      className="w-full"
      style={{ height: heightMap[height] || heightMap.md }}
      aria-hidden="true"
    />
  );
}


