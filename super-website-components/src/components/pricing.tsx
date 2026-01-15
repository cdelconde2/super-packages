"use client";

import type { WebsiteComponentProps, PricingPlan } from "../types";
import { getStyleObjectFromProps } from "../utils/styles";
import { Check } from "lucide-react";

// ============================================================================
// Pricing Table Component
// ============================================================================

interface PricingTableProps {
  headline?: string;
  subheadline?: string;
  showToggle?: boolean;
  plans?: PricingPlan[];
}

export function PricingTableComponent({
  instance,
  siteConfig,
}: WebsiteComponentProps) {
  const props = instance.props as PricingTableProps;
  const { headline, subheadline, plans = [] } = props;

  const customStyles = getStyleObjectFromProps(
    instance.props as Record<string, unknown>
  );

  if (plans.length === 0) return null;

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
                className="mt-4 text-lg"
                style={{ color: siteConfig.theme.mutedForegroundColor }}
              >
                {subheadline}
              </p>
            )}
          </div>
        )}

        {/* Pricing Cards */}
        <div
          className={`grid gap-8 ${
            plans.length === 3
              ? "lg:grid-cols-3"
              : "lg:grid-cols-2 max-w-4xl mx-auto"
          }`}
        >
          {plans.map((plan, index) => (
            <div
              key={index}
              className="relative rounded-2xl p-8"
              style={
                plan.highlighted
                  ? {
                      backgroundColor: siteConfig.theme.foregroundColor,
                      color: siteConfig.theme.backgroundColor,
                      boxShadow: `0 0 0 4px ${siteConfig.theme.primaryColor}40`,
                    }
                  : {
                      backgroundColor: siteConfig.theme.backgroundColor,
                      border: `1px solid ${siteConfig.theme.borderColor}`,
                    }
              }
            >
              {/* Badge */}
              {plan.badge && (
                <div
                  className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-sm font-medium text-white"
                  style={{ backgroundColor: siteConfig.theme.primaryColor }}
                >
                  {plan.badge}
                </div>
              )}

              {/* Plan Name */}
              <h3
                className="text-xl font-semibold"
                style={{
                  color: plan.highlighted
                    ? siteConfig.theme.backgroundColor
                    : siteConfig.theme.foregroundColor,
                }}
              >
                {plan.name}
              </h3>

              {/* Price */}
              <div className="mt-4 mb-6">
                <span
                  className="text-4xl font-bold"
                  style={{
                    color: plan.highlighted
                      ? siteConfig.theme.backgroundColor
                      : siteConfig.theme.foregroundColor,
                  }}
                >
                  {plan.price}
                </span>
                {plan.period && (
                  <span
                    className="text-sm ml-1"
                    style={{
                      color: plan.highlighted
                        ? siteConfig.theme.mutedForegroundColor
                        : siteConfig.theme.mutedForegroundColor,
                    }}
                  >
                    /{plan.period}
                  </span>
                )}
              </div>

              {/* Description */}
              {plan.description && (
                <p
                  className="mb-6"
                  style={{
                    color: plan.highlighted
                      ? siteConfig.theme.mutedForegroundColor
                      : siteConfig.theme.mutedForegroundColor,
                  }}
                >
                  {plan.description}
                </p>
              )}

              {/* Features */}
              {plan.features && plan.features.length > 0 && (
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-3">
                      <Check
                        className="w-5 h-5 flex-shrink-0 mt-0.5"
                        style={{
                          color: plan.highlighted
                            ? siteConfig.theme.backgroundColor
                            : siteConfig.theme.primaryColor,
                        }}
                      />
                      <span
                        style={{
                          color: plan.highlighted
                            ? siteConfig.theme.mutedForegroundColor
                            : siteConfig.theme.mutedForegroundColor,
                        }}
                      >
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              )}

              {/* CTA */}
              {plan.cta?.text && plan.cta?.url && (
                <a
                  href={plan.cta.url}
                  className="block w-full text-center py-3 px-6 rounded-lg font-medium transition-all hover:opacity-90"
                  style={
                    plan.highlighted
                      ? {
                          backgroundColor: siteConfig.theme.backgroundColor,
                          color: siteConfig.theme.foregroundColor,
                        }
                      : {
                          backgroundColor: siteConfig.theme.primaryColor,
                          color: "#ffffff",
                        }
                  }
                >
                  {plan.cta.text}
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


