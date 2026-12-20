import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  ARTICLES,
  CATEGORIES,
  getArticlesByCategory,
  type CategoryId,
} from './data/articles';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { CategoryFilter } from './components/CategoryFilter';
import { ArticleCard } from './components/ArticleCard';
import { FeaturedSection } from './components/FeaturedSection';
import { AboutSection } from './components/AboutSection';
import { Footer } from './components/Footer';
import { ContactModal } from './components/ContactModal';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<CategoryId>('all');
  const [contactOpen, setContactOpen] = useState(false);

  const visibleArticles = getArticlesByCategory(activeCategory);
  const activeCategoryMeta = CATEGORIES.find((category) => category.id === activeCategory);

  const scrollToLatest = () => {
    const target = document.getElementById('latest-news');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectCategory = (
    category: CategoryId,
    scrollToTarget: 'top' | 'latest' = 'latest',
  ) => {
    setActiveCategory(category);
    if (scrollToTarget === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    scrollToLatest();
  };

  const handleExploreLatest = () => {
    setActiveCategory('all');
    scrollToLatest();
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0B192C]">
      <Header
        activeCategory={activeCategory}
        onSelectCategory={handleSelectCategory}
        onExploreClick={handleExploreLatest}
      />

      <main className="flex-1">
        <Hero
          featuredArticle={ARTICLES[0]}
          onExploreClick={handleExploreLatest}
        />

        {/* Latest News & Category Filter Section */}
        <section
          id="latest-news"
          aria-labelledby="latest-news-heading"
          className="scroll-mt-16 py-16 sm:py-20 lg:py-24 bg-white"
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#1D72F3] mb-2.5">
                  Latest Reporting
                </p>
                <h2
                  id="latest-news-heading"
                  className="font-serif text-3xl sm:text-4xl font-medium leading-tight text-[#0B192C]"
                >
                  Latest science news
                </h2>
              </div>

              {activeCategory !== 'all' && activeCategoryMeta && (
                <button
                  type="button"
                  onClick={() => setActiveCategory('all')}
                  className="text-sm font-medium text-[#1D72F3] hover:text-[#0B192C] transition-colors cursor-pointer self-start sm:self-auto"
                >
                  Show all stories
                </button>
              )}
            </div>

            <CategoryFilter
              activeCategory={activeCategory}
              onSelectCategory={(category) => setActiveCategory(category)}
              resultCount={visibleArticles.length}
            />

            {/* Editorial article grid */}
            <div
              className={`grid grid-cols-1 gap-7 lg:gap-8 ${
                visibleArticles.length === 1
                  ? 'md:grid-cols-2 lg:grid-cols-3'
                  : visibleArticles.length === 2
                    ? 'md:grid-cols-2'
                    : 'md:grid-cols-2 lg:grid-cols-3'
              }`}
            >
              {visibleArticles.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>

            {/* Secondary external reading pointer when viewing a filtered category */}
            {activeCategory !== 'all' && activeCategoryMeta && (
              <div className="mt-10 pt-6 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <p className="text-sm text-slate-600">
                  Looking for additional reporting in{' '}
                  <span className="font-semibold text-[#0B192C]">{activeCategoryMeta.label}</span>?
                  Explore curated archives from external scientific publications.
                </p>
                <a
                  href={activeCategoryMeta.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D72F3] hover:text-[#0B192C] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>More at {activeCategoryMeta.externalSource}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            )}
          </div>
        </section>

        <FeaturedSection
          onSelectCategory={(category) => handleSelectCategory(category, 'latest')}
        />

        <AboutSection onOpenContact={() => setContactOpen(true)} />
      </main>

      <Footer
        onSelectCategory={handleSelectCategory}
        onOpenContact={() => setContactOpen(true)}
      />

      <ContactModal isOpen={contactOpen} onClose={() => setContactOpen(false)} />
    </div>
  );
}
