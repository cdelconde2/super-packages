"use client";

import type { WebsiteComponentProps, CTAButton } from "../types";
import { getStyleObjectFromProps } from "../utils/styles";

// ============================================================================
// CTA Banner Component
// ============================================================================

interface CTABannerProps {
  headline?: string;
  subheadline?: string;
  primaryCta?: CTAButton;
  backgroundColor?: string;
}

export function CTABannerComponent({
  instance,
  siteConfig,
}: WebsiteComponentProps) {
  const props = instance.props as CTABannerProps;
  const { headline, subheadline, primaryCta, backgroundColor } = props;

  const customStyles = getStyleObjectFromProps(
    instance.props as Record<string, unknown>
  );

  return (
    <section
      className="py-16 md:py-20 px-4 sm:px-6 lg:px-8"
      style={{
        backgroundColor: backgroundColor || siteConfig.theme.primaryColor,
        ...customStyles,
      }}
    >
      <div className="max-w-4xl mx-auto text-center">
        {headline && (
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            {headline}
          </h2>
        )}
        {subheadline && (
          <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
            {subheadline}
          </p>
        )}
        {primaryCta?.text && primaryCta?.url && (
          <a
            href={primaryCta.url}
            className="inline-flex items-center justify-center px-8 py-4 text-lg font-medium rounded-lg transition-all hover:opacity-90 shadow-lg"
            style={{
              backgroundColor: "#ffffff",
              color: backgroundColor || siteConfig.theme.primaryColor,
            }}
          >
            {primaryCta.text}
          </a>
        )}
      </div>
    </section>
  );
}

// ============================================================================
// CTA Centered Component
// ============================================================================

interface CTACenteredProps {
  headline?: string;
  description?: string;
  primaryCta?: CTAButton;
  secondaryCta?: CTAButton;
}

export function CTACenteredComponent({
  instance,
  siteConfig,
}: WebsiteComponentProps) {
  const props = instance.props as CTACenteredProps;
  const { headline, description, primaryCta, secondaryCta } = props;

  const customStyles = getStyleObjectFromProps(
    instance.props as Record<string, unknown>
  );

  return (
    <section
      className="py-16 md:py-24 px-4 sm:px-6 lg:px-8"
      style={customStyles}
    >
      <div className="max-w-3xl mx-auto text-center">
        {headline && (
          <h2
            className="text-3xl md:text-4xl font-bold mb-4"
            style={{ color: siteConfig.theme.foregroundColor }}
          >
            {headline}
          </h2>
        )}
        {description && (
          <p
            className="text-lg mb-8 max-w-2xl mx-auto"
            style={{ color: siteConfig.theme.mutedForegroundColor }}
          >
            {description}
          </p>
        )}
        {(primaryCta?.text || secondaryCta?.text) && (
          <div className="flex flex-wrap items-center justify-center gap-4">
            {primaryCta?.text && primaryCta?.url && (
              <a
                href={primaryCta.url}
                className="inline-flex items-center justify-center px-8 py-4 text-lg font-medium text-white rounded-lg transition-all hover:opacity-90"
                style={{ backgroundColor: siteConfig.theme.primaryColor }}
              >
                {primaryCta.text}
              </a>
            )}
            {secondaryCta?.text && secondaryCta?.url && (
              <a
                href={secondaryCta.url}
                className="inline-flex items-center justify-center px-8 py-4 text-lg font-medium rounded-lg transition-all"
                style={{
                  color: siteConfig.theme.foregroundColor,
                  backgroundColor: siteConfig.theme.mutedColor,
                  border: `1px solid ${siteConfig.theme.borderColor}`,
                }}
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


