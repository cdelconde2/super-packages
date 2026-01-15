"use client";

import { useState } from "react";
import type { WebsiteComponentProps, FAQItem } from "../types";
import { getStyleObjectFromProps } from "../utils/styles";
import { ChevronDown } from "lucide-react";

// ============================================================================
// FAQ Accordion Component
// ============================================================================

interface FAQAccordionProps {
  headline?: string;
  subheadline?: string;
  faqs?: FAQItem[];
}

export function FAQAccordionComponent({
  instance,
  siteConfig,
}: WebsiteComponentProps) {
  const props = instance.props as FAQAccordionProps;
  const { headline, subheadline, faqs = [] } = props;
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const customStyles = getStyleObjectFromProps(
    instance.props as Record<string, unknown>
  );

  if (faqs.length === 0) return null;

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      className="py-16 md:py-24 px-4 sm:px-6 lg:px-8"
      style={customStyles}
    >
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        {(headline || subheadline) && (
          <div className="text-center mb-12">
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

        {/* Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="rounded-lg overflow-hidden"
              style={{
                border: `1px solid ${siteConfig.theme.borderColor}`,
              }}
            >
              <button
                className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 transition-colors hover:bg-opacity-50"
                onClick={() => toggle(index)}
                style={{
                  backgroundColor:
                    openIndex === index
                      ? siteConfig.theme.mutedColor
                      : "transparent",
                }}
              >
                <span
                  className="font-medium"
                  style={{ color: siteConfig.theme.foregroundColor }}
                >
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-5 h-5 flex-shrink-0 transition-transform ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                  style={{ color: siteConfig.theme.mutedForegroundColor }}
                />
              </button>
              {openIndex === index && (
                <div
                  className="px-6 pb-4"
                  style={{ color: siteConfig.theme.mutedForegroundColor }}
                >
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


