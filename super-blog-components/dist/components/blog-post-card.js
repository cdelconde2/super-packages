"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cn } from "../utils/cn";
import Image from "next/image";
import Link from "next/link";
import { Calendar, User } from "lucide-react";
export function BlogPostCard({ post, config, basePath = "/blog", className }) {
    const publishedDate = new Date(post.publishedAt);
    const formattedDate = publishedDate.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
    });
    return (_jsxs(Link, { href: `${basePath}/${post.slug}`, className: cn("group block bg-white rounded-xl border border-slate-200 overflow-hidden", "hover:border-slate-300 hover:shadow-lg transition-all duration-200", className), children: [post.featuredImage ? (_jsx("div", { className: "relative aspect-[16/9] overflow-hidden bg-slate-100", children: _jsx(Image, { src: post.featuredImage, alt: post.title, fill: true, className: "object-cover group-hover:scale-105 transition-transform duration-300" }) })) : (_jsx("div", { className: "aspect-[16/9] flex items-center justify-center text-white text-4xl font-bold", style: { backgroundColor: config.primaryColor || '#6366f1' }, children: post.title.charAt(0).toUpperCase() })), _jsxs("div", { className: "p-5", children: [post.categories.length > 0 && (_jsx("div", { className: "flex flex-wrap gap-2 mb-3", children: post.categories.slice(0, 2).map((category) => (_jsx("span", { className: "inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-violet-100 text-violet-700", children: category }, category))) })), _jsx("h3", { className: "text-lg font-semibold text-slate-900 mb-2 line-clamp-2 group-hover:text-violet-600 transition-colors", children: post.title }), post.excerpt && (_jsx("p", { className: "text-sm text-slate-600 mb-4 line-clamp-2", children: post.excerpt })), _jsxs("div", { className: "flex items-center gap-4 text-xs text-slate-500", children: [post.author && (_jsxs("div", { className: "flex items-center gap-1.5", children: [post.author.avatar ? (_jsx("div", { className: "relative w-5 h-5 rounded-full overflow-hidden", children: _jsx(Image, { src: post.author.avatar, alt: post.author.name, fill: true, className: "object-cover" }) })) : (_jsx(User, { className: "w-4 h-4" })), _jsx("span", { children: post.author.name })] })), _jsxs("div", { className: "flex items-center gap-1.5", children: [_jsx(Calendar, { className: "w-4 h-4" }), _jsx("time", { dateTime: post.publishedAt, children: formattedDate })] })] })] })] }));
}
//# sourceMappingURL=blog-post-card.js.map