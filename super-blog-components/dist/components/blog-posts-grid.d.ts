import type { BlogPost, BlogConfig } from "../types";
export interface BlogPostsGridProps {
    posts: BlogPost[];
    config: BlogConfig;
    /** Base path for blog links (e.g., "/blog" or "/b/GooQJU") */
    basePath?: string;
    /** Whether to show the empty state */
    showEmptyState?: boolean;
    className?: string;
}
export declare function BlogPostsGrid({ posts, config, basePath, showEmptyState, className }: BlogPostsGridProps): import("react/jsx-runtime").JSX.Element;
//# sourceMappingURL=blog-posts-grid.d.ts.map