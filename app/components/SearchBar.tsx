import { FaMagnifyingGlass, FaXmark } from 'react-icons/fa6';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  resultsCount: number;
  totalCount: number;
}

export default function SearchBar({
  value,
  onChange,
  resultsCount,
  totalCount,
}: SearchBarProps) {
  return (
    <div className="w-full max-w-md">
      <div className="relative">
        <label htmlFor="search-input" className="sr-only">
          Search articles
        </label>
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <FaMagnifyingGlass
            size={20}
            className="text-[var(--color-text-muted)]"
            aria-hidden="true"
          />
        </div>
        <input
          id="search-input"
          type="search"
          className="input input-with-icon pr-4"
          placeholder="Search articles..."
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-describedby="search-results"
        />
        {value && (
          <button
            onClick={() => onChange('')}
            className="absolute inset-y-0 right-0 pr-4 flex items-center text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] transition-colors"
            aria-label="Clear search"
          >
            <FaXmark size={16} aria-hidden="true" />
          </button>
        )}
      </div>
      {/* Results Count */}
      <p
        id="search-results"
        className="mt-2 text-sm text-[var(--color-text-muted)]"
        role="status"
        aria-live="polite"
      >
        {value ? (
          resultsCount === 0 ? (
            <span>No articles found for &ldquo;{value}&rdquo;</span>
          ) : (
            <span>
              Showing {resultsCount} of {totalCount} articles
            </span>
          )
        ) : (
          <span>Showing all {totalCount} articles</span>
        )}
      </p>
    </div>
  );
}
