"use client";

import type {
  WebsiteComponentProps,
  FeatureItem,
  FeatureListItem,
} from "../types";
import { getIcon } from "../utils/icons";
import { getStyleObjectFromProps } from "../utils/styles";
import { Check } from "lucide-react";

// ============================================================================
// Features Grid Component
// ============================================================================

interface FeaturesGridProps {
  headline?: string;
  subheadline?: string;
  columns?: number | string;
  features?: FeatureItem[];
}

export function FeaturesGridComponent({
  instance,
  siteConfig,
}: WebsiteComponentProps) {
  const props = instance.props as FeaturesGridProps;
  const { headline, subheadline, columns = 3, features = [] } = props;

  const customStyles = getStyleObjectFromProps(
    instance.props as Record<string, unknown>
  );

  const colsClass =
    {
      2: "md:grid-cols-2",
      3: "md:grid-cols-3",
      4: "md:grid-cols-4",
    }[Number(columns)] || "md:grid-cols-3";

  return (
    <section
      className="py-16 md:py-24 px-4 sm:px-6 lg:px-8"
      style={customStyles}
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        {(headline || subheadline) && (
          <div className="text-center mb-16">
            {headline && (
              <h2
                className="text-3xl md:text-4xl font-bold"
                style={{ color: siteConfig.theme.foregroundColor }}
              >
                {headline}
              </h2>
            )}
            {subheadline && (
              <p
                className="mt-4 text-lg max-w-2xl mx-auto"
                style={{ color: siteConfig.theme.mutedForegroundColor }}
              >
                {subheadline}
              </p>
            )}
          </div>
        )}

        {/* Features Grid */}
        <div className={`grid gap-8 ${colsClass}`}>
          {features.map((feature, index) => {
            // Try to get the Lucide icon from our registry
            const IconComponent = feature.icon ? getIcon(feature.icon) : null;
            const hasImageIcon = !!feature.iconUrl;

            return (
              <div
                key={index}
                className="text-center p-6 rounded-2xl transition-colors"
              >
                {/* Icon */}
                <div
                  className="w-14 h-14 rounded-xl mx-auto mb-5 flex items-center justify-center overflow-hidden"
                  style={{
                    backgroundColor: siteConfig.theme.primaryColor + "15",
                  }}
                >
                  {hasImageIcon ? (
                    <img
                      src={feature.iconUrl}
                      alt={feature.title}
                      className="w-8 h-8 object-contain"
                    />
                  ) : IconComponent ? (
                    <IconComponent
                      className="w-7 h-7"
                      style={{ color: siteConfig.theme.primaryColor }}
                    />
                  ) : (
                    <span
                      className="text-2xl"
                      style={{ color: siteConfig.theme.primaryColor }}
                    >
                      ★
                    </span>
                  )}
                </div>

                {/* Content */}
                <h3
                  className="text-xl font-semibold mb-2"
                  style={{ color: siteConfig.theme.primaryColor }}
                >
                  {feature.title}
                </h3>
                <p style={{ color: siteConfig.theme.mutedForegroundColor }}>
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ============================================================================
// Features List Component
// ============================================================================

interface FeaturesListProps {
  features?: FeatureListItem[];
}

export function FeaturesListComponent({
  instance,
  siteConfig,
}: WebsiteComponentProps) {
  const props = instance.props as FeaturesListProps;
  const { features = [] } = props;

  const customStyles = getStyleObjectFromProps(
    instance.props as Record<string, unknown>
  );

  return (
    <section
      className="py-16 md:py-24 px-4 sm:px-6 lg:px-8"
      style={customStyles}
    >
      <div className="max-w-7xl mx-auto space-y-24">
        {features.map((feature, index) => {
          const isReversed = index % 2 === 1;

          return (
            <div
              key={index}
              className="grid md:grid-cols-2 gap-12 items-center"
            >
              {/* Text */}
              <div className={isReversed ? "md:order-2" : ""}>
                <h3
                  className="text-2xl md:text-3xl font-bold mb-4"
                  style={{ color: siteConfig.theme.foregroundColor }}
                >
                  {feature.headline}
                </h3>
                <p
                  className="text-lg mb-6"
                  style={{ color: siteConfig.theme.mutedForegroundColor }}
                >
                  {feature.description}
                </p>

                {/* Bullet Points */}
                {feature.bullets && feature.bullets.length > 0 && (
                  <ul className="space-y-3">
                    {feature.bullets.map((bullet, bulletIndex) => (
                      <li key={bulletIndex} className="flex items-start gap-3">
                        <Check
                          className="w-5 h-5 mt-0.5 flex-shrink-0"
                          style={{ color: siteConfig.theme.primaryColor }}
                        />
                        <span
                          style={{
                            color: siteConfig.theme.mutedForegroundColor,
                          }}
                        >
                          {bullet}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Image */}
              <div className={isReversed ? "md:order-1" : ""}>
                {feature.image ? (
                  <img
                    src={feature.image}
                    alt={feature.headline}
                    className="w-full h-auto rounded-2xl shadow-lg"
                  />
                ) : (
                  <div
                    className="w-full aspect-video rounded-2xl"
                    style={{
                      backgroundColor: siteConfig.theme.primaryColor + "15",
                    }}
                  />
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}


