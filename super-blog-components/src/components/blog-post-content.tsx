"use client";

import { cn } from "../utils/cn";
import type { BlogPost, BlogConfig } from "../types";
import Image from "next/image";
import { Calendar, ArrowLeft } from "lucide-react";
import Link from "next/link";

export interface BlogPostContentProps {
  post: BlogPost;
  config: BlogConfig;
  /** Base path for blog links (e.g., "/blog" or "/b/GooQJU") */
  basePath?: string;
  /** Whether to show the back link */
  showBackLink?: boolean;
  className?: string;
}

export function BlogPostContent({ 
  post, 
  config, 
  basePath = "/blog",
  showBackLink = true,
  className 
}: BlogPostContentProps) {
  const publishedDate = new Date(post.publishedAt);
  const formattedDate = publishedDate.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <article className={cn("max-w-3xl mx-auto px-4 sm:px-6 py-12", className)}>
      {/* Back Link */}
      {showBackLink && (
        <Link 
          href={basePath}
          className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-slate-900 mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to all posts
        </Link>
      )}

      {/* Header */}
      <header className="mb-8">
        {/* Categories */}
        {post.categories.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {post.categories.map((category) => (
              <span 
                key={category}
                className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-violet-100 text-violet-700"
              >
                {category}
              </span>
            ))}
          </div>
        )}

        {/* Title */}
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
          {post.title}
        </h1>

        {/* Excerpt */}
        {post.excerpt && (
          <p className="text-xl text-slate-600 mb-6">
            {post.excerpt}
          </p>
        )}

        {/* Meta */}
        <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500 pb-6 border-b border-slate-200">
          {post.author && (
            <div className="flex items-center gap-2">
              {post.author.avatar ? (
                <div className="relative w-8 h-8 rounded-full overflow-hidden">
                  <Image
                    src={post.author.avatar}
                    alt={post.author.name}
                    fill
                    className="object-cover"
                  />
                </div>
              ) : (
                <div 
                  className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-medium"
                  style={{ backgroundColor: config.primaryColor || '#6366f1' }}
                >
                  {post.author.name.charAt(0).toUpperCase()}
                </div>
              )}
              <span className="font-medium text-slate-700">{post.author.name}</span>
            </div>
          )}
          <div className="flex items-center gap-1.5">
            <Calendar className="w-4 h-4" />
            <time dateTime={post.publishedAt}>{formattedDate}</time>
          </div>
        </div>
      </header>

      {/* Featured Image */}
      {post.featuredImage && (
        <div className="relative aspect-[16/9] rounded-xl overflow-hidden mb-8">
          <Image
            src={post.featuredImage}
            alt={post.title}
            fill
            className="object-cover"
            priority
          />
        </div>
      )}

      {/* Content - styled by .blog-content class from global styles */}
      <div 
        className="prose prose-slate max-w-none blog-content"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />

      {/* Tags */}
      {post.tags.length > 0 && (
        <div className="mt-12 pt-6 border-t border-slate-200">
          <h4 className="text-sm font-medium text-slate-500 mb-3">Tags</h4>
          <div className="flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span 
                key={tag}
                className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-slate-100 text-slate-600"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>
      )}
    </article>
  );
}
