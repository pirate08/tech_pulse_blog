import { ApiResponse, BlogPost } from '../types/blog';

const API_URL = 'https://api.slingacademy.com/v1/sample-data/blog-posts';

/**
 * Fetches blog posts from the API
 * @param offset - Starting index for pagination
 * @param limit - Number of posts to fetch
 * @returns Promise with array of blog posts
 */
export async function fetchBlogPosts(
  offset: number = 0,
  limit: number = 10
): Promise<BlogPost[]> {
  try {
    const response = await fetch(`${API_URL}?offset=${offset}&limit=${limit}`, {
      next: { revalidate: 3600 }, // Cache for 1 hour
    });

    if (!response.ok) {
      throw new Error(`API request failed with status ${response.status}`);
    }

    const data: ApiResponse = await response.json();

    if (!data.success) {
      throw new Error(data.message || 'API returned unsuccessful response');
    }

    return data.blogs;
  } catch (error) {
    console.error('Error fetching blog posts:', error);
    throw error;
  }
}

/**
 * Extracts unique categories from blog posts
 * @param posts - Array of blog posts
 * @returns Array of unique category strings
 */
export function getUniqueCategories(posts: BlogPost[]): string[] {
  const categories = posts.map((post) => post.category);
  return [...new Set(categories)].sort();
}

/**
 * Formats a date string to a readable format
 * @param dateString - ISO date string
 * @returns Formatted date string (e.g., "Jan 15, 2024")
 */
export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

/**
 * Filters blog posts by search query and/or category
 * @param posts - Array of blog posts
 * @param searchQuery - Optional search query string
 * @param category - Optional category filter
 * @returns Filtered array of blog posts
 */
export function filterPosts(
  posts: BlogPost[],
  searchQuery: string = '',
  category: string = ''
): BlogPost[] {
  let filtered = posts;

  // Filter by category if specified
  if (category) {
    filtered = filtered.filter(
      (post) => post.category.toLowerCase() === category.toLowerCase()
    );
  }

  // Filter by search query if specified
  if (searchQuery.trim()) {
    const query = searchQuery.toLowerCase().trim();
    filtered = filtered.filter(
      (post) =>
        post.title.toLowerCase().includes(query) ||
        post.description.toLowerCase().includes(query) ||
        post.content_text.toLowerCase().includes(query)
    );
  }

  return filtered;
}
