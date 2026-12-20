import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { HERO_MEDIA, type ArticleItem } from '../data/articles';
import { EditorialImage } from './EditorialImage';

interface HeroProps {
  featuredArticle: ArticleItem;
  onExploreClick: () => void;
}

export function Hero({ featuredArticle, onExploreClick }: HeroProps) {
  return (
    <section
      id="home"
      aria-label="Featured science edition"
      className="relative bg-[#0B192C] text-white overflow-hidden"
    >
      {/* Full-bleed editorial photograph */}
      <div className="absolute inset-0">
        <EditorialImage
          src={HERO_MEDIA.image}
          alt={HERO_MEDIA.alt}
          loading="eager"
          fallbackLabel="Deep Space Observatory"
          className="w-full h-full object-cover object-center opacity-75"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#071222]/95 via-[#0B192C]/82 to-[#0B192C]/45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#071222]/90 via-transparent to-[#071222]/30"
        />
      </div>

      {/* Editorial hero foreground */}
      <div className="relative max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 pt-16 pb-14 md:pt-24 md:pb-20 lg:pt-28 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
          {/* Primary editorial headline */}
          <div className="lg:col-span-7">
            <p className="font-mono text-xs tracking-[0.14em] uppercase text-[#4C94FF] mb-5">
              Digital Science Magazine · December 2026 Edition
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.65rem] font-medium leading-[1.08] tracking-[-0.015em] text-white max-w-2xl">
              Mapping the discoveries shaping our future
            </h1>
            <p className="mt-6 text-base sm:text-lg leading-relaxed text-slate-200 max-w-xl">
              SCIENCE TODAY delivers clear, independent reporting on astronomy, artificial
              intelligence, emerging technology, climate systems, and human health.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={onExploreClick}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-white bg-[#1D72F3] rounded-md hover:bg-[#145AD1] transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4C94FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B192C]"
              >
                <span>Explore Latest News</span>
                <ArrowDown className="w-4 h-4" />
              </button>
              <a
                href="#featured"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-200 hover:text-white border-b border-white/30 hover:border-white pb-1 transition-colors duration-200 whitespace-nowrap"
              >
                <span>Read Editorial Focus</span>
              </a>
            </div>
          </div>

          {/* Integrated featured news story card */}
          <div className="lg:col-span-5">
            <a
              href={featuredArticle.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group block bg-[#0B192C]/80 backdrop-blur-md border border-white/15 hover:border-[#4C94FF]/70 rounded-lg p-6 sm:p-7 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4C94FF]"
            >
              <div className="flex items-center justify-between gap-4 text-xs font-mono text-slate-300 mb-3">
                <span className="uppercase tracking-[0.12em] text-[#4C94FF]">
                  Featured Story
                </span>
                <span aria-hidden="true" className="text-white/25">
                  /
                </span>
                <span className="tabular-nums">{featuredArticle.date}</span>
              </div>

              <p className="text-xs font-medium text-slate-300 mb-2">
                {featuredArticle.categoryLabel}
              </p>

              <h2 className="font-serif text-xl sm:text-2xl font-medium leading-snug text-white group-hover:text-[#99C2FF] transition-colors duration-200">
                {featuredArticle.title}
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-slate-300 line-clamp-2">
                {featuredArticle.description}
              </p>

              <div className="mt-5 pt-4 border-t border-white/12 flex items-center justify-between text-xs font-medium text-white">
                <span>Read on {featuredArticle.sourceName}</span>
                <ArrowUpRight className="w-4 h-4 text-[#4C94FF] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
