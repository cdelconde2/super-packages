// ============================================================================
// Website Component Types
// ============================================================================
// Shared types for the website builder system.
// Used by both super-web (builder) and super-host (renderer).

/**
 * Component types available in the website builder.
 * These must match the component registry.
 */
export type ComponentType =
  // Layout components
  | "header-simple"
  | "footer-simple"
  // Section components
  | "hero-centered"
  | "hero-split"
  | "features-grid"
  | "features-list"
  | "cta-banner"
  | "cta-centered"
  | "text-content"
  | "image-block"
  | "image-text"
  | "testimonials"
  | "pricing-table"
  | "faq-accordion"
  | "contact-form"
  | "logo-cloud"
  | "stats-section"
  // Layout helpers
  | "spacer"
  | "divider";

/**
 * A component instance represents a configured component on a page.
 * The `type` maps to a React component in the registry.
 * The `props` contain all configurable properties for that component.
 */
export interface ComponentInstance {
  id: string;
  type: ComponentType;
  props: Record<string, unknown>;
  children?: ComponentInstance[];
}

/**
 * Component category for organization in the component library
 */
export type ComponentCategory =
  | "layout"
  | "hero"
  | "features"
  | "cta"
  | "content"
  | "social-proof"
  | "conversion";

/**
 * Schema for component props - used to generate the inspector UI
 */
export interface PropSchema {
  key: string;
  label: string;
  type:
    | "text"
    | "textarea"
    | "color"
    | "image"
    | "select"
    | "boolean"
    | "number"
    | "url"
    | "array"
    | "icon";
  description?: string;
  required?: boolean;
  defaultValue?: unknown;
  options?: { value: string; label: string }[];
  arrayItemSchema?: PropSchema[]; // For array type props
}

/**
 * Component definition with metadata for the builder UI
 */
export interface ComponentDefinition {
  type: ComponentType;
  name: string;
  description: string;
  category: ComponentCategory;
  icon: string;
  defaultProps: Record<string, unknown>;
  propsSchema: PropSchema[];
  /** Whether this component can contain child components */
  canHaveChildren: boolean;
  /** Whether this component can be nested as a child inside another component */
  canBeChild: boolean;
}

/**
 * Navigation item for site navigation
 */
export interface NavItem {
  id: string;
  label: string;
  path: string;
  children?: NavItem[];
}

/**
 * Theme configuration for a website
 */
export interface ThemeConfig {
  primaryColor: string;
  secondaryColor: string;
  accentColor?: string;
  backgroundColor: string;
  foregroundColor: string;
  mutedColor?: string;
  mutedForegroundColor?: string;
  borderColor?: string;
  fontFamily: string;
  borderRadius: string;
}

/**
 * Branding configuration for a website
 */
export interface BrandingConfig {
  logoUrl?: string;
  faviconUrl?: string;
  siteName: string;
}

/**
 * SEO configuration for a website
 */
export interface SEOConfig {
  defaultTitle: string;
  defaultDescription?: string;
  ogImage?: string;
}

/**
 * Site configuration stored in website.data
 */
export interface SiteConfig {
  template?: string;
  themeId?: string;
  theme: ThemeConfig;
  branding: BrandingConfig;
  seo: SEOConfig;
  header?: ComponentInstance;
  footer?: ComponentInstance;
  navigation: NavItem[];
  analyticsProfileId?: string;
  scripts?: string[];
}

/**
 * Page configuration stored in page.data
 */
export interface PageConfig {
  route: string;
  title: string;
  description?: string;
  components: ComponentInstance[];
  isHomePage?: boolean;
  isPublished?: boolean;
  order?: number;
}

/**
 * Page definition for a published website
 */
export interface WebsitePage {
  path: string;
  title: string;
  meta?: {
    description?: string;
    ogImage?: string;
  };
  components: ComponentInstance[];
}

/**
 * Published website data structure
 */
export interface PublishedWebsite {
  id: string;
  short_code: string;
  custom_slug: string | null;
  custom_domain: string | null;
  org_schema: string;
  entity_id: string;
  site_config: SiteConfig;
  pages: WebsitePage[];
  asset_base_url: string | null;
  version: number;
  published_at: string;
  updated_at: string;
  is_active: boolean;
}

// ============================================================================
// Component Props Types
// ============================================================================

/**
 * Base props that all website components receive
 */
export interface WebsiteComponentProps {
  instance: ComponentInstance;
  siteConfig: SiteConfig;
}

/**
 * CTA Button configuration
 */
export interface CTAButton {
  text: string;
  url: string;
}

/**
 * Feature item for features grid/list
 */
export interface FeatureItem {
  icon?: string;
  iconUrl?: string; // Support image icons
  title: string;
  description: string;
}

/**
 * Feature list item with image
 */
export interface FeatureListItem {
  headline: string;
  description: string;
  image?: string;
  bullets?: string[];
}

/**
 * Logo item for logo cloud
 */
export interface LogoItem {
  url: string;
  alt: string;
  href?: string;
}

/**
 * Stat item for stats section
 */
export interface StatItem {
  value: string;
  label: string;
  prefix?: string;
  suffix?: string;
}

/**
 * Testimonial item
 */
export interface TestimonialItem {
  quote: string;
  author: string;
  role?: string;
  avatar?: string;
  company?: string;
  rating?: number;
}

/**
 * Pricing plan configuration
 */
export interface PricingPlan {
  name: string;
  price: string;
  period?: string;
  description?: string;
  features?: string[];
  cta?: CTAButton;
  highlighted?: boolean;
  badge?: string;
}

/**
 * FAQ item
 */
export interface FAQItem {
  question: string;
  answer: string;
}

/**
 * Social link configuration
 */
export interface SocialLink {
  platform: string;
  url: string;
  icon?: string;
}

/**
 * Footer link configuration
 */
export interface FooterLink {
  label: string;
  url: string;
}

/**
 * Footer link group
 */
export interface FooterLinkGroup {
  title: string;
  links: FooterLink[];
}

// ============================================================================
// Style Types
// ============================================================================

/**
 * Style groups for organizing in the inspector
 */
export interface StyleGroup {
  id: string;
  label: string;
  keys: string[];
}

/**
 * Style property value mappings
 */
export interface StyleMappings {
  padding: Record<string, string>;
  margin: Record<string, string>;
  shadow: Record<string, string>;
  borderRadius: Record<string, string>;
  width: Record<string, string>;
}


