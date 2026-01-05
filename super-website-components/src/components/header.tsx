"use client";

import type { WebsiteComponentProps, CTAButton, NavItem } from "../types";
import { getStyleObjectFromProps } from "../utils/styles";

// ============================================================================
// Header Simple Component
// ============================================================================

interface HeaderSimpleProps {
  logoUrl?: string;
  siteName?: string;
  navItems?: NavItem[];
  ctaButton?: CTAButton;
  sticky?: boolean;
}

export function HeaderSimpleComponent({
  instance,
  siteConfig,
}: WebsiteComponentProps) {
  const props = instance.props as HeaderSimpleProps;
  const {
    logoUrl,
    siteName = siteConfig.branding.siteName,
    ctaButton,
    sticky = true,
  } = props;

  // Use navigation from siteConfig
  const navItems = siteConfig.navigation || [];

  const customStyles = getStyleObjectFromProps(
    instance.props as Record<string, unknown>
  );

  return (
    <header
      className={`py-4 px-4 sm:px-6 lg:px-8 ${sticky ? "sticky top-0 z-50" : ""}`}
      style={{
        backgroundColor: siteConfig.theme.backgroundColor,
        borderBottom: `1px solid ${siteConfig.theme.borderColor}`,
        ...customStyles,
      }}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo / Site Name */}
        <a href="/" className="flex items-center gap-3">
          {logoUrl ? (
            <img src={logoUrl} alt={siteName} className="h-8 w-auto" />
          ) : (
            <span
              className="text-xl font-bold"
              style={{ color: siteConfig.theme.foregroundColor }}
            >
              {siteName}
            </span>
          )}
        </a>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.path}
              className="text-sm font-medium transition-colors hover:opacity-80"
              style={{ color: siteConfig.theme.mutedForegroundColor }}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* CTA Button */}
        {ctaButton?.text && ctaButton?.url && (
          <a
            href={ctaButton.url}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-white rounded-lg transition-all hover:opacity-90"
            style={{ backgroundColor: siteConfig.theme.primaryColor }}
          >
            {ctaButton.text}
          </a>
        )}

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 rounded-lg transition-colors"
          style={{ color: siteConfig.theme.foregroundColor }}
        >
          <svg
            className="w-6 h-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
      </div>
    </header>
  );
}

