import { ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  FEATURED_SPOTLIGHTS,
  REFERENCE_INSTITUTIONS,
  type CategoryId,
} from '../data/articles';
import { EditorialImage } from './EditorialImage';

interface FeaturedSectionProps {
  onSelectCategory: (category: CategoryId) => void;
}

export function FeaturedSection({ onSelectCategory }: FeaturedSectionProps) {
  return (
    <section
      id="featured"
      aria-labelledby="featured-heading"
      className="bg-[#F4F6F9] border-t border-slate-200 py-20 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-14 lg:mb-16">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#1D72F3] mb-3">
            In Focus
          </p>
          <h2
            id="featured-heading"
            className="font-serif text-3xl sm:text-4xl font-medium leading-tight text-[#0B192C]"
          >
            Science, technology &amp; innovation
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Closer looks at the research disciplines, instruments, and collaborative methods
            powering contemporary discovery.
          </p>
        </div>

        {/* Alternating editorial spreads */}
        <div className="space-y-16 lg:space-y-24">
          {FEATURED_SPOTLIGHTS.map((spotlight, index) => {
            const isReversed = index % 2 === 1;
            return (
              <article
                key={spotlight.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch"
              >
                {/* Media column */}
                <figure
                  className={`lg:col-span-6 flex flex-col ${
                    isReversed ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div className="flex-1 overflow-hidden rounded-lg bg-[#0B192C] aspect-[4/3] lg:aspect-auto lg:min-h-[380px]">
                    <EditorialImage
                      src={spotlight.image}
                      alt={spotlight.imageAlt}
                      fallbackLabel={spotlight.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <figcaption className="mt-2.5 text-xs font-serif italic text-slate-500">
                    {spotlight.caption}
                  </figcaption>
                </figure>

                {/* Copy column */}
                <div
                  className={`lg:col-span-6 flex flex-col justify-center ${
                    isReversed ? 'lg:order-1 lg:pr-4' : 'lg:order-2 lg:pl-4'
                  }`}
                >
                  <p className="font-mono text-xs tracking-[0.1em] uppercase text-slate-500 mb-3">
                    {spotlight.kicker}
                  </p>
                  <h3 className="font-serif text-2xl sm:text-3xl font-medium leading-snug text-[#0B192C]">
                    {spotlight.title}
                  </h3>
                  <p className="mt-4 text-base leading-relaxed text-slate-600 max-w-xl">
                    {spotlight.summary}
                  </p>

                  <ul className="mt-6 border-t border-slate-300/80 divide-y divide-slate-200">
                    {spotlight.detailPoints.map((point, pointIndex) => (
                      <li
                        key={point}
                        className="py-3 flex items-start gap-4 text-sm text-slate-700"
                      >
                        <span className="font-mono text-xs text-[#1D72F3] tabular-nums pt-0.5 shrink-0">
                          0{pointIndex + 1}
                        </span>
                        <span className="leading-relaxed">{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7">
                    <button
                      type="button"
                      onClick={() => onSelectCategory(spotlight.categoryId)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0B192C] rounded-md hover:bg-[#1D72F3] transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D72F3] focus-visible:ring-offset-2"
                    >
                      <span>{spotlight.buttonLabel}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Trusted science institutions reading directory */}
        <div className="mt-20 pt-12 border-t border-slate-200">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-slate-500 mb-2">
                Further Reading
              </p>
              <h3 className="font-serif text-2xl font-medium text-[#0B192C]">
                Trusted scientific institutions
              </h3>
            </div>
            <p className="text-sm text-slate-600 max-w-md">
              External links open directly in a new tab for deeper primary reporting and mission archives.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-b border-slate-200 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 bg-white rounded-lg overflow-hidden">
            {REFERENCE_INSTITUTIONS.map((institution) => (
              <a
                key={institution.name}
                href={institution.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-6 flex flex-col justify-between gap-4 hover:bg-[#0B192C] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1D72F3]"
              >
                <div>
                  <p className="font-serif text-lg font-medium text-[#0B192C] group-hover:text-white transition-colors">
                    {institution.name}
                  </p>
                  <p className="mt-1 text-xs text-slate-500 group-hover:text-slate-300 transition-colors">
                    {institution.focus}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-[#1D72F3] group-hover:text-[#4C94FF]">
                  <span>Visit source</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
