import { ArrowRight, Calendar } from 'lucide-react';
import { COMPANY_INFO, HERO_METRICS, SITE_IMAGES } from '../data/ecologyData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onRequestQuote: () => void;
}

export function HeroSection({ onRequestQuote }: HeroSectionProps) {
  return (
    <section id="top" className="pt-10 pb-16 lg:pt-14 lg:pb-20 border-b border-[#DCE2DC]">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        {/* Asymmetric 2-Column Editorial Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              {/* Quiet unboxed regional & practice metadata */}
              <p className="text-sm text-[#4A564E] flex flex-wrap items-center gap-x-2.5 gap-y-1 mb-6">
                <span>Thirsk, North Yorkshire</span>
                <span aria-hidden="true" className="text-[#9AA89F]">·</span>
                <span>Established {COMPANY_INFO.established}</span>
                <span aria-hidden="true" className="text-[#9AA89F]">·</span>
                <span className="font-medium text-[#1B4332]">{COMPANY_INFO.accreditationSummary}</span>
              </p>

              <h1 className="font-display text-[clamp(2.25rem,4vw,3.6rem)] font-medium leading-[1.08] tracking-[-0.025em] text-[#141A16] max-w-xl">
                Pragmatic ecological advice that keeps planning moving.
              </h1>

              <p className="mt-6 text-base lg:text-[17px] leading-relaxed text-[#4A564E] max-w-[58ch]">
                MAB Environment &amp; Ecology Ltd delivers bat surveys, statutory Biodiversity Net Gain
                assessments, protected species licensing, and planning reports for developers, architects,
                and landowners across Yorkshire and the UK.
              </p>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onRequestQuote}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-white bg-[#1B4332] hover:bg-[#133124] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Request a Site Quote</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href="#survey-calendar"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-[#141A16] hover:text-[#1B4332] transition-colors whitespace-nowrap shrink-0"
              >
                <Calendar className="w-4 h-4 text-[#1B4332]" aria-hidden="true" />
                <span>Check Survey Windows</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[300px] sm:min-h-[380px] lg:min-h-[440px] rounded-xl overflow-hidden border border-[#DCE2DC] bg-[#F1F3F1]">
              <ResilientImage
                src={SITE_IMAGES.hero}
                alt="North Yorkshire species-rich wildflower meadow, dry-stone wall and mature oak hedgerow at early morning"
                fallbackLabel="North Yorkshire Ecological Field Survey Landscape"
                priority
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent px-6 pt-12 pb-5">
                <p className="text-xs font-mono text-white/85 tracking-wide">
                  North Yorkshire · York · Yorkshire &amp; Humber · Nationwide
                </p>
                <p className="text-sm text-white font-medium mt-1">
                  Independent field ecology grounded in commercial planning realities.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Quantitative Proof Strip below the Hero Split */}
        <div className="mt-12 lg:mt-16 pt-8 border-t border-[#DCE2DC] grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-6">
          {HERO_METRICS.map((metric) => (
            <div key={metric.label} className="space-y-1">
              <p className="font-mono tabular-nums text-2xl lg:text-[28px] font-medium tracking-tight text-[#141A16]">
                {metric.value}
              </p>
              <p className="text-sm font-semibold text-[#141A16]">{metric.label}</p>
              <p className="text-xs text-[#4A564E] leading-relaxed">{metric.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
