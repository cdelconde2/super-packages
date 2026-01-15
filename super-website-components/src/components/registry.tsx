"use client";

import type React from "react";
import type { ComponentInstance, SiteConfig, WebsiteComponentProps } from "../types";

// Import all website components
import { HeroCenteredComponent, HeroSplitComponent } from "./hero";
import { FeaturesGridComponent, FeaturesListComponent } from "./features";
import { CTABannerComponent, CTACenteredComponent } from "./cta";
import { TestimonialsComponent } from "./testimonials";
import { PricingTableComponent } from "./pricing";
import { FAQAccordionComponent } from "./faq";
import { TextContentComponent } from "./text-block";
import { ImageBlockComponent, ImageTextComponent } from "./image";
import { SpacerComponent } from "./spacer";
import { DividerComponent } from "./divider";
import { HeaderSimpleComponent } from "./header";
import { FooterSimpleComponent } from "./footer";
import { LogoCloudComponent, StatsSectionComponent } from "./social-proof";
import { ContactFormComponent } from "./contact-form";

// ============================================================================
// Component Registry
// ============================================================================

/**
 * Map of component type strings to their React components
 */
export const componentRegistry: Record<
  string,
  React.ComponentType<WebsiteComponentProps>
> = {
  // Layout components
  "header-simple": HeaderSimpleComponent,
  "footer-simple": FooterSimpleComponent,

  // Hero sections
  "hero-centered": HeroCenteredComponent,
  "hero-split": HeroSplitComponent,

  // Features sections
  "features-grid": FeaturesGridComponent,
  "features-list": FeaturesListComponent,

  // CTA sections
  "cta-banner": CTABannerComponent,
  "cta-centered": CTACenteredComponent,

  // Content sections
  "text-content": TextContentComponent,
  "image-block": ImageBlockComponent,
  "image-text": ImageTextComponent,

  // Social proof
  testimonials: TestimonialsComponent,
  "logo-cloud": LogoCloudComponent,
  "stats-section": StatsSectionComponent,

  // Conversion
  "pricing-table": PricingTableComponent,
  "faq-accordion": FAQAccordionComponent,
  "contact-form": ContactFormComponent,

  // Layout helpers
  spacer: SpacerComponent,
  divider: DividerComponent,
};

// ============================================================================
// Render Functions
// ============================================================================

/**
 * Render a single component instance
 */
export function renderComponent(
  instance: ComponentInstance,
  siteConfig: SiteConfig
): React.ReactNode {
  const Component = componentRegistry[instance.type];

  if (!Component) {
    // In development, show a warning for unknown components
    if (process.env.NODE_ENV === "development") {
      return (
        <div
          key={instance.id}
          className="p-4 border-2 border-dashed border-orange-400 bg-orange-50 text-orange-800 rounded-lg my-4"
        >
          <p className="font-medium">Unknown component type: {instance.type}</p>
          <pre className="text-xs mt-2 overflow-auto">
            {JSON.stringify(instance.props, null, 2)}
          </pre>
        </div>
      );
    }
    // In production, skip unknown components silently
    return null;
  }

  return (
    <Component key={instance.id} instance={instance} siteConfig={siteConfig} />
  );
}

/**
 * Render an array of component instances
 */
export function renderComponents(
  instances: ComponentInstance[],
  siteConfig: SiteConfig
): React.ReactNode[] {
  return instances.map((instance) => renderComponent(instance, siteConfig));
}

/**
 * Helper to extract typed props from an instance
 */
export function getProps<T>(instance: ComponentInstance): T {
  return instance.props as T;
}

/**
 * Get a component from the registry by type
 */
export function getComponent(
  type: string
): React.ComponentType<WebsiteComponentProps> | undefined {
  return componentRegistry[type];
}

/**
 * Check if a component type exists in the registry
 */
export function hasComponent(type: string): boolean {
  return type in componentRegistry;
}


