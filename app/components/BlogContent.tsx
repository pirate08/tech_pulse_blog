'use client';

import { useState, useMemo } from 'react';
import { BlogPost } from '../types/blog';
import { filterPosts, getUniqueCategories } from '../lib/api';
import SearchBar from './SearchBar';
import CategoryFilter from './CategoryFilter';
import BlogCard from './BlogCard';
import ArticleModal from './ArticleModal';

interface BlogContentProps {
  posts: BlogPost[];
}

export default function BlogContent({ posts }: BlogContentProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('');
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  // Get unique categories from posts
  const categories = useMemo(() => getUniqueCategories(posts), [posts]);

  // Filter posts based on search and category
  const filteredPosts = useMemo(
    () => filterPosts(posts, searchQuery, activeCategory),
    [posts, searchQuery, activeCategory]
  );

  return (
    <>
      <section id="articles" className="container py-12 scroll-mt-20">
        {/* Section Header */}
        <div className="mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-[var(--color-text-primary)] mb-2">
            Latest Articles
          </h2>
          <p className="text-[var(--color-text-secondary)]">
            Explore our latest insights and tutorials
          </p>
        </div>

        {/* Search and Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 mb-8">
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            resultsCount={filteredPosts.length}
            totalCount={posts.length}
          />
          <CategoryFilter
            categories={categories}
            activeCategory={activeCategory}
            onChange={setActiveCategory}
          />
        </div>

        {/* Article Grid */}
        {filteredPosts.length > 0 ? (
          <div className="article-grid">
            {filteredPosts.map((post) => (
              <BlogCard
                key={post.id}
                post={post}
                onClick={() => setSelectedPost(post)}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <h3 className="text-xl font-semibold text-[var(--color-text-primary)] mb-2">
              No articles found
            </h3>
            <p className="text-[var(--color-text-secondary)] mb-4">
              {searchQuery && activeCategory
                ? `No articles match "${searchQuery}" in the ${activeCategory} category.`
                : searchQuery
                ? `No articles match "${searchQuery}".`
                : `No articles found in the ${activeCategory} category.`}
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('');
              }}
              className="btn btn-primary"
            >
              Clear Filters
            </button>
          </div>
        )}
      </section>

      {/* Article Modal */}
      {selectedPost && (
        <ArticleModal
          post={selectedPost}
          onClose={() => setSelectedPost(null)}
        />
      )}
    </>
  );
}
