import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import type { CategoryId } from '../data/articles';

interface NavLinkItem {
  id: CategoryId;
  label: string;
}

const NAV_ITEMS: NavLinkItem[] = [
  { id: 'all', label: 'Home' },
  { id: 'space', label: 'Space' },
  { id: 'technology', label: 'Technology' },
  { id: 'ai', label: 'AI & Innovation' },
  { id: 'environment', label: 'Environment' },
  { id: 'health', label: 'Health' },
];

interface HeaderProps {
  activeCategory: CategoryId;
  onSelectCategory: (category: CategoryId, scrollToTarget: 'top' | 'latest') => void;
  onExploreClick: () => void;
}

export function Header({ activeCategory, onSelectCategory, onExploreClick }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleNavClick = (id: CategoryId) => {
    setMobileMenuOpen(false);
    if (id === 'all') {
      onSelectCategory('all', 'top');
      return;
    }
    onSelectCategory(id, 'latest');
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/90">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
        {/* Zone 1: Brand mark & wordmark */}
        <button
          type="button"
          onClick={() => handleNavClick('all')}
          className="cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D72F3] focus-visible:ring-offset-2 rounded-md whitespace-nowrap shrink-0"
          aria-label="SCIENCE TODAY Home"
        >
          <BrandLogo tone="dark" />
        </button>

        {/* Zone 2: Primary navigation links (desktop) */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = activeCategory === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D72F3] rounded-sm ${
                  isActive
                    ? 'text-[#0B192C]'
                    : 'text-slate-600 hover:text-[#0B192C]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 bottom-0 h-[2px] bg-[#1D72F3] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action (desktop) & mobile hamburger toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onExploreClick();
            }}
            className="hidden lg:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold tracking-wide text-white bg-[#0B192C] rounded-md hover:bg-[#1D72F3] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D72F3] focus-visible:ring-offset-2"
          >
            Latest News
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-md text-[#0B192C] hover:bg-slate-100 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D72F3]"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive mobile drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-menu"
          className="lg:hidden bg-white border-t border-slate-200 shadow-lg"
        >
          <nav aria-label="Mobile navigation" className="max-w-7xl mx-auto px-5 py-3 flex flex-col">
            {NAV_ITEMS.map((item) => {
              const isActive = activeCategory === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center justify-between py-3 text-left text-base font-medium border-b border-slate-100 last:border-b-0 transition-colors cursor-pointer ${
                    isActive ? 'text-[#1D72F3]' : 'text-[#0B192C] hover:text-[#1D72F3]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="text-xs font-mono text-[#1D72F3]">Active</span>
                  )}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onExploreClick();
              }}
              className="mt-3 mb-1 w-full inline-flex items-center justify-center px-4 py-3 text-sm font-semibold text-white bg-[#0B192C] rounded-md hover:bg-[#1D72F3] transition-colors cursor-pointer"
            >
              Explore Latest News
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
