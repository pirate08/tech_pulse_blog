'use client';

import { useEffect, useRef, useCallback, useState, useMemo } from 'react';
import Image from 'next/image';
import { FaArrowRotateRight, FaRegCalendar, FaXmark } from 'react-icons/fa6';
import { BlogPost } from '../types/blog';
import { formatDate } from '../lib/api';

interface ArticleModalProps {
  post: BlogPost;
  onClose: () => void;
}

function addImageTitles(html: string, fallbackTitle: string) {
  if (!html || typeof window === 'undefined') {
    return html;
  }

  const parser = new DOMParser();
  const doc = parser.parseFromString(html, 'text/html');
  const images = doc.querySelectorAll('img');

  images.forEach((img) => {
    const alt = img.getAttribute('alt');
    const title = img.getAttribute('title');
    const text = title || alt || fallbackTitle;

    if (!title && text) {
      img.setAttribute('title', text);
    }

    if (!alt && text) {
      img.setAttribute('alt', text);
    }
  });

  return doc.body.innerHTML;
}

export default function ArticleModal({ post, onClose }: ArticleModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [imgSrc, setImgSrc] = useState(post.photo_url);
  const fallbackSrc = `https://picsum.photos/seed/${post.id}/1200/675`;
  const contentHtml = useMemo(
    () => addImageTitles(post.content_html, post.title),
    [post.content_html, post.title]
  );

  useEffect(() => {
    setImgSrc(post.photo_url);
  }, [post.photo_url]);

  // Handle ESC key
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    },
    [onClose]
  );

  // Handle click outside
  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  useEffect(() => {
    // Add event listener for ESC key
    document.addEventListener('keydown', handleKeyDown);

    // Prevent body scroll
    document.body.style.overflow = 'hidden';

    // Focus the close button for accessibility
    closeButtonRef.current?.focus();

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [handleKeyDown]);

  return (
    <div
      className="modal-overlay"
      onClick={handleBackdropClick}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        ref={modalRef}
        className="modal-content"
        role="document"
      >
        {/* Header with Close Button */}
        <div className="sticky top-0 z-10 flex items-center justify-between p-4 border-b border-[var(--color-border)] bg-[var(--color-bg-secondary)]">
          <span className="badge">{post.category}</span>
          <button
            ref={closeButtonRef}
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-[var(--color-bg-tertiary)] transition-colors"
            aria-label="Close article modal"
          >
            <FaXmark size={24} aria-hidden="true" />
          </button>
        </div>

        {/* Article Content */}
        <article className="p-6 md:p-8">
          {/* Featured Image */}
          <div className="relative aspect-video rounded-lg overflow-hidden mb-8">
            <Image
              src={imgSrc}
              alt={`Featured image for article: ${post.title}`}
              title={`Featured image for article: ${post.title}`}
              fill
              sizes="(max-width: 800px) 100vw, 800px"
              className="object-cover"
              priority
              onError={() => {
                if (imgSrc !== fallbackSrc) {
                  setImgSrc(fallbackSrc);
                }
              }}
            />
          </div>

          {/* Title and Meta */}
          <header className="mb-8">
            <h2
              id="modal-title"
              className="text-2xl md:text-3xl font-bold text-[var(--color-text-primary)] mb-4"
            >
              {post.title}
            </h2>
            <div className="flex flex-wrap items-center gap-4 text-sm text-[var(--color-text-muted)]">
              <time dateTime={post.created_at} className="flex items-center gap-2">
                <FaRegCalendar size={16} aria-hidden="true" />
                {formatDate(post.created_at)}
              </time>
              {post.updated_at !== post.created_at && (
                <span className="flex items-center gap-2">
                  <FaArrowRotateRight size={16} aria-hidden="true" />
                  Updated {formatDate(post.updated_at)}
                </span>
              )}
            </div>
          </header>

          {/* Description */}
          <p className="text-lg text-[var(--color-text-secondary)] mb-8 leading-relaxed">
            {post.description}
          </p>

          {/* Content */}
          <div
            className="prose prose-lg max-w-none
              prose-headings:text-[var(--color-text-primary)]
              prose-p:text-[var(--color-text-secondary)]
              prose-a:text-[var(--color-accent)]
              prose-strong:text-[var(--color-text-primary)]"
            dangerouslySetInnerHTML={{ __html: contentHtml }}
          />
        </article>
      </div>
    </div>
  );
}
