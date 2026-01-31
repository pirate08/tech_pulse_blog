interface CategoryFilterProps {
  categories: string[];
  activeCategory: string;
  onChange: (category: string) => void;
}

export default function CategoryFilter({
  categories,
  activeCategory,
  onChange,
}: CategoryFilterProps) {
  return (
    <div id="categories" className="scroll-mt-20">
      <h2 className="text-lg font-semibold text-[var(--color-text-primary)] mb-4">
        Filter by Category
      </h2>
      <div
        className="flex flex-wrap gap-2"
        role="group"
        aria-label="Category filters"
      >
        {/* All Categories Button */}
        <button
          onClick={() => onChange('')}
          className={`pill uppercase ${activeCategory === '' ? 'active' : ''}`}
          aria-pressed={activeCategory === ''}
        >
          All
        </button>

        {/* Category Buttons */}
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => onChange(category)}
            className={`pill uppercase ${
              activeCategory.toLowerCase() === category.toLowerCase()
                ? 'active'
                : ''
            }`}
            aria-pressed={
              activeCategory.toLowerCase() === category.toLowerCase()
            }
          >
            {category}
          </button>
        ))}
      </div>
    </div>
  );
}
