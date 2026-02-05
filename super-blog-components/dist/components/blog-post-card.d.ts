import type { BlogPost, BlogConfig } from "../types";
export interface BlogPostCardProps {
    post: BlogPost;
    config: BlogConfig;
    /** Base path for blog links (e.g., "/blog" or "/b/GooQJU") */
    basePath?: string;
    className?: string;
}
export declare function BlogPostCard({ post, config, basePath, className }: BlogPostCardProps): import("react/jsx-runtime").JSX.Element;
//# sourceMappingURL=blog-post-card.d.ts.map