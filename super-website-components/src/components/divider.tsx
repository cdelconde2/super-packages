"use client";

import type { WebsiteComponentProps } from "../types";

// ============================================================================
// Divider Component
// ============================================================================

interface DividerProps {
  style?: "solid" | "dashed" | "dotted";
  width?: "full" | "3/4" | "1/2" | "1/4";
}

const widthMap: Record<string, string> = {
  full: "100%",
  "3/4": "75%",
  "1/2": "50%",
  "1/4": "25%",
};

export function DividerComponent({
  instance,
  siteConfig,
}: WebsiteComponentProps) {
  const props = instance.props as DividerProps;
  const { style = "solid", width = "full" } = props;

  return (
    <div className="py-4 px-4 sm:px-6 lg:px-8">
      <hr
        className="mx-auto"
        style={{
          width: widthMap[width] || widthMap.full,
          borderStyle: style,
          borderColor: siteConfig.theme.borderColor,
          borderWidth: "1px 0 0 0",
        }}
      />
    </div>
  );
}


