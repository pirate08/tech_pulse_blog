'use client';

interface ErrorDisplayProps {
  message: string;
}

export default function ErrorDisplay({ message }: ErrorDisplayProps) {
  return (
    <section className="container py-12">
      <div className="text-center py-16">
        <div className="text-6xl mb-4">⚠️</div>
        <h2 className="text-2xl font-bold text-[var(--color-text-primary)] mb-2">
          Unable to load articles
        </h2>
        <p className="text-[var(--color-text-secondary)] mb-4">{message}</p>
        <button
          onClick={() => window.location.reload()}
          className="btn btn-primary"
        >
          Try Again
        </button>
      </div>
    </section>
  );
}
