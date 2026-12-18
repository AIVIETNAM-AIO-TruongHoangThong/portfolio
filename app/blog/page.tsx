'use client';

import { useState } from 'react';
import Link from 'next/link';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import { BLOG_POSTS } from './posts';

export default function BlogListingPage() {
  const [selectedTag, setSelectedTag] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const allTags = ['All', ...Array.from(new Set(BLOG_POSTS.flatMap((post) => post.tags)))];

  const filteredPosts = BLOG_POSTS.filter((post) => {
    const matchesTag = selectedTag === 'All' || post.tags.includes(selectedTag);
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesTag && matchesSearch;
  });

  const featuredPost = BLOG_POSTS.find((p) => p.featured) || BLOG_POSTS[0];

  return (
    <div className="min-h-screen bg-canvas-light dark:bg-canvas-dark text-stone-900 dark:text-stone-100 flex flex-col justify-between transition-colors duration-300">
      <Navigation />

      <main className="flex-grow pt-32 pb-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-12 border-b border-stone-200 dark:border-stone-800 pb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary dark:text-primary-light mb-3">
              Technical Writing
            </p>

            <h1 className="text-4xl sm:text-5xl font-display font-medium tracking-tight text-stone-900 dark:text-stone-100 mb-4">
              Writing &amp; Perspectives
            </h1>

            <p className="text-lg text-stone-600 dark:text-stone-300 max-w-3xl leading-relaxed">
              Essays on artificial intelligence, model mechanics, agent architectures, and building resilient production software.
            </p>
          </div>

          {/* Search & Filter Bar */}
          <div className="mb-12 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 bg-surface-light dark:bg-surface-dark p-4 rounded-2xl border border-stone-200 dark:border-stone-800 shadow-sm">
            <div className="relative flex-1">
              <span className="material-icons absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400 text-base">
                search
              </span>
              <input
                type="text"
                placeholder="Search essays by keyword or topic..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-xl bg-canvas-light dark:bg-canvas-dark border border-stone-200 dark:border-stone-800 text-sm focus:outline-none focus:border-primary dark:focus:border-primary-light text-stone-900 dark:text-stone-100 placeholder-stone-400"
              />
            </div>

            <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
              {allTags.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setSelectedTag(tag)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors whitespace-nowrap ${
                    selectedTag === tag
                      ? 'bg-primary text-white'
                      : 'bg-subtle-light dark:bg-subtle-dark text-stone-600 dark:text-stone-300 border border-stone-200 dark:border-stone-800 hover:border-primary/40 dark:hover:border-primary-light/40'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          {/* Featured Post */}
          {featuredPost && selectedTag === 'All' && !searchQuery && (
            <div className="mb-16">
              <p className="text-xs font-semibold uppercase tracking-widest text-primary dark:text-primary-light mb-3 flex items-center gap-1.5">
                <span className="material-icons text-sm">star</span>
                <span>Featured Essay</span>
              </p>

              <div className="group bg-surface-light dark:bg-surface-dark rounded-2xl border border-stone-200 dark:border-stone-800 hover:border-primary/40 dark:hover:border-primary-light/40 transition-colors shadow-sm p-7 sm:p-9">
                <div className="flex flex-wrap items-center gap-3 mb-4 text-xs text-stone-500 dark:text-stone-400">
                  <span className="px-3 py-1 rounded-full bg-primary/10 dark:bg-primary-light/10 text-primary dark:text-primary-light font-medium">
                    {featuredPost.category}
                  </span>
                  <span>{featuredPost.date}</span>
                  <span>·</span>
                  <span>{featuredPost.readTime}</span>
                </div>

                <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-medium text-stone-900 dark:text-stone-100 mb-3 group-hover:text-primary dark:group-hover:text-primary-light transition-colors">
                  <Link href={`/blog/${featuredPost.slug}`}>{featuredPost.title}</Link>
                </h2>

                <p className="text-stone-600 dark:text-stone-300 font-display italic text-lg mb-4 leading-relaxed">
                  {featuredPost.subtitle}
                </p>

                <p className="text-sm text-stone-600 dark:text-stone-400 mb-6 line-clamp-3 leading-relaxed">
                  {featuredPost.excerpt}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-stone-200/80 dark:border-stone-800">
                  <div className="flex flex-wrap gap-2">
                    {featuredPost.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-0.5 rounded-full text-xs bg-subtle-light dark:bg-subtle-dark text-stone-600 dark:text-stone-300 border border-stone-200 dark:border-stone-800"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <Link
                    href={`/blog/${featuredPost.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-primary dark:text-primary-light group-hover:translate-x-0.5 transition-transform"
                  >
                    <span>Read Essay</span>
                    <span className="material-icons text-base">arrow_forward</span>
                  </Link>
                </div>
              </div>
            </div>
          )}

          {/* All Posts Grid */}
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-widest text-stone-500 dark:text-stone-400 mb-6">
              All Essays ({filteredPosts.length})
            </h2>

            {filteredPosts.length === 0 ? (
              <div className="p-12 text-center rounded-2xl bg-surface-light dark:bg-surface-dark border border-stone-200 dark:border-stone-800">
                <span className="material-icons text-4xl text-stone-400 mb-2">find_in_page</span>
                <p className="text-sm text-stone-500 dark:text-stone-400">
                  No essays match your filter criteria. Try clearing your search query.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredPosts.map((post) => (
                  <article
                    key={post.id}
                    className="flex flex-col justify-between rounded-2xl bg-surface-light dark:bg-surface-dark border border-stone-200 dark:border-stone-800 hover:border-primary/40 dark:hover:border-primary-light/40 transition-colors p-6 sm:p-7 shadow-sm group"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4 text-xs text-stone-500 dark:text-stone-400">
                        <span className="px-2.5 py-0.5 rounded-full bg-subtle-light dark:bg-subtle-dark text-stone-700 dark:text-stone-300 font-medium border border-stone-200 dark:border-stone-800">
                          {post.category}
                        </span>
                        <span>{post.readTime}</span>
                      </div>

                      <h3 className="text-xl font-display font-medium text-stone-900 dark:text-stone-100 mb-2.5 group-hover:text-primary dark:group-hover:text-primary-light transition-colors leading-snug">
                        <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                      </h3>

                      <p className="text-xs text-stone-500 dark:text-stone-400 mb-4">
                        {post.date} · By {post.author}
                      </p>

                      <p className="text-sm text-stone-600 dark:text-stone-300 mb-6 leading-relaxed line-clamp-3">
                        {post.excerpt}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-stone-200/80 dark:border-stone-800 flex items-center justify-between gap-2">
                      <div className="flex flex-wrap gap-1.5">
                        {post.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-0.5 rounded-full text-[11px] bg-subtle-light dark:bg-subtle-dark text-stone-600 dark:text-stone-400 border border-stone-200 dark:border-stone-800"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <Link
                        href={`/blog/${post.slug}`}
                        className="inline-flex items-center gap-1 text-xs font-medium text-primary dark:text-primary-light group-hover:translate-x-0.5 transition-transform shrink-0"
                      >
                        <span>Read</span>
                        <span className="material-icons text-sm">chevron_right</span>
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
