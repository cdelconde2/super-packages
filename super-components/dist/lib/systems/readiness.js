/**
 * System readiness configuration
 * Defines which systems are ready for use vs coming soon
 */
import { MessageSquare, FolderKanban, Calendar, FolderOpen, Rss, Sparkles, FileText, Globe, Users, GitBranch, Mail, HelpCircle, BarChart3, Flag, FlaskConical, ThumbsUp, Layers, ShoppingBag, CreditCard, Truck, Receipt, Calculator, FileBarChart, UserPlus, Star, Palmtree, Wallet, Heart, StickyNote, Bug, Upload, Bot, BookOpen, Workflow, Send, Radio, ClipboardList, } from "lucide-react";
// ============================================================================
// System Readiness Data
// ============================================================================
export const systemReadiness = [
    // Team section - Ready
    {
        key: "team-chat",
        name: "Team Chat",
        description: "Real-time messaging with channels, threads, and file sharing",
        icon: MessageSquare,
        color: "text-blue-500",
        bgColor: "bg-blue-500/10",
        readiness: "ready",
        href: "/chat",
        section: "Team",
        features: ["Channels & DMs", "File sharing", "Mentions", "Search"]
    },
    {
        key: "projects",
        name: "Projects",
        description: "Kanban boards, task management, and project tracking",
        icon: FolderKanban,
        color: "text-blue-500",
        bgColor: "bg-blue-500/10",
        readiness: "ready",
        href: "/projects",
        section: "Team",
        features: ["Kanban boards", "Task management", "Due dates", "Assignees"]
    },
    {
        key: "calendar",
        name: "Calendar",
        description: "Schedule events, meetings, and track deadlines",
        icon: Calendar,
        color: "text-blue-500",
        bgColor: "bg-blue-500/10",
        readiness: "ready",
        href: "/calendar",
        section: "Team",
        features: ["Events", "Reminders", "Team scheduling"]
    },
    {
        key: "files",
        name: "Files",
        description: "Centralized file storage with version control",
        icon: FolderOpen,
        color: "text-blue-500",
        bgColor: "bg-blue-500/10",
        readiness: "ready",
        href: "/files",
        section: "Team",
        features: ["Cloud storage", "Sharing", "Preview", "Search"]
    },
    {
        key: "notes",
        name: "Team Notes",
        description: "Create and collaborate on rich notes with your team",
        icon: StickyNote,
        color: "text-blue-500",
        bgColor: "bg-blue-500/10",
        readiness: "ready",
        href: "/notes",
        section: "Team",
        features: ["Rich editor", "Nested notes", "Entity mentions", "Comments"]
    },
    {
        key: "feed",
        name: "Activity Feed",
        description: "Stay updated with activity from across all systems",
        icon: Rss,
        color: "text-blue-500",
        bgColor: "bg-blue-500/10",
        readiness: "coming_soon",
        href: "/system/feed",
        section: "Team"
    },
    // Marketing section - Mixed
    {
        key: "brand",
        name: "Brands",
        description: "Manage brand assets, guidelines, and identity",
        icon: Sparkles,
        color: "text-rose-500",
        bgColor: "bg-rose-500/10",
        readiness: "ready",
        href: "/brand",
        section: "Marketing",
        features: ["Brand guidelines", "Asset library", "Colors & fonts"]
    },
    {
        key: "content",
        name: "Content Studio",
        description: "Create and manage marketing content with AI assistance",
        icon: FileText,
        color: "text-rose-500",
        bgColor: "bg-rose-500/10",
        readiness: "ready",
        href: "/content",
        section: "Marketing",
        features: ["AI writing", "Image generation", "Templates"]
    },
    {
        key: "websites",
        name: "Websites",
        description: "Build landing pages and websites with drag-and-drop",
        icon: Globe,
        color: "text-violet-500",
        bgColor: "bg-violet-500/10",
        readiness: "beta",
        href: "/websites",
        section: "Digital Presence",
        features: ["Page builder", "Templates", "Custom domains"]
    },
    {
        key: "post",
        name: "Post",
        description: "Schedule and publish to social media and blogs",
        icon: Send,
        color: "text-rose-500",
        bgColor: "bg-rose-500/10",
        readiness: "ready",
        href: "/post",
        section: "Marketing",
        features: ["Social scheduling", "Blog publishing", "Multi-channel", "Image variations"]
    },
    {
        key: "channels",
        name: "Channels",
        description: "Manage publishing channels and integrations",
        icon: Radio,
        color: "text-rose-500",
        bgColor: "bg-rose-500/10",
        readiness: "ready",
        href: "/channels",
        section: "Marketing",
        features: ["Platform management", "Integration linking", "Default dimensions", "Multi-category"]
    },
    // Sales section - Mixed
    {
        key: "crm",
        name: "CRM",
        description: "Manage contacts, companies, and relationships",
        icon: Users,
        color: "text-emerald-500",
        bgColor: "bg-emerald-500/10",
        readiness: "ready",
        href: "/crm",
        section: "Sales",
        features: ["Contacts", "Companies", "Deal tracking", "Activity log"]
    },
    {
        key: "pipeline",
        name: "Sales Pipeline",
        description: "Visual deal tracking and sales forecasting",
        icon: GitBranch,
        color: "text-emerald-500",
        bgColor: "bg-emerald-500/10",
        readiness: "ready",
        href: "/pipeline",
        section: "Sales",
        features: ["Kanban boards", "Deal tracking", "Custom stages", "Contact linking"]
    },
    {
        key: "outreach",
        name: "Outreach",
        description: "Email sequences and sales automation",
        icon: Mail,
        color: "text-emerald-500",
        bgColor: "bg-emerald-500/10",
        readiness: "coming_soon",
        href: "/system/outreach",
        section: "Sales"
    },
    // Customer Experience section - Mixed
    {
        key: "support",
        name: "Support",
        description: "Help desk with ticketing and knowledge base",
        icon: HelpCircle,
        color: "text-amber-500",
        bgColor: "bg-amber-500/10",
        readiness: "ready",
        href: "/support",
        section: "Customer Experience",
        features: ["Ticket management", "SLAs", "Knowledge base"]
    },
    {
        key: "inapp-messaging",
        name: "In-App Messaging",
        description: "Contextual help and live chat",
        icon: MessageSquare,
        color: "text-amber-500",
        bgColor: "bg-amber-500/10",
        readiness: "coming_soon",
        href: "/system/inapp-messaging",
        section: "Customer Experience"
    },
    {
        key: "feedback-polls",
        name: "Feedback & Polls",
        description: "Collect user feedback with surveys and NPS",
        icon: ThumbsUp,
        color: "text-amber-500",
        bgColor: "bg-amber-500/10",
        readiness: "coming_soon",
        href: "/system/feedback-polls",
        section: "Customer Experience"
    },
    {
        key: "segments",
        name: "Segments",
        description: "Create powerful segments with complex filters on entities, events, and relationships",
        icon: Layers,
        color: "text-emerald-500",
        bgColor: "bg-emerald-500/10",
        readiness: "ready",
        href: "/segments",
        section: "Sales",
        features: ["Field conditions", "Event aggregations", "Relationship filters", "AND/OR logic"]
    },
    // Digital Presence section
    {
        key: "analytics",
        name: "Product Analytics",
        description: "Track user behavior and events with custom tracking profiles",
        icon: BarChart3,
        color: "text-violet-500",
        bgColor: "bg-violet-500/10",
        readiness: "ready",
        href: "/analytics",
        section: "Digital Presence",
        features: ["Event tracking", "Session analytics", "API keys", "JS widget"]
    },
    {
        key: "error-tracking",
        name: "Error Tracking",
        description: "Monitor and track errors across your applications with full stack traces and user context",
        icon: Bug,
        color: "text-red-500",
        bgColor: "bg-red-500/10",
        readiness: "ready",
        href: "/error-tracking",
        section: "Digital Presence",
        features: ["Error capture", "Stack traces", "User context", "Breadcrumbs"]
    },
    {
        key: "ai-agents",
        name: "AI Agents",
        description: "Create and customize AI agents with specific tools and capabilities",
        icon: Bot,
        color: "text-purple-500",
        bgColor: "bg-purple-500/10",
        readiness: "ready",
        href: "/ai/agents",
        section: "AI",
        features: ["Custom Agents", "Tool Configuration", "System Prompts", "Multi-step Reasoning"]
    },
    {
        key: "knowledge-base",
        name: "Knowledge Base",
        description: "Store and organize knowledge for AI-powered semantic search",
        icon: BookOpen,
        color: "text-purple-500",
        bgColor: "bg-purple-500/10",
        readiness: "ready",
        href: "/ai/knowledge",
        section: "AI",
        features: ["Content Storage", "Semantic Search", "Content Distillation", "Vector Embeddings"]
    },
    {
        key: "feature-flags",
        name: "Feature Flags",
        description: "Gradual rollouts and feature toggles",
        icon: Flag,
        color: "text-violet-500",
        bgColor: "bg-violet-500/10",
        readiness: "coming_soon",
        href: "/system/feature-flags",
        section: "Digital Presence"
    },
    {
        key: "ab-tests",
        name: "A/B Testing",
        description: "Experiment framework for product decisions",
        icon: FlaskConical,
        color: "text-violet-500",
        bgColor: "bg-violet-500/10",
        readiness: "coming_soon",
        href: "/system/ab-tests",
        section: "Digital Presence"
    },
    {
        key: "waiting-list",
        name: "Waiting Lists",
        description: "Capture leads with embeddable waiting list forms",
        icon: UserPlus,
        color: "text-violet-500",
        bgColor: "bg-violet-500/10",
        readiness: "ready",
        href: "/waiting-list",
        section: "Digital Presence",
        features: ["Lead capture", "Position tracking", "Embeddable widget", "Pipeline integration"]
    },
    {
        key: "forms",
        name: "Forms",
        description: "Build multi-step forms with branching logic and CRM integration",
        icon: ClipboardList,
        color: "text-violet-500",
        bgColor: "bg-violet-500/10",
        readiness: "ready",
        href: "/forms",
        section: "Digital Presence",
        features: ["Multi-step forms", "Branching logic", "CRM mapping", "Embeddable widget"]
    },
    {
        key: "blogs",
        name: "Blogs",
        description: "Create and publish blog posts with a rich editor",
        icon: Rss,
        color: "text-violet-500",
        bgColor: "bg-violet-500/10",
        readiness: "ready",
        href: "/blogs",
        section: "Digital Presence",
        features: ["Rich editor", "Categories & tags", "Custom domains", "SEO optimization"]
    },
    // Ecommerce section - Coming Soon
    {
        key: "store",
        name: "Online Store",
        description: "Product catalog, inventory, and orders",
        icon: ShoppingBag,
        color: "text-sky-500",
        bgColor: "bg-sky-500/10",
        readiness: "coming_soon",
        href: "/system/store",
        section: "Ecommerce"
    },
    {
        key: "payments",
        name: "Payments",
        description: "Payment processing and subscriptions",
        icon: CreditCard,
        color: "text-sky-500",
        bgColor: "bg-sky-500/10",
        readiness: "coming_soon",
        href: "/system/payments",
        section: "Ecommerce"
    },
    {
        key: "shipments",
        name: "Shipments",
        description: "Shipping and fulfillment management",
        icon: Truck,
        color: "text-sky-500",
        bgColor: "bg-sky-500/10",
        readiness: "coming_soon",
        href: "/system/shipments",
        section: "Ecommerce"
    },
    // Finance section
    {
        key: "finance",
        name: "Finance",
        description: "Track money in and out with invoices, expenses, and recurring transactions",
        icon: Receipt,
        color: "text-teal-500",
        bgColor: "bg-teal-500/10",
        readiness: "ready",
        href: "/finance",
        section: "Finance",
        features: ["Money In (AR)", "Money Out (AP)", "Accounts", "Recurring transactions"]
    },
    {
        key: "taxes",
        name: "Tax Management",
        description: "Tax calculation and compliance",
        icon: Calculator,
        color: "text-teal-500",
        bgColor: "bg-teal-500/10",
        readiness: "coming_soon",
        href: "/system/taxes",
        section: "Finance"
    },
    {
        key: "reports",
        name: "Financial Reports",
        description: "P&L, cash flow, and custom reports",
        icon: FileBarChart,
        color: "text-teal-500",
        bgColor: "bg-teal-500/10",
        readiness: "coming_soon",
        href: "/system/reports",
        section: "Finance"
    },
    // HR section - Coming Soon
    {
        key: "hire",
        name: "Recruiting",
        description: "Job postings and applicant tracking",
        icon: UserPlus,
        color: "text-pink-500",
        bgColor: "bg-pink-500/10",
        readiness: "coming_soon",
        href: "/system/hire",
        section: "HR"
    },
    {
        key: "feedback-reviews",
        name: "Performance Reviews",
        description: "360 feedback and goal tracking",
        icon: Star,
        color: "text-pink-500",
        bgColor: "bg-pink-500/10",
        readiness: "coming_soon",
        href: "/system/feedback-reviews",
        section: "HR"
    },
    {
        key: "vacations",
        name: "Time Off",
        description: "Vacation and leave management",
        icon: Palmtree,
        color: "text-pink-500",
        bgColor: "bg-pink-500/10",
        readiness: "coming_soon",
        href: "/system/vacations",
        section: "HR"
    },
    {
        key: "payroll",
        name: "Payroll",
        description: "Salary processing and tax withholding",
        icon: Wallet,
        color: "text-pink-500",
        bgColor: "bg-pink-500/10",
        readiness: "coming_soon",
        href: "/system/payroll",
        section: "HR"
    },
    {
        key: "benefits",
        name: "Benefits",
        description: "Employee benefits administration",
        icon: Heart,
        color: "text-pink-500",
        bgColor: "bg-pink-500/10",
        readiness: "coming_soon",
        href: "/system/benefits",
        section: "HR"
    },
    // Tools section
    {
        key: "importer",
        name: "Importer",
        description: "Import data from CSV and Excel files with AI-powered mapping",
        icon: Upload,
        color: "text-sky-500",
        bgColor: "bg-sky-500/10",
        readiness: "ready",
        href: "/importer",
        section: "Tools",
        features: ["CSV/Excel import", "AI mapping", "Batch entity creation", "Import history"]
    },
    {
        key: "processes",
        name: "Processes",
        description: "Build and run automated workflows with triggers, steps, and integrations",
        icon: Workflow,
        color: "text-indigo-500",
        bgColor: "bg-indigo-500/10",
        readiness: "ready",
        href: "/processes",
        section: "Tools",
        features: ["Workflow builder", "Multiple triggers", "Run monitoring", "Integration steps"]
    },
];
// ============================================================================
// Helper Functions
// ============================================================================
/**
 * Get systems by readiness status
 */
