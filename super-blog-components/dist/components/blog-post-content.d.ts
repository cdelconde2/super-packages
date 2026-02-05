import type { BlogPost, BlogConfig } from "../types";
export interface BlogPostContentProps {
    post: BlogPost;
    config: BlogConfig;
    /** Base path for blog links (e.g., "/blog" or "/b/GooQJU") */
    basePath?: string;
    /** Whether to show the back link */
    showBackLink?: boolean;
    className?: string;
}
export declare function BlogPostContent({ post, config, basePath, showBackLink, className }: BlogPostContentProps): import("react/jsx-runtime").JSX.Element;
//# sourceMappingURL=blog-post-content.d.ts.map