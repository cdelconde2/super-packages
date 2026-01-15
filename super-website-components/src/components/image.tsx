"use client";

import type { WebsiteComponentProps, CTAButton } from "../types";
import { getStyleObjectFromProps } from "../utils/styles";

// ============================================================================
// Image Block Component
// ============================================================================

interface ImageBlockProps {
  image?: string;
  alt?: string;
  caption?: string;
  fullWidth?: boolean;
}

export function ImageBlockComponent({
  instance,
  siteConfig,
}: WebsiteComponentProps) {
  const props = instance.props as ImageBlockProps;
  const { image, alt = "", caption, fullWidth = false } = props;

  const customStyles = getStyleObjectFromProps(
    instance.props as Record<string, unknown>
  );

  return (
    <section
      className="py-12 px-4 sm:px-6 lg:px-8"
      style={customStyles}
    >
      <div className={fullWidth ? "w-full" : "max-w-4xl mx-auto"}>
        {image ? (
          <figure>
            <img
              src={image}
              alt={alt}
              className="w-full h-auto rounded-2xl shadow-lg"
            />
            {caption && (
              <figcaption
                className="mt-4 text-sm text-center"
                style={{ color: siteConfig.theme.mutedForegroundColor }}
              >
                {caption}
              </figcaption>
            )}
          </figure>
        ) : (
          <div
            className="w-full aspect-video rounded-2xl flex items-center justify-center"
            style={{ backgroundColor: siteConfig.theme.mutedColor }}
          >
            <span style={{ color: siteConfig.theme.mutedForegroundColor }}>
              No image selected
            </span>
          </div>
        )}
      </div>
    </section>
  );
}

// ============================================================================
// Image Text Component
// ============================================================================

interface ImageTextProps {
  image?: string;
  headline?: string;
  content?: string;
  imagePosition?: "left" | "right";
  cta?: CTAButton;
}

export function ImageTextComponent({
  instance,
  siteConfig,
}: WebsiteComponentProps) {
  const props = instance.props as ImageTextProps;
  const {
    image,
    headline,
    content,
    imagePosition = "left",
    cta,
  } = props;

  const isImageLeft = imagePosition === "left";

  const customStyles = getStyleObjectFromProps(
    instance.props as Record<string, unknown>
  );

  return (
    <section
      className="py-16 md:py-24 px-4 sm:px-6 lg:px-8"
      style={customStyles}
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className={isImageLeft ? "" : "md:order-2"}>
            {image ? (
              <img
                src={image}
                alt={headline || ""}
                className="w-full h-auto rounded-2xl shadow-lg"
              />
            ) : (
              <div
                className="w-full aspect-video rounded-2xl"
                style={{ backgroundColor: siteConfig.theme.primaryColor + "15" }}
              />
            )}
          </div>

          {/* Text */}
          <div className={isImageLeft ? "" : "md:order-1"}>
            {headline && (
              <h2
                className="text-2xl md:text-3xl font-bold mb-4"
                style={{ color: siteConfig.theme.foregroundColor }}
              >
                {headline}
              </h2>
            )}
            {content && (
              <p
                className="text-lg mb-6"
                style={{ color: siteConfig.theme.mutedForegroundColor }}
              >
                {content}
              </p>
            )}
            {cta?.text && cta?.url && (
              <a
                href={cta.url}
                className="inline-flex items-center justify-center px-6 py-3 font-medium text-white rounded-lg transition-all hover:opacity-90"
                style={{ backgroundColor: siteConfig.theme.primaryColor }}
              >
                {cta.text}
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}


