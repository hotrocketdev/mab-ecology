import { ArrowRight, Check, Clock, ShieldCheck } from 'lucide-react';
import {
  DELIVERY_PROCESS,
  SERVICES,
  SITE_IMAGES,
  type ServiceItem,
} from '../data/ecologyData';
import { ResilientImage } from '../components/ResilientImage';
import { SurveyCalendarSection } from '../components/SurveyCalendarSection';

interface ServicesPageProps {
  onRequestServiceQuote: (serviceTitle: string) => void;
  onBookSurvey: (speciesName: string) => void;
  onNavigateContact: () => void;
}

export function ServicesPage({
  onRequestServiceQuote,
  onBookSurvey,
  onNavigateContact,
}: ServicesPageProps) {
  const scrollToService = (id: string) => {
    const el = document.getElementById(`service-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div>
      {/* Editorial Page Header */}
      <section className="pt-12 pb-14 lg:pt-16 lg:pb-20 border-b border-[#DCE2DC]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
            <div className="lg:col-span-7">
              <p className="text-sm text-[#4A564E] flex flex-wrap items-center gap-x-2.5 gap-y-1 mb-4">
                <span className="font-medium text-[#1B4332]">Ecological Services</span>
                <span aria-hidden="true">·</span>
                <span>North Yorkshire &amp; UK-Wide</span>
                <span aria-hidden="true">·</span>
                <span>CIEEM Registered Practice</span>
              </p>
              <h1 className="font-display text-[clamp(2.25rem,4vw,3.5rem)] font-medium leading-[1.08] tracking-[-0.025em] text-[#141A16]">
                Surveys, licensing, and Biodiversity Net Gain built for planning certainty.
              </h1>
            </div>

            <div className="lg:col-span-5">
              <p className="text-base leading-relaxed text-[#4A564E]">
                From single agricultural barn conversions to complex multi-phase allocations, every
                commission is scoped proportionally to local planning authority validation lists and
                current wildlife legislation.
              </p>
              <div className="mt-6">
                <button
                  type="button"
                  onClick={onNavigateContact}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#1B4332] hover:bg-[#133124] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Request a Fixed-Fee Proposal</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Quick-Jump Discipline Index */}
          <div className="mt-12 pt-6 border-t border-[#DCE2DC] flex flex-wrap items-center gap-2">
            {SERVICES.map((service) => (
              <button
                key={service.id}
                type="button"
                onClick={() => scrollToService(service.id)}
                className="px-3.5 py-2 text-xs font-semibold text-[#141A16] bg-white border border-[#DCE2DC] hover:border-[#1B4332] hover:text-[#1B4332] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span className="font-mono text-[#4A564E] mr-1.5">{service.number}.</span>
                {service.shortTitle}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Service Disciplines */}
      <section className="py-16 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 space-y-12">
          {SERVICES.map((service: ServiceItem, index: number) => {
            const visualSrc =
              service.image ??
              (index === 3
                ? SITE_IMAGES.barnOwlRural
                : index === 4
                  ? SITE_IMAGES.blackthornHedgerow
                  : undefined);
            const visualAlt =
              service.imageAlt ??
              (index === 3
                ? 'Wild British barn owl perched inside a weathered North Yorkshire stone barn'
                : index === 4
                  ? 'Wild British blackthorn blossom along a traditional North Yorkshire hedgerow'
                  : service.title);

            return (
              <article
                key={service.id}
                id={`service-${service.id}`}
                className="scroll-mt-24 bg-white border border-[#DCE2DC] rounded-xl overflow-hidden"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                  {/* Left / Primary Detail Column */}
                  <div
                    className={`${
                      visualSrc ? 'lg:col-span-7' : 'lg:col-span-12'
                    } p-7 sm:p-9 lg:p-10 flex flex-col justify-between`}
                  >
                    <div>
                      <p className="font-mono text-xs text-[#4A564E] mb-2">
                        {service.number} · {service.standards}
                      </p>
                      <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#141A16] tracking-tight">
                        {service.number}. {service.title}
                      </h2>
                      <p className="mt-3 text-[15px] leading-relaxed text-[#4A564E] max-w-2xl">
                        {service.summary}
                      </p>

                      <div className="mt-6 pt-6 border-t border-[#DCE2DC] grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <h3 className="font-sans text-xs font-semibold text-[#1B4332] mb-2.5">
                            Typical deliverables
                          </h3>
                          <ul className="space-y-2">
                            {service.deliverables.map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-2 text-sm text-[#141A16]"
                              >
                                <Check
                                  className="w-4 h-4 text-[#1B4332] shrink-0 mt-0.5"
                                  aria-hidden="true"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="space-y-4">
                          <div>
                            <h3 className="font-sans text-xs font-semibold text-[#141A16] mb-1">
                              When is this required?
                            </h3>
                            <p className="text-sm leading-relaxed text-[#4A564E]">
                              {service.planningContext}
                            </p>
                          </div>

                          <div className="pt-3 border-t border-[#DCE2DC]/80 space-y-2.5">
                            <p className="text-xs text-[#4A564E] flex items-start gap-2">
                              <Clock
                                className="w-3.5 h-3.5 text-[#1B4332] shrink-0 mt-0.5"
                                aria-hidden="true"
                              />
                              <span>
                                <strong className="font-semibold text-[#141A16]">
                                  Seasonal window:{' '}
                                </strong>
                                {service.seasonalNote}
                              </span>
                            </p>
                            <p className="text-xs text-[#4A564E] flex items-start gap-2">
                              <ShieldCheck
                                className="w-3.5 h-3.5 text-[#1B4332] shrink-0 mt-0.5"
                                aria-hidden="true"
                              />
                              <span>
                                <strong className="font-semibold text-[#141A16]">
                                  Turnaround:{' '}
                                </strong>
                                {service.turnaround}
                              </span>
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-8 pt-5 border-t border-[#DCE2DC] flex flex-wrap items-center justify-between gap-4">
                      <span className="text-xs text-[#4A564E]">
                        Fixed-fee quote issued within 48 hours of receiving site postcode.
                      </span>
                      <button
                        type="button"
                        onClick={() => onRequestServiceQuote(service.shortTitle)}
                        className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#1B4332] hover:bg-[#133124] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span>Quote for {service.shortTitle}</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  {/* Right Visual Column where applicable */}
                  {visualSrc && (
                    <div className="lg:col-span-5 min-h-[260px] lg:min-h-full bg-[#F1F3F1] border-t lg:border-t-0 lg:border-l border-[#DCE2DC]">
                      <ResilientImage
                        src={visualSrc}
                        alt={visualAlt}
                        fallbackLabel={service.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* How We Work: 4-Stage Delivery Process */}
      <section className="py-16 lg:py-24 bg-[#F1F3F1]/70 border-t border-[#DCE2DC]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-medium text-[#1B4332] mb-2">How We Work</p>
            <h2 className="font-display text-3xl lg:text-[38px] font-medium leading-[1.15] tracking-[-0.02em] text-[#141A16]">
              A clear, four-step path from initial scoping to condition discharge.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {DELIVERY_PROCESS.map((stage) => (
              <div
                key={stage.step}
                className="bg-white border border-[#DCE2DC] rounded-xl p-6 flex flex-col justify-between"
              >
                <div>
                  <p className="font-mono text-xs text-[#1B4332] font-medium mb-3">
                    Stage {stage.step}
                  </p>
                  <h3 className="font-display text-xl font-medium text-[#141A16]">
                    {stage.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#4A564E]">
                    {stage.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Survey Calendar Embedded for Direct Service Planning */}
      <SurveyCalendarSection onBookSurvey={onBookSurvey} />
    </div>
  );
}
