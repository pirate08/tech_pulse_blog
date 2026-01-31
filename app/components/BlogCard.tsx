'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { FaRegCalendar } from 'react-icons/fa6';
import { BlogPost } from '../types/blog';
import { formatDate } from '../lib/api';

interface BlogCardProps {
  post: BlogPost;
  onClick: () => void;
}

export default function BlogCard({ post, onClick }: BlogCardProps) {
  const [imgSrc, setImgSrc] = useState(post.photo_url);
  const fallbackSrc = `https://picsum.photos/seed/${post.id}/1200/675`;

  useEffect(() => {
    setImgSrc(post.photo_url);
  }, [post.photo_url]);

  return (
    <article
      className="card group relative"
    >
      <button
        type="button"
        onClick={onClick}
        className="absolute inset-0 z-10 cursor-pointer rounded-[inherit]"
        aria-label={`Read article: ${post.title}`}
      />
      {/* Image Container */}
      <div className="relative aspect-video overflow-hidden">
        <Image
          src={imgSrc}
          alt={`Featured image for article: ${post.title}`}
          title={`Featured image for article: ${post.title}`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
          onError={() => {
            if (imgSrc !== fallbackSrc) {
              setImgSrc(fallbackSrc);
            }
          }}
        />
        {/* Category Badge */}
        <span className="badge absolute top-4 left-4 z-10">
          {post.category}
        </span>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="text-[var(--color-text-primary)] mb-2 line-clamp-2 group-hover:text-[var(--color-accent)] transition-colors">
          {post.title}
        </h3>
        <p className="text-[var(--color-text-secondary)] text-sm line-clamp-2 mb-4">
          {post.description}
        </p>
        <time
          dateTime={post.created_at}
          className="text-xs text-[var(--color-text-muted)] flex items-center gap-2"
        >
          <FaRegCalendar size={14} aria-hidden="true" />
          {formatDate(post.created_at)}
        </time>
      </div>
    </article>
  );
}
