"use client";

import type { WebsiteComponentProps } from "../types";
import { getStyleObjectFromProps } from "../utils/styles";

// ============================================================================
// Text Content Component
// ============================================================================

interface TextContentProps {
  headline?: string;
  content?: string;
  alignment?: "left" | "center" | "right";
  maxWidth?: "prose" | "full";
}

export function TextContentComponent({
  instance,
  siteConfig,
}: WebsiteComponentProps) {
  const props = instance.props as TextContentProps;
  const { headline, content, alignment = "left", maxWidth = "prose" } = props;

  const customStyles = getStyleObjectFromProps(
    instance.props as Record<string, unknown>
  );

  const alignmentClasses = {
    left: "",
    center: "text-center mx-auto",
    right: "text-right ml-auto",
  }[alignment];

  const widthClass = maxWidth === "prose" ? "max-w-prose" : "max-w-7xl";

  return (
    <section
      className="py-16 px-4 sm:px-6 lg:px-8"
      style={customStyles}
    >
      <div className={`${widthClass} ${alignmentClasses} mx-auto`}>
        {headline && (
          <h2
            className="text-2xl md:text-3xl font-bold mb-6"
            style={{ color: siteConfig.theme.foregroundColor }}
          >
            {headline}
          </h2>
        )}
        {content && (
          <div
            className="prose prose-lg max-w-none"
            style={{ color: siteConfig.theme.foregroundColor }}
            dangerouslySetInnerHTML={{ __html: content }}
          />
        )}
      </div>
    </section>
  );
}


