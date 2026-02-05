// ============================================================================
// @super/blog-components - Types
// ============================================================================
// Shared blog types used by super-host and super-site.

export type BlogTheme = "light" | "dark";

export interface BlogConfig {
  siteName: string;
  description: string;
  logoUrl: string | null;
  faviconUrl: string | null;
  theme: BlogTheme;
  primaryColor: string | null;
  secondaryColor: string | null;
  fontFamily: string | null;
  ogImage: string | null;
  defaultTitle: string | null;
  defaultDescription: string | null;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  content: string;
  excerpt: string | null;
  featuredImage: string | null;
  categories: string[];
  tags: string[];
  author: {
    name: string;
    avatar: string | null;
  } | null;
  publishedAt: string;
  seoTitle: string | null;
  seoDescription: string | null;
}

export interface PublishedBlog {
  id: string;
  short_code: string;
  custom_slug: string | null;
  org_schema: string;
  entity_id: string;
  blog_config: BlogConfig;
  posts: BlogPost[];
  custom_domain: string | null;
  published_at: string;
  updated_at: string;
  version: number;
  is_active: boolean;
}

// Alias for compatibility
export type PublishedBlogPost = BlogPost;
