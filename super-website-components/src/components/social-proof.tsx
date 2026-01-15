"use client";

import type { WebsiteComponentProps, LogoItem, StatItem } from "../types";
import { getStyleObjectFromProps } from "../utils/styles";
import { getPresetLogos } from "../definitions";

// ============================================================================
// Logo Cloud Component
// ============================================================================

interface LogoCloudProps {
  headline?: string;
  logos?: LogoItem[];
  preset?: string;
  grayscale?: boolean;
  layout?: "inline" | "grid";
  animated?: boolean;
}

export function LogoCloudComponent({
  instance,
  siteConfig,
}: WebsiteComponentProps) {
  const props = instance.props as LogoCloudProps;
  const {
    headline,
    logos = [],
    preset = "",
    grayscale = true,
    layout = "inline",
    animated = false,
  } = props;

  const customStyles = getStyleObjectFromProps(
    instance.props as Record<string, unknown>
  );

  // Use preset logos if specified and no custom logos
  const displayLogos =
    logos.length > 0 ? logos : preset ? getPresetLogos(preset) : [];

  if (displayLogos.length === 0) return null;

  const logoClasses = `h-8 md:h-10 w-auto object-contain transition-all ${
    grayscale ? "grayscale opacity-60 hover:grayscale-0 hover:opacity-100" : ""
  }`;

  return (
    <section
      className="py-12 px-4 sm:px-6 lg:px-8 overflow-hidden"
      style={customStyles}
    >
      <div className="max-w-7xl mx-auto">
        {headline && (
          <p
            className="text-center text-sm font-medium mb-8"
            style={{ color: siteConfig.theme.mutedForegroundColor }}
          >
            {headline}
          </p>
        )}

        {layout === "grid" ? (
          // Grid layout
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8 items-center justify-items-center">
            {displayLogos.map((logo, index) => (
              <LogoImage key={index} logo={logo} className={logoClasses} />
            ))}
          </div>
        ) : animated ? (
          // Animated infinite scroll
          <div className="relative">
            <div className="flex animate-scroll gap-12 md:gap-16">
              {/* Double the logos for seamless scroll */}
              {[...displayLogos, ...displayLogos].map((logo, index) => (
                <LogoImage
                  key={index}
                  logo={logo}
                  className={`${logoClasses} flex-shrink-0`}
                />
              ))}
            </div>
          </div>
        ) : (
          // Standard inline layout
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
            {displayLogos.map((logo, index) => (
              <LogoImage key={index} logo={logo} className={logoClasses} />
            ))}
          </div>
        )}
      </div>

      {/* Animation styles */}
      {animated && (
        <style
          dangerouslySetInnerHTML={{
            __html: `
          @keyframes scroll {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .animate-scroll {
            animation: scroll 20s linear infinite;
          }
          .animate-scroll:hover {
            animation-play-state: paused;
          }
        `,
          }}
        />
      )}
    </section>
  );
}

function LogoImage({
  logo,
  className,
}: {
  logo: LogoItem;
  className: string;
}) {
  const image = (
    <img src={logo.url} alt={logo.alt} className={className} loading="lazy" />
  );

  if (logo.href) {
    return (
      <a
        href={logo.href}
        target="_blank"
        rel="noopener noreferrer"
        className="block"
      >
        {image}
      </a>
    );
  }

  return image;
}

// ============================================================================
// Stats Section Component
// ============================================================================

interface StatsSectionProps {
  stats?: StatItem[];
  backgroundColor?: string;
  animated?: boolean;
}

export function StatsSectionComponent({
  instance,
  siteConfig,
}: WebsiteComponentProps) {
  const props = instance.props as StatsSectionProps;
  const { stats = [], backgroundColor, animated = true } = props;

  const customStyles = getStyleObjectFromProps(
    instance.props as Record<string, unknown>
  );

  if (stats.length === 0) return null;

  return (
    <section
      className="py-16 px-4 sm:px-6 lg:px-8"
      style={{
        backgroundColor: backgroundColor || siteConfig.theme.mutedColor,
        ...customStyles,
      }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((stat, index) => (
            <div key={index} className={animated ? "animate-fadeIn" : ""}>
              <p
                className="text-4xl md:text-5xl font-bold"
                style={{ color: siteConfig.theme.primaryColor }}
              >
                {stat.prefix}
                {stat.value}
                {stat.suffix}
              </p>
              <p
                className="mt-2 text-sm font-medium"
                style={{ color: siteConfig.theme.mutedForegroundColor }}
              >
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Animation styles */}
      {animated && (
        <style
          dangerouslySetInnerHTML={{
            __html: `
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fadeIn {
            animation: fadeIn 0.6s ease-out forwards;
          }
          .animate-fadeIn:nth-child(1) { animation-delay: 0.1s; }
          .animate-fadeIn:nth-child(2) { animation-delay: 0.2s; }
          .animate-fadeIn:nth-child(3) { animation-delay: 0.3s; }
          .animate-fadeIn:nth-child(4) { animation-delay: 0.4s; }
        `,
          }}
        />
      )}
    </section>
  );
}


