import { Suspense } from 'react';
import { fetchBlogPosts } from './lib/api';
import Header from './components/Header';
import Hero from './components/Hero';
import Footer from './components/Footer';
import BlogContent from './components/BlogContent';
import LoadingSkeleton from './components/LoadingSkeleton';
import ErrorDisplay from './components/ErrorDisplay';
import { BlogPost } from './types/blog';
import { buildSiteUrl, siteUrl } from './lib/site';

// Generate JSON-LD Article schema for blog posts
function generateArticleSchema(posts: BlogPost[]) {
  return {
    '@context': 'https://schema.org',
    '@graph': posts.map((post) => ({
      '@type': 'Article',
      headline: post.title,
      description: post.description,
      image: post.photo_url,
      datePublished: post.created_at,
      dateModified: post.updated_at,
      author: {
        '@type': 'Organization',
        name: 'TechPulse',
      },
      publisher: {
        '@type': 'Organization',
        name: 'TechPulse',
        url: siteUrl || undefined,
      },
      articleSection: post.category,
      mainEntityOfPage: buildSiteUrl('/'),
    })),
  };
}

// Loading Component
function ArticlesLoading() {
  return (
    <section className="container py-12">
      <div className="mb-8">
        <div className="skeleton h-8 w-48 mb-2" />
        <div className="skeleton h-4 w-72" />
      </div>
      <LoadingSkeleton count={10} />
    </section>
  );
}

// Async Articles Component
async function Articles() {
  let posts: BlogPost[] = [];
  let error: string | null = null;

  try {
    posts = await fetchBlogPosts(0, 10);
  } catch (e) {
    error =
      e instanceof Error
        ? e.message
        : 'An unexpected error occurred while fetching articles.';
  }

  if (error) {
    return <ErrorDisplay message={error} />;
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(generateArticleSchema(posts)),
        }}
      />
      <BlogContent posts={posts} />
    </>
  );
}

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Suspense fallback={<ArticlesLoading />}>
          <Articles />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