export function getSystemsByReadiness(readiness) {
    return systemReadiness.filter(s => s.readiness === readiness);
}
/**
 * Get systems by section
 */
export function getSystemsBySection(section) {
    return systemReadiness.filter(s => s.section === section);
}
/**
 * Get all ready systems
 */
export function getReadySystems() {
    return systemReadiness.filter(s => s.readiness === "ready" || s.readiness === "beta");
}
/**
 * Get all coming soon systems
 */
export function getComingSoonSystems() {
    return systemReadiness.filter(s => s.readiness === "coming_soon");
}
/**
 * Get system info by key
 */
export function getSystemByKey(key) {
    return systemReadiness.find(s => s.key === key);
}
/**
 * Check if a system is ready for use
 */
export function isSystemReady(key) {
    const system = getSystemByKey(key);
    return system?.readiness === "ready" || system?.readiness === "beta";
}
/**
 * Get unique sections with system counts
 */
export function getSectionSummaries() {
    const sections = [...new Set(systemReadiness.map(s => s.section))];
    return sections.map(section => {
        const systems = getSystemsBySection(section);
        const ready = systems.filter(s => s.readiness === "ready" || s.readiness === "beta").length;
        return { section, ready, total: systems.length };
    });
}
/**
 * Get readiness label for display
 */
export function getReadinessLabel(readiness) {
    switch (readiness) {
        case "ready":
            return "Available";
        case "beta":
            return "Beta";
        case "coming_soon":
            return "Coming Soon";
    }
}
/**
 * Get readiness color for display
 */
export function getReadinessColor(readiness) {
    switch (readiness) {
        case "ready":
            return "text-emerald-500 bg-emerald-500/10";
        case "beta":
            return "text-amber-500 bg-amber-500/10";
        case "coming_soon":
            return "text-slate-400 bg-slate-500/10";
    }
}
//# sourceMappingURL=readiness.js.map