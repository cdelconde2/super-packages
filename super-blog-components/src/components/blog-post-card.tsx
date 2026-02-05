"use client";

import { cn } from "../utils/cn";
import type { BlogPost, BlogConfig } from "../types";
import Image from "next/image";
import Link from "next/link";
import { Calendar, User } from "lucide-react";

export interface BlogPostCardProps {
  post: BlogPost;
  config: BlogConfig;
  /** Base path for blog links (e.g., "/blog" or "/b/GooQJU") */
  basePath?: string;
  className?: string;
}

export function BlogPostCard({ 
  post, 
  config, 
  basePath = "/blog",
  className 
}: BlogPostCardProps) {
  const publishedDate = new Date(post.publishedAt);
  const formattedDate = publishedDate.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  return (
    <Link 
      href={`${basePath}/${post.slug}`}
      className={cn(
        "group block bg-white rounded-xl border border-slate-200 overflow-hidden",
        "hover:border-slate-300 hover:shadow-lg transition-all duration-200",
        className
      )}
    >
      {/* Featured Image */}
      {post.featuredImage ? (
        <div className="relative aspect-[16/9] overflow-hidden bg-slate-100">
          <Image
            src={post.featuredImage}
            alt={post.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
      ) : (
        <div 
          className="aspect-[16/9] flex items-center justify-center text-white text-4xl font-bold"
          style={{ backgroundColor: config.primaryColor || '#6366f1' }}
        >
          {post.title.charAt(0).toUpperCase()}
        </div>
      )}

      {/* Content */}
      <div className="p-5">
        {/* Categories */}
        {post.categories.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-3">
            {post.categories.slice(0, 2).map((category) => (
              <span 
                key={category}
                className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-violet-100 text-violet-700"
              >
                {category}
              </span>
            ))}
          </div>
        )}

        {/* Title */}
        <h3 className="text-lg font-semibold text-slate-900 mb-2 line-clamp-2 group-hover:text-violet-600 transition-colors">
          {post.title}
        </h3>

        {/* Excerpt */}
        {post.excerpt && (
          <p className="text-sm text-slate-600 mb-4 line-clamp-2">
            {post.excerpt}
          </p>
        )}

        {/* Meta */}
        <div className="flex items-center gap-4 text-xs text-slate-500">
          {post.author && (
            <div className="flex items-center gap-1.5">
              {post.author.avatar ? (
                <div className="relative w-5 h-5 rounded-full overflow-hidden">
                  <Image
                    src={post.author.avatar}
                    alt={post.author.name}
                    fill
                    className="object-cover"
                  />
                </div>
              ) : (
                <User className="w-4 h-4" />
              )}
              <span>{post.author.name}</span>
            </div>
          )}
          <div className="flex items-center gap-1.5">
            <Calendar className="w-4 h-4" />
            <time dateTime={post.publishedAt}>{formattedDate}</time>
          </div>
        </div>
      </div>
    </Link>
  );
}
