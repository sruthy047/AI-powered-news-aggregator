import { Mail } from 'lucide-react';

interface AboutSectionProps {
  onOpenContact: () => void;
}

export function AboutSection({ onOpenContact }: AboutSectionProps) {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-white border-t border-slate-200 py-16 lg:py-20"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#1D72F3] mb-3">
              About the Publication
            </p>
            <h2
              id="about-heading"
              className="font-serif text-3xl font-medium leading-tight text-[#0B192C]"
            >
              Clear science journalism built for curious readers
            </h2>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-5">
            <p className="text-base leading-relaxed text-slate-600 max-w-2xl">
              SCIENCE TODAY is an independent digital magazine highlighting notable developments in
              space exploration, artificial intelligence, engineering, clean energy, and medical
              research. Every summary pairs concise editorial context with direct links to established
              scientific organizations so readers can examine primary reporting first-hand.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={onOpenContact}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#0B192C] border border-slate-300 rounded-md hover:border-[#0B192C] hover:bg-slate-50 transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D72F3]"
              >
                <Mail className="w-4 h-4 text-[#1D72F3]" />
                <span>Contact Editorial Desk</span>
              </button>

              <p className="text-xs font-mono text-slate-500">
                Curated static edition · Independent editorial selection
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
