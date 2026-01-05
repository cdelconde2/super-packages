"use client";

import type { WebsiteComponentProps, CTAButton } from "../types";
import { getStyleObjectFromProps } from "../utils/styles";

// ============================================================================
// Centered Hero Component
// ============================================================================

interface HeroCenteredProps {
  headline: string;
  subheadline?: string;
  primaryCta?: CTAButton;
  secondaryCta?: CTAButton;
  backgroundImage?: string;
  backgroundOverlay?: boolean;
}

export function HeroCenteredComponent({
  instance,
  siteConfig,
}: WebsiteComponentProps) {
  const props = instance.props as unknown as HeroCenteredProps;
  const {
    headline,
    subheadline,
    primaryCta,
    secondaryCta,
    backgroundImage,
    backgroundOverlay = true,
  } = props;

  const hasBackground = !!backgroundImage;
  const customStyles = getStyleObjectFromProps(
    instance.props as Record<string, unknown>
  );

  return (
    <section
      className="relative py-24 md:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden"
      style={{
        backgroundImage: backgroundImage ? `url(${backgroundImage})` : undefined,
        backgroundSize: "cover",
        backgroundPosition: "center",
        ...customStyles,
      }}
    >
      {/* Background overlay for images */}
      {hasBackground && backgroundOverlay && (
        <div className="absolute inset-0 bg-slate-900/70" />
      )}

      {/* Gradient background if no image */}
      {!hasBackground && (
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(135deg, ${siteConfig.theme.primaryColor}10 0%, transparent 50%, ${siteConfig.theme.secondaryColor || siteConfig.theme.primaryColor}10 100%)`,
          }}
        />
      )}

      <div className="relative max-w-4xl mx-auto text-center">
        <h1
          className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight"
          style={{
            color: hasBackground ? "#ffffff" : siteConfig.theme.foregroundColor,
          }}
        >
          {headline}
        </h1>

        {subheadline && (
          <p
            className="mt-6 text-xl max-w-2xl mx-auto"
            style={{
              color: hasBackground
                ? "#e2e8f0"
                : siteConfig.theme.mutedForegroundColor,
            }}
          >
            {subheadline}
          </p>
        )}

        {(primaryCta?.text || secondaryCta?.text) && (
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            {primaryCta?.text && primaryCta?.url && (
              <a
                href={primaryCta.url}
                className="inline-flex items-center justify-center px-8 py-4 text-lg font-medium text-white rounded-lg transition-all hover:opacity-90 shadow-lg"
                style={{ backgroundColor: siteConfig.theme.primaryColor }}
              >
                {primaryCta.text}
              </a>
            )}
            {secondaryCta?.text && secondaryCta?.url && (
              <a
                href={secondaryCta.url}
                className="inline-flex items-center justify-center px-8 py-4 text-lg font-medium rounded-lg transition-all"
                style={
                  hasBackground
                    ? {
                        color: "#ffffff",
                        border: "2px solid rgba(255,255,255,0.3)",
                      }
                    : {
                        color: siteConfig.theme.foregroundColor,
                        backgroundColor: siteConfig.theme.mutedColor,
                        border: `1px solid ${siteConfig.theme.borderColor}`,
                      }
                }
              >
                {secondaryCta.text}
              </a>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

// ============================================================================
// Split Hero Component
// ============================================================================

interface HeroSplitProps {
  headline: string;
  subheadline?: string;
  primaryCta?: CTAButton;
  image?: string;
  imagePosition?: "left" | "right";
}

export function HeroSplitComponent({
  instance,
  siteConfig,
}: WebsiteComponentProps) {
  const props = instance.props as unknown as HeroSplitProps;
  const { headline, subheadline, primaryCta, image, imagePosition = "right" } =
    props;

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
        <div
          className={`grid md:grid-cols-2 gap-12 items-center ${isImageLeft ? "md:flex-row-reverse" : ""}`}
        >
          {/* Text Content */}
          <div className={isImageLeft ? "md:order-2" : ""}>
            <h1
              className="text-4xl sm:text-5xl font-bold leading-tight"
              style={{ color: siteConfig.theme.foregroundColor }}
            >
              {headline}
            </h1>
            {subheadline && (
              <p
                className="mt-6 text-xl"
                style={{ color: siteConfig.theme.mutedForegroundColor }}
              >
                {subheadline}
              </p>
            )}
            {primaryCta?.text && primaryCta?.url && (
              <div className="mt-8">
                <a
                  href={primaryCta.url}
                  className="inline-flex items-center justify-center px-8 py-4 text-lg font-medium text-white rounded-lg transition-all hover:opacity-90"
                  style={{ backgroundColor: siteConfig.theme.primaryColor }}
                >
                  {primaryCta.text}
                </a>
              </div>
            )}
          </div>

          {/* Image */}
          <div className={isImageLeft ? "md:order-1" : ""}>
            {image ? (
              <img
                src={image}
                alt={headline}
                className="w-full h-auto rounded-2xl shadow-2xl"
              />
            ) : (
              <div
                className="w-full aspect-[4/3] rounded-2xl"
                style={{
                  backgroundColor: siteConfig.theme.primaryColor + "20",
                }}
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

