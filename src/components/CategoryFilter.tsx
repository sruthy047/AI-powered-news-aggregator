import { CATEGORIES, type CategoryId } from '../data/articles';

interface CategoryFilterProps {
  activeCategory: CategoryId;
  onSelectCategory: (category: CategoryId) => void;
  resultCount: number;
}

export function CategoryFilter({
  activeCategory,
  onSelectCategory,
  resultCount,
}: CategoryFilterProps) {
  const activeMeta = CATEGORIES.find((cat) => cat.id === activeCategory) ?? CATEGORIES[0];

  return (
    <div className="mb-10">
      <div className="border-b border-slate-200">
        <div
          role="tablist"
          aria-label="Filter news by science category"
          className="flex items-center gap-6 sm:gap-8 overflow-x-auto pb-px -mb-px no-scrollbar"
        >
          {CATEGORIES.map((category) => {
            const isSelected = activeCategory === category.id;
            return (
              <button
                key={category.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => onSelectCategory(category.id)}
                className={`relative pb-3.5 text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D72F3] rounded-sm ${
                  isSelected
                    ? 'text-[#0B192C]'
                    : 'text-slate-500 hover:text-[#0B192C]'
                }`}
              >
                {category.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 bottom-0 h-[2px] bg-[#1D72F3] transition-transform duration-200 origin-left ${
                    isSelected ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-sm">
        <p className="text-slate-600 max-w-2xl">{activeMeta.summary}</p>
        <p className="font-mono text-xs text-slate-500 tabular-nums whitespace-nowrap shrink-0">
          {resultCount} {resultCount === 1 ? 'article' : 'articles'} displayed
        </p>
      </div>
    </div>
  );
}
