"use client";

import type { WebsiteComponentProps, TestimonialItem } from "../types";
import { getStyleObjectFromProps } from "../utils/styles";
import { Star } from "lucide-react";

// ============================================================================
// Testimonials Component
// ============================================================================

interface TestimonialsProps {
  headline?: string;
  layout?: "grid" | "carousel";
  testimonials?: TestimonialItem[];
}

export function TestimonialsComponent({
  instance,
  siteConfig,
}: WebsiteComponentProps) {
  const props = instance.props as TestimonialsProps;
  const { headline, layout = "grid", testimonials = [] } = props;

  const customStyles = getStyleObjectFromProps(
    instance.props as Record<string, unknown>
  );

  if (testimonials.length === 0) return null;

  return (
    <section
      className="py-16 md:py-24 px-4 sm:px-6 lg:px-8"
      style={{
        backgroundColor: siteConfig.theme.mutedColor,
        ...customStyles,
      }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        {headline && (
          <h2
            className="text-3xl md:text-4xl font-bold text-center mb-16"
            style={{ color: siteConfig.theme.foregroundColor }}
          >
            {headline}
          </h2>
        )}

        {layout === "carousel" ? (
          // Carousel Layout
          <div className="relative overflow-hidden">
            <div className="flex gap-6 animate-carousel">
              {[...testimonials, ...testimonials].map((testimonial, index) => (
                <TestimonialCard
                  key={index}
                  testimonial={testimonial}
                  siteConfig={siteConfig}
                  className="flex-shrink-0 w-[350px]"
                />
              ))}
            </div>
            <style
              dangerouslySetInnerHTML={{
                __html: `
              @keyframes carousel {
                0% { transform: translateX(0); }
                100% { transform: translateX(-50%); }
              }
              .animate-carousel {
                animation: carousel 30s linear infinite;
              }
              .animate-carousel:hover {
                animation-play-state: paused;
              }
            `,
              }}
            />
          </div>
        ) : (
          // Grid Layout
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard
                key={index}
                testimonial={testimonial}
                siteConfig={siteConfig}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function TestimonialCard({
  testimonial,
  siteConfig,
  className = "",
}: {
  testimonial: TestimonialItem;
  siteConfig: WebsiteComponentProps["siteConfig"];
  className?: string;
}) {
  return (
    <div
      className={`p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow ${className}`}
      style={{
        backgroundColor: siteConfig.theme.backgroundColor,
        border: `1px solid ${siteConfig.theme.borderColor}`,
      }}
    >
      {/* Rating */}
      {testimonial.rating && (
        <div className="flex gap-1 mb-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className="w-4 h-4"
              style={{
                color:
                  i < testimonial.rating!
                    ? "#FBBF24"
                    : siteConfig.theme.mutedForegroundColor,
                fill: i < testimonial.rating! ? "#FBBF24" : "transparent",
              }}
            />
          ))}
        </div>
      )}

      {/* Quote */}
      <p
        className="text-lg mb-6 italic"
        style={{ color: siteConfig.theme.foregroundColor }}
      >
        &ldquo;{testimonial.quote}&rdquo;
      </p>

      {/* Author */}
      <div className="flex items-center gap-4">
        {testimonial.avatar ? (
          <img
            src={testimonial.avatar}
            alt={testimonial.author}
            className="w-12 h-12 rounded-full object-cover"
          />
        ) : (
          <div
            className="w-12 h-12 rounded-full flex items-center justify-center text-white font-medium"
            style={{ backgroundColor: siteConfig.theme.primaryColor }}
          >
            {testimonial.author.charAt(0)}
          </div>
        )}
        <div>
          <p
            className="font-semibold"
            style={{ color: siteConfig.theme.foregroundColor }}
          >
            {testimonial.author}
          </p>
          {(testimonial.role || testimonial.company) && (
            <p
              className="text-sm"
              style={{ color: siteConfig.theme.mutedForegroundColor }}
            >
              {[testimonial.role, testimonial.company]
                .filter(Boolean)
                .join(", ")}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}


