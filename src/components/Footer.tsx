import { BrandLogo } from './BrandLogo';
import type { CategoryId } from '../data/articles';

interface FooterProps {
  onSelectCategory: (category: CategoryId, scrollToTarget: 'top' | 'latest') => void;
  onOpenContact: () => void;
}

const FOOTER_CATEGORIES: { id: Exclude<CategoryId, 'all'>; label: string }[] = [
  { id: 'space', label: 'Space & Astronomy' },
  { id: 'ai', label: 'Artificial Intelligence' },
  { id: 'technology', label: 'Technology' },
  { id: 'environment', label: 'Environment' },
  { id: 'health', label: 'Health & Science' },
];

export function Footer({ onSelectCategory, onOpenContact }: FooterProps) {
  return (
    <footer className="bg-[#071222] text-slate-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand column */}
          <div className="lg:col-span-5 pr-0 lg:pr-12">
            <button
              type="button"
              onClick={() => onSelectCategory('all', 'top')}
              className="cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4C94FF] rounded-md"
              aria-label="Back to top"
            >
              <BrandLogo tone="light" />
            </button>
            <p className="mt-4 text-sm leading-relaxed text-slate-400 max-w-sm">
              A digital science magazine dedicated to clear, authoritative reporting on space,
              artificial intelligence, engineering, clean energy, and human health.
            </p>
          </div>

          {/* Quick links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-mono uppercase tracking-[0.12em] text-white mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory('all', 'top')}
                  className="text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory('all', 'latest')}
                  className="text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  Latest News
                </button>
              </li>
              <li>
                <a
                  href="#featured"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Featured
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  About
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenContact}
                  className="text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Science categories */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-mono uppercase tracking-[0.12em] text-white mb-4">
              Categories
            </h3>
            <ul className="space-y-2.5 text-sm">
              {FOOTER_CATEGORIES.map((category) => (
                <li key={category.id}>
                  <button
                    type="button"
                    onClick={() => onSelectCategory(category.id, 'latest')}
                    className="text-slate-400 hover:text-white transition-colors cursor-pointer"
                  >
                    {category.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Publication links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-mono uppercase tracking-[0.12em] text-white mb-4">
              Publication
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href="#about"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  About Us
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenContact}
                  className="text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  Editorial Contact
                </button>
              </li>
              <li>
                <a
                  href="https://science.nasa.gov/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  NASA Science
                </a>
              </li>
              <li>
                <a
                  href="https://www.esa.int/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  ESA Portal
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright line */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-slate-400">
          <p>&copy; 2026 SCIENCE TODAY. All rights reserved.</p>
          <p className="font-mono text-[11px] text-slate-500">
            External article links open independent scientific publications.
          </p>
        </div>
      </div>
    </footer>
  );
}
