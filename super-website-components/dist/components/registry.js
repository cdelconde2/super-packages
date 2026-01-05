"use client";
import { jsxs as _jsxs, jsx as _jsx } from "react/jsx-runtime";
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
export const componentRegistry = {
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
export function renderComponent(instance, siteConfig) {
    const Component = componentRegistry[instance.type];
    if (!Component) {
        // In development, show a warning for unknown components
        if (process.env.NODE_ENV === "development") {
            return (_jsxs("div", { className: "p-4 border-2 border-dashed border-orange-400 bg-orange-50 text-orange-800 rounded-lg my-4", children: [_jsxs("p", { className: "font-medium", children: ["Unknown component type: ", instance.type] }), _jsx("pre", { className: "text-xs mt-2 overflow-auto", children: JSON.stringify(instance.props, null, 2) })] }, instance.id));
        }
        // In production, skip unknown components silently
        return null;
    }
    return (_jsx(Component, { instance: instance, siteConfig: siteConfig }, instance.id));
}
/**
 * Render an array of component instances
 */
export function renderComponents(instances, siteConfig) {
    return instances.map((instance) => renderComponent(instance, siteConfig));
}
/**
 * Helper to extract typed props from an instance
 */
export function getProps(instance) {
    return instance.props;
}
/**
 * Get a component from the registry by type
 */
export function getComponent(type) {
    return componentRegistry[type];
}
/**
 * Check if a component type exists in the registry
 */
export function hasComponent(type) {
    return type in componentRegistry;
}
//# sourceMappingURL=registry.js.map