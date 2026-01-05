// ============================================================================
// Component Definitions
// ============================================================================
// Component schemas and metadata for the website builder.
// ============================================================================
// Preset Logos for Logo Cloud
// ============================================================================
/**
 * Preset logos for common integrations/partners
 * These can be used directly or as starting points
 */
export const PRESET_LOGOS = {
    tech: [
        {
            url: "https://cdn.simpleicons.org/google/4285F4",
            alt: "Google",
        },
        {
            url: "https://cdn.simpleicons.org/microsoft/00A4EF",
            alt: "Microsoft",
        },
        {
            url: "https://cdn.simpleicons.org/amazon/FF9900",
            alt: "Amazon",
        },
        {
            url: "https://cdn.simpleicons.org/apple/000000",
            alt: "Apple",
        },
        {
            url: "https://cdn.simpleicons.org/meta/0081FB",
            alt: "Meta",
        },
    ],
    social: [
        {
            url: "https://cdn.simpleicons.org/x/000000",
            alt: "X",
        },
        {
            url: "https://cdn.simpleicons.org/facebook/1877F2",
            alt: "Facebook",
        },
        {
            url: "https://cdn.simpleicons.org/instagram/E4405F",
            alt: "Instagram",
        },
        {
            url: "https://cdn.simpleicons.org/linkedin/0A66C2",
            alt: "LinkedIn",
        },
        {
            url: "https://cdn.simpleicons.org/tiktok/000000",
            alt: "TikTok",
        },
    ],
    integrations: [
        {
            url: "https://cdn.simpleicons.org/slack/4A154B",
            alt: "Slack",
        },
        {
            url: "https://cdn.simpleicons.org/notion/000000",
            alt: "Notion",
        },
        {
            url: "https://cdn.simpleicons.org/zapier/FF4F00",
            alt: "Zapier",
        },
        {
            url: "https://cdn.simpleicons.org/stripe/635BFF",
            alt: "Stripe",
        },
        {
            url: "https://cdn.simpleicons.org/hubspot/FF7A59",
            alt: "HubSpot",
        },
    ],
    saas: [
        {
            url: "https://cdn.simpleicons.org/salesforce/00A1E0",
            alt: "Salesforce",
        },
        {
            url: "https://cdn.simpleicons.org/shopify/7AB55C",
            alt: "Shopify",
        },
        {
            url: "https://cdn.simpleicons.org/mailchimp/FFE01B",
            alt: "Mailchimp",
        },
        {
            url: "https://cdn.simpleicons.org/intercom/6AFDEF",
            alt: "Intercom",
        },
        {
            url: "https://cdn.simpleicons.org/zendesk/03363D",
            alt: "Zendesk",
        },
    ],
};
// ============================================================================
// Component Definitions
// ============================================================================
export const COMPONENT_DEFINITIONS = [
    // ----- Layout Components -----
    {
        type: "header-simple",
        name: "Simple Header",
        description: "Clean header with logo and navigation",
        category: "layout",
        icon: "LayoutTemplate",
        canHaveChildren: false,
        canBeChild: false,
        defaultProps: {
            logoUrl: "",
            siteName: "My Site",
            navItems: [],
            ctaButton: { text: "Get Started", url: "#" },
            sticky: true,
        },
        propsSchema: [
            { key: "logoUrl", label: "Logo URL", type: "image" },
            { key: "siteName", label: "Site Name", type: "text", required: true },
            { key: "ctaButton.text", label: "CTA Button Text", type: "text" },
            { key: "ctaButton.url", label: "CTA Button URL", type: "url" },
            { key: "sticky", label: "Sticky Header", type: "boolean" },
        ],
    },
    {
        type: "footer-simple",
        name: "Simple Footer",
        description: "Basic footer with links and copyright",
        category: "layout",
        icon: "LayoutTemplate",
        canHaveChildren: false,
        canBeChild: false,
        defaultProps: {
            siteName: "My Site",
            copyright: `© ${new Date().getFullYear()} All rights reserved.`,
            links: [],
            socialLinks: [],
            showBranding: true,
        },
        propsSchema: [
            { key: "siteName", label: "Site Name", type: "text" },
            { key: "copyright", label: "Copyright Text", type: "text" },
            { key: "showBranding", label: "Show Branding", type: "boolean" },
        ],
    },
    // ----- Hero Sections -----
    {
        type: "hero-centered",
        name: "Centered Hero",
        description: "Hero section with centered text and CTA",
        category: "hero",
        icon: "Star",
        canHaveChildren: true,
        canBeChild: false,
        defaultProps: {
            headline: "Welcome to Our Website",
            subheadline: "We help businesses grow with modern solutions",
            primaryCta: { text: "Get Started", url: "#" },
            secondaryCta: { text: "Learn More", url: "#" },
            backgroundImage: "",
            backgroundOverlay: true,
        },
        propsSchema: [
            { key: "headline", label: "Headline", type: "text", required: true },
            { key: "subheadline", label: "Subheadline", type: "textarea" },
            { key: "primaryCta.text", label: "Primary Button Text", type: "text" },
            { key: "primaryCta.url", label: "Primary Button URL", type: "url" },
            { key: "secondaryCta.text", label: "Secondary Button Text", type: "text" },
            { key: "secondaryCta.url", label: "Secondary Button URL", type: "url" },
            { key: "backgroundImage", label: "Background Image", type: "image" },
            { key: "backgroundOverlay", label: "Dark Overlay", type: "boolean" },
        ],
    },
    {
        type: "hero-split",
        name: "Split Hero",
        description: "Hero with text on one side and image on the other",
        category: "hero",
        icon: "Columns",
        canHaveChildren: true,
        canBeChild: false,
        defaultProps: {
            headline: "Build Something Amazing",
            subheadline: "Create beautiful websites with our powerful tools",
            primaryCta: { text: "Start Free", url: "#" },
            image: "",
            imagePosition: "right",
        },
        propsSchema: [
            { key: "headline", label: "Headline", type: "text", required: true },
            { key: "subheadline", label: "Subheadline", type: "textarea" },
            { key: "primaryCta.text", label: "Button Text", type: "text" },
            { key: "primaryCta.url", label: "Button URL", type: "url" },
            { key: "image", label: "Hero Image", type: "image" },
            {
                key: "imagePosition",
                label: "Image Position",
                type: "select",
                options: [
                    { value: "left", label: "Left" },
                    { value: "right", label: "Right" },
                ],
            },
        ],
    },
    // ----- Features Sections -----
    {
        type: "features-grid",
        name: "Features Grid",
        description: "Grid of feature cards with icons",
        category: "features",
        icon: "Grid3X3",
        canHaveChildren: true,
        canBeChild: false,
        defaultProps: {
            headline: "Our Features",
            subheadline: "Everything you need to succeed",
            columns: 3,
            features: [
                { icon: "Zap", title: "Fast", description: "Lightning fast performance" },
                { icon: "Shield", title: "Secure", description: "Enterprise-grade security" },
                { icon: "Sparkles", title: "Modern", description: "Built with latest tech" },
            ],
        },
        propsSchema: [
            { key: "headline", label: "Headline", type: "text" },
            { key: "subheadline", label: "Subheadline", type: "text" },
            {
                key: "columns",
                label: "Columns",
                type: "select",
                options: [
                    { value: "2", label: "2 Columns" },
                    { value: "3", label: "3 Columns" },
                    { value: "4", label: "4 Columns" },
                ],
            },
            {
                key: "features",
                label: "Features",
                type: "array",
                arrayItemSchema: [
                    { key: "icon", label: "Icon", type: "icon" },
                    { key: "iconUrl", label: "Icon Image URL", type: "image" },
                    { key: "title", label: "Title", type: "text", required: true },
                    { key: "description", label: "Description", type: "textarea" },
                ],
            },
        ],
    },
    {
        type: "features-list",
        name: "Features List",
        description: "Alternating feature sections with images",
        category: "features",
        icon: "List",
        canHaveChildren: true,
        canBeChild: false,
        defaultProps: {
            features: [
                {
                    headline: "Feature One",
                    description: "Detailed description of this amazing feature",
                    image: "",
                    bullets: ["Benefit one", "Benefit two", "Benefit three"],
                },
            ],
        },
        propsSchema: [
            {
                key: "features",
                label: "Features",
                type: "array",
                arrayItemSchema: [
                    { key: "headline", label: "Headline", type: "text", required: true },
                    { key: "description", label: "Description", type: "textarea" },
                    { key: "image", label: "Image", type: "image" },
                    { key: "bullets", label: "Bullet Points", type: "array" },
                ],
            },
        ],
    },
    // ----- CTA Sections -----
    {
        type: "cta-banner",
        name: "CTA Banner",
        description: "Full-width call-to-action banner",
        category: "cta",
        icon: "Megaphone",
        canHaveChildren: false,
        canBeChild: false,
        defaultProps: {
            headline: "Ready to get started?",
            subheadline: "Join thousands of satisfied customers today.",
            primaryCta: { text: "Sign Up Now", url: "#" },
            backgroundColor: "#0ea5e9",
        },
        propsSchema: [
            { key: "headline", label: "Headline", type: "text", required: true },
            { key: "subheadline", label: "Subheadline", type: "text" },
            { key: "primaryCta.text", label: "Button Text", type: "text" },
            { key: "primaryCta.url", label: "Button URL", type: "url" },
            { key: "backgroundColor", label: "Background Color", type: "color" },
        ],
    },
    {
        type: "cta-centered",
        name: "Centered CTA",
        description: "Centered call-to-action section",
        category: "cta",
        icon: "Target",
        canHaveChildren: false,
        canBeChild: false,
        defaultProps: {
            headline: "Start your journey today",
            description: "Get started with a free trial and see the difference.",
            primaryCta: { text: "Get Started", url: "#" },
            secondaryCta: { text: "Contact Sales", url: "#" },
        },
        propsSchema: [
            { key: "headline", label: "Headline", type: "text", required: true },
            { key: "description", label: "Description", type: "textarea" },
            { key: "primaryCta.text", label: "Primary Button", type: "text" },
            { key: "primaryCta.url", label: "Primary URL", type: "url" },
            { key: "secondaryCta.text", label: "Secondary Button", type: "text" },
            { key: "secondaryCta.url", label: "Secondary URL", type: "url" },
        ],
    },
    // ----- Content Sections -----
    {
        type: "text-content",
        name: "Text Content",
        description: "Rich text content section",
        category: "content",
        icon: "Type",
        canHaveChildren: false,
        canBeChild: true,
        defaultProps: {
            headline: "",
            content: "<p>Add your content here...</p>",
            alignment: "left",
            maxWidth: "prose",
        },
        propsSchema: [
            { key: "headline", label: "Headline", type: "text" },
            { key: "content", label: "Content", type: "textarea" },
            {
                key: "alignment",
                label: "Alignment",
                type: "select",
                options: [
                    { value: "left", label: "Left" },
                    { value: "center", label: "Center" },
                    { value: "right", label: "Right" },
                ],
            },
        ],
    },
    {
        type: "image-block",
        name: "Image Block",
        description: "Full or contained image section",
        category: "content",
        icon: "Image",
        canHaveChildren: false,
        canBeChild: true,
        defaultProps: {
            image: "",
            alt: "",
            caption: "",
            fullWidth: false,
        },
        propsSchema: [
            { key: "image", label: "Image", type: "image", required: true },
            { key: "alt", label: "Alt Text", type: "text" },
            { key: "caption", label: "Caption", type: "text" },
            { key: "fullWidth", label: "Full Width", type: "boolean" },
        ],
    },
    {
        type: "image-text",
        name: "Image + Text",
        description: "Side by side image and text",
        category: "content",
        icon: "Columns",
        canHaveChildren: true,
        canBeChild: true,
        defaultProps: {
            image: "",
            headline: "Section Title",
            content: "Add your content here...",
            imagePosition: "left",
            cta: { text: "", url: "" },
        },
        propsSchema: [
            { key: "image", label: "Image", type: "image" },
            { key: "headline", label: "Headline", type: "text" },
            { key: "content", label: "Content", type: "textarea" },
            {
                key: "imagePosition",
                label: "Image Position",
                type: "select",
                options: [
                    { value: "left", label: "Left" },
                    { value: "right", label: "Right" },
                ],
            },
            { key: "cta.text", label: "Button Text", type: "text" },
            { key: "cta.url", label: "Button URL", type: "url" },
        ],
    },
    // ----- Social Proof -----
    {
        type: "testimonials",
        name: "Testimonials",
        description: "Customer testimonial cards",
        category: "social-proof",
        icon: "Quote",
        canHaveChildren: false,
        canBeChild: false,
        defaultProps: {
            headline: "What our customers say",
            layout: "grid",
            testimonials: [
                {
                    quote: "This product changed our business!",
                    author: "Jane Doe",
                    role: "CEO, Company",
                    avatar: "",
                    rating: 5,
                },
            ],
        },
        propsSchema: [
            { key: "headline", label: "Headline", type: "text" },
            {
                key: "layout",
                label: "Layout",
                type: "select",
                options: [
                    { value: "grid", label: "Grid" },
                    { value: "carousel", label: "Carousel" },
                ],
            },
            {
                key: "testimonials",
                label: "Testimonials",
                type: "array",
                arrayItemSchema: [
                    { key: "quote", label: "Quote", type: "textarea", required: true },
                    { key: "author", label: "Author", type: "text", required: true },
                    { key: "role", label: "Role/Company", type: "text" },
                    { key: "avatar", label: "Avatar", type: "image" },
                    {
                        key: "rating",
                        label: "Rating",
                        type: "select",
                        options: [
                            { value: "5", label: "5 Stars" },
                            { value: "4", label: "4 Stars" },
                            { value: "3", label: "3 Stars" },
                        ],
                    },
                ],
            },
        ],
    },
    {
        type: "logo-cloud",
        name: "Logo Cloud",
        description: "Display partner or client logos",
        category: "social-proof",
        icon: "Building2",
        canHaveChildren: false,
        canBeChild: true,
        defaultProps: {
            headline: "Trusted by leading companies",
            logos: [],
            preset: "",
            grayscale: true,
            layout: "inline",
            animated: false,
        },
        propsSchema: [
            { key: "headline", label: "Headline", type: "text" },
            {
                key: "preset",
                label: "Logo Preset",
                type: "select",
                description: "Use a preset collection of logos",
                options: [
                    { value: "", label: "Custom" },
                    { value: "tech", label: "Tech Giants" },
                    { value: "social", label: "Social Media" },
                    { value: "integrations", label: "Integrations" },
                    { value: "saas", label: "SaaS Companies" },
                ],
            },
            {
                key: "logos",
                label: "Custom Logos",
                type: "array",
                arrayItemSchema: [
                    { key: "url", label: "Logo URL", type: "image", required: true },
                    { key: "alt", label: "Alt Text", type: "text", required: true },
                    { key: "href", label: "Link URL", type: "url" },
                ],
            },
            { key: "grayscale", label: "Grayscale Logos", type: "boolean" },
            {
                key: "layout",
                label: "Layout",
                type: "select",
                options: [
                    { value: "inline", label: "Inline" },
                    { value: "grid", label: "Grid" },
                ],
            },
            { key: "animated", label: "Infinite Scroll", type: "boolean" },
        ],
    },
    {
        type: "stats-section",
        name: "Stats",
        description: "Key metrics and statistics",
        category: "social-proof",
        icon: "TrendingUp",
        canHaveChildren: false,
        canBeChild: true,
        defaultProps: {
            stats: [
                { value: "10K+", label: "Customers" },
                { value: "99%", label: "Uptime" },
                { value: "24/7", label: "Support" },
                { value: "150+", label: "Countries" },
            ],
            animated: true,
        },
        propsSchema: [
            {
                key: "stats",
                label: "Statistics",
                type: "array",
                arrayItemSchema: [
                    { key: "value", label: "Value", type: "text", required: true },
                    { key: "label", label: "Label", type: "text", required: true },
                    { key: "prefix", label: "Prefix", type: "text" },
                    { key: "suffix", label: "Suffix", type: "text" },
                ],
            },
            { key: "animated", label: "Animate Numbers", type: "boolean" },
        ],
    },
    // ----- Conversion -----
    {
        type: "pricing-table",
        name: "Pricing Table",
        description: "Pricing plans comparison",
        category: "conversion",
        icon: "DollarSign",
        canHaveChildren: false,
        canBeChild: false,
        defaultProps: {
            headline: "Simple, transparent pricing",
            subheadline: "Choose the plan that works for you",
            showToggle: false,
            plans: [
                {
                    name: "Starter",
                    price: "$9",
                    period: "month",
                    description: "Perfect for individuals",
                    features: ["Feature one", "Feature two", "Feature three"],
                    cta: { text: "Get Started", url: "#" },
                    highlighted: false,
                },
                {
                    name: "Pro",
                    price: "$29",
                    period: "month",
                    description: "Best for growing teams",
                    features: ["Everything in Starter", "Feature four", "Feature five"],
                    cta: { text: "Get Started", url: "#" },
                    highlighted: true,
                    badge: "Popular",
                },
                {
                    name: "Enterprise",
                    price: "Custom",
                    description: "For large organizations",
                    features: [
                        "Everything in Pro",
                        "Custom integrations",
                        "Dedicated support",
                    ],
                    cta: { text: "Contact Sales", url: "#" },
                    highlighted: false,
                },
            ],
        },
        propsSchema: [
            { key: "headline", label: "Headline", type: "text" },
            { key: "subheadline", label: "Subheadline", type: "text" },
            {
                key: "showToggle",
                label: "Monthly/Annual Toggle",
                type: "boolean",
            },
            {
                key: "plans",
                label: "Pricing Plans",
                type: "array",
                arrayItemSchema: [
                    { key: "name", label: "Plan Name", type: "text", required: true },
                    { key: "price", label: "Price", type: "text", required: true },
                    { key: "period", label: "Period", type: "text" },
                    { key: "description", label: "Description", type: "text" },
                    { key: "features", label: "Features", type: "array" },
                    { key: "cta.text", label: "Button Text", type: "text" },
                    { key: "cta.url", label: "Button URL", type: "url" },
                    { key: "highlighted", label: "Highlight", type: "boolean" },
                    { key: "badge", label: "Badge Text", type: "text" },
                ],
            },
        ],
    },
    {
        type: "faq-accordion",
        name: "FAQ",
        description: "Frequently asked questions",
        category: "conversion",
        icon: "HelpCircle",
        canHaveChildren: false,
        canBeChild: true,
        defaultProps: {
            headline: "Frequently Asked Questions",
            subheadline: "Everything you need to know",
            faqs: [
                { question: "How does it work?", answer: "It works like magic!" },
                {
                    question: "What is your refund policy?",
                    answer: "We offer a 30-day money-back guarantee.",
                },
            ],
        },
        propsSchema: [
            { key: "headline", label: "Headline", type: "text" },
            { key: "subheadline", label: "Subheadline", type: "text" },
            {
                key: "faqs",
                label: "FAQ Items",
                type: "array",
                arrayItemSchema: [
                    { key: "question", label: "Question", type: "text", required: true },
                    { key: "answer", label: "Answer", type: "textarea", required: true },
                ],
            },
        ],
    },
    {
        type: "contact-form",
        name: "Contact Form",
        description: "Simple contact form section",
        category: "conversion",
        icon: "Mail",
        canHaveChildren: false,
        canBeChild: true,
        defaultProps: {
            headline: "Get in touch",
            subheadline: "We'd love to hear from you",
            fields: ["name", "email", "phone", "message"],
            submitText: "Send Message",
            successMessage: "Thank you! We'll get back to you soon.",
        },
        propsSchema: [
            { key: "headline", label: "Headline", type: "text" },
            { key: "subheadline", label: "Subheadline", type: "text" },
            { key: "submitText", label: "Submit Button Text", type: "text" },
            { key: "successMessage", label: "Success Message", type: "text" },
        ],
    },
    // ----- Layout Helpers -----
    {
        type: "spacer",
        name: "Spacer",
        description: "Add vertical space between sections",
        category: "layout",
        icon: "MoveVertical",
        canHaveChildren: false,
        canBeChild: true,
        defaultProps: {
            height: "md",
        },
        propsSchema: [
            {
                key: "height",
                label: "Height",
                type: "select",
                options: [
                    { value: "sm", label: "Small (24px)" },
                    { value: "md", label: "Medium (48px)" },
                    { value: "lg", label: "Large (96px)" },
                    { value: "xl", label: "Extra Large (128px)" },
                ],
            },
        ],
    },
    {
        type: "divider",
        name: "Divider",
        description: "Horizontal line separator",
        category: "layout",
        icon: "Minus",
        canHaveChildren: false,
        canBeChild: true,
        defaultProps: {
            style: "solid",
            width: "full",
        },
        propsSchema: [
            {
                key: "style",
                label: "Style",
                type: "select",
                options: [
                    { value: "solid", label: "Solid" },
                    { value: "dashed", label: "Dashed" },
                    { value: "dotted", label: "Dotted" },
                ],
            },
            {
                key: "width",
                label: "Width",
                type: "select",
                options: [
                    { value: "full", label: "Full Width" },
                    { value: "3/4", label: "75%" },
                    { value: "1/2", label: "50%" },
                    { value: "1/4", label: "25%" },
                ],
            },
        ],
    },
];
// ============================================================================
// Component Categories
// ============================================================================
/**
 * Component categories with display info
 */
