import { ArrowUpRight } from 'lucide-react';
import type { ArticleItem } from '../data/articles';
import { EditorialImage } from './EditorialImage';

interface ArticleCardProps {
  article: ArticleItem;
}

export function ArticleCard({ article }: ArticleCardProps) {
  return (
    <a
      href={article.externalUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col h-full bg-white border border-slate-200 rounded-lg overflow-hidden transition-all duration-200 hover:border-slate-300 hover:shadow-[0_14px_34px_-18px_rgba(11,25,44,0.22)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D72F3] focus-visible:ring-offset-2"
    >
      {/* 4:3 Editorial thumbnail frame */}
      <div className="aspect-[4/3] w-full overflow-hidden bg-[#0B192C]">
        <EditorialImage
          src={article.image}
          alt={article.imageAlt}
          fallbackLabel={article.categoryLabel}
          className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />
      </div>

      {/* Article body */}
      <div className="flex flex-col flex-1 p-6">
        {/* Unboxed inline metadata (no pills) */}
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs mb-3">
          <span className="font-semibold text-[#1D72F3]">{article.categoryLabel}</span>
          <span aria-hidden="true" className="text-slate-300">
            ·
          </span>
          <time className="font-mono text-slate-500 tabular-nums">{article.date}</time>
        </div>

        <h3 className="font-serif text-[1.32rem] font-medium leading-snug text-[#0B192C] group-hover:text-[#1D72F3] transition-colors duration-200">
          {article.title}
        </h3>

        <p className="mt-3 text-[15px] leading-relaxed text-slate-600 flex-1">
          {article.description}
        </p>

        {/* Bottom action row */}
        <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B192C] group-hover:text-[#1D72F3] transition-colors duration-200">
            <span>Read More</span>
            <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
          <span className="font-mono text-[11px] text-slate-400">
            {article.sourceName}
          </span>
        </div>
      </div>
    </a>
  );
}
