"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cn } from "../utils/cn";
import { BlogPostCard } from "./blog-post-card";
export function BlogPostsGrid({ posts, config, basePath = "/blog", showEmptyState = true, className }) {
    if (posts.length === 0 && showEmptyState) {
        return (_jsxs("div", { className: "text-center py-16", children: [_jsx("div", { className: "w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-4", children: _jsx("svg", { className: "w-8 h-8 text-slate-400", fill: "none", viewBox: "0 0 24 24", stroke: "currentColor", children: _jsx("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 1.5, d: "M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" }) }) }), _jsx("h3", { className: "text-lg font-medium text-slate-900 mb-2", children: "No posts yet" }), _jsx("p", { className: "text-slate-500", children: "Check back soon for new content." })] }));
    }
    return (_jsx("div", { className: cn("grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6", className), children: posts.map((post) => (_jsx(BlogPostCard, { post: post, config: config, basePath: basePath }, post.id))) }));
}
//# sourceMappingURL=blog-posts-grid.js.map