export const COMPONENT_CATEGORIES = [
    { id: "layout", name: "Layout", icon: "LayoutTemplate" },
    { id: "hero", name: "Hero", icon: "Star" },
    { id: "features", name: "Features", icon: "Grid3X3" },
    { id: "content", name: "Content", icon: "Type" },
    { id: "cta", name: "Call to Action", icon: "Megaphone" },
    { id: "social-proof", name: "Social Proof", icon: "Users" },
    { id: "conversion", name: "Conversion", icon: "Target" },
];
// ============================================================================
// Helper Functions
// ============================================================================
/**
 * Get a component definition by type
 */
export function getComponentDefinition(type) {
    return COMPONENT_DEFINITIONS.find((c) => c.type === type);
}
/**
 * Get all components in a category
 */
export function getComponentsByCategory(category) {
    return COMPONENT_DEFINITIONS.filter((c) => c.category === category);
}
/**
 * Generate a unique component ID
 */
export function generateComponentId() {
    return `comp_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}
/**
 * Create a new component instance with default props
 */
export function createComponentInstance(type) {
    const definition = getComponentDefinition(type);
    return {
        id: generateComponentId(),
        type,
        props: definition?.defaultProps ? { ...definition.defaultProps } : {},
        children: definition?.canHaveChildren ? [] : undefined,
    };
}
/**
 * Check if a component type can be added as a child to a parent component
 */
export function canAddChildToComponent(parentType, childType) {
    const parentDef = getComponentDefinition(parentType);
    const childDef = getComponentDefinition(childType);
    if (!parentDef || !parentDef.canHaveChildren)
        return false;
    if (!childDef || !childDef.canBeChild)
        return false;
    return true;
}
/**
 * Get all component types that can be added as children
 */
export function getChildableComponentTypes() {
    return COMPONENT_DEFINITIONS.filter((c) => c.canBeChild).map((c) => c.type);
}
/**
 * Get all component types that can have children
 */
export function getParentableComponentTypes() {
    return COMPONENT_DEFINITIONS.filter((c) => c.canHaveChildren).map((c) => c.type);
}
/**
 * Get preset logos by preset ID
 */
export function getPresetLogos(presetId) {
    return PRESET_LOGOS[presetId] || [];
}
//# sourceMappingURL=definitions.js.map