interface LoadingSkeletonProps {
  count?: number;
}

export default function LoadingSkeleton({ count = 10 }: LoadingSkeletonProps) {
  return (
    <div className="article-grid">
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="card overflow-hidden"
          aria-hidden="true"
        >
          {/* Image Skeleton */}
          <div className="skeleton aspect-video" />

          {/* Content Skeleton */}
          <div className="p-5 space-y-3">
            {/* Title Skeleton */}
            <div className="skeleton h-6 w-3/4" />
            <div className="skeleton h-4 w-full" />
            <div className="skeleton h-4 w-5/6" />
            {/* Date Skeleton */}
            <div className="skeleton h-3 w-1/3 mt-4" />
          </div>
        </div>
      ))}
    </div>
  );
}
