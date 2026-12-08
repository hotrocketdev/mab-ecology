import { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, Clock, ShieldCheck, X } from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/ecologyData';
import { ResilientImage } from './ResilientImage';

interface ServicesSectionProps {
  onSelectServiceForQuote: (serviceTitle: string) => void;
  onViewAllServices?: () => void;
}

export function ServicesSection({
  onSelectServiceForQuote,
  onViewAllServices,
}: ServicesSectionProps) {
  const [activeService, setActiveService] = useState<ServiceItem | null>(null);

  useEffect(() => {
    if (!activeService) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveService(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeService]);

  const featuredServices = SERVICES.filter((s) => s.featured);
  const secondaryServices = SERVICES.filter((s) => !s.featured);

  const handleQuoteFromModal = (service: ServiceItem) => {
    setActiveService(null);
    onSelectServiceForQuote(service.shortTitle);
  };

  return (
    <section id="services" className="py-20 lg:py-28">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 lg:mb-14">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#1B4332] mb-2">Ecological Services</p>
            <h2 className="font-display text-3xl lg:text-[40px] font-medium leading-[1.15] tracking-[-0.02em] text-[#141A16]">
              Clear survey scopes built for planning approval.
            </h2>
          </div>
          <div className="max-w-md space-y-3">
            <p className="text-sm lg:text-base text-[#4A564E] leading-relaxed">
              Every report is written to local planning authority validation standards, pairing
              robust fieldwork with commercially workable mitigation.
            </p>
            {onViewAllServices && (
              <button
                type="button"
                onClick={onViewAllServices}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B4332] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Explore full services page</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Asymmetric Bento Grid: Row 1 (2 Marquee Visual Cards) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {featuredServices.map((service) => (
            <article
              key={service.id}
              className="group flex flex-col bg-white border border-[#DCE2DC] rounded-xl overflow-hidden hover:border-[#1B4332]/40 transition-colors"
            >
              {service.image && (
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#F1F3F1] border-b border-[#DCE2DC]">
                  <ResilientImage
                    src={service.image}
                    alt={service.imageAlt ?? service.title}
                    fallbackLabel={service.title}
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                  />
                </div>
              )}

              <div className="p-7 lg:p-8 flex flex-col flex-1 justify-between">
                <div>
                  <p className="font-mono text-xs text-[#4A564E] mb-3">
                    {service.number} · {service.standards}
                  </p>
                  <h3 className="font-display text-2xl font-medium text-[#141A16] tracking-tight">
                    {service.number}. {service.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-[#4A564E]">
                    {service.summary}
                  </p>
                </div>

                <div className="mt-7 pt-5 border-t border-[#DCE2DC] flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => setActiveService(service)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#141A16] hover:text-[#1B4332] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>View scope &amp; deliverables</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onSelectServiceForQuote(service.shortTitle)}
                    className="text-sm font-medium text-[#1B4332] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Quote this service
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Asymmetric Bento Grid: Row 2 (4 Typographic Editorial Cards in 2x2 Balance) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {secondaryServices.map((service) => (
            <article
              key={service.id}
              className="flex flex-col justify-between bg-white border border-[#DCE2DC] rounded-xl p-7 hover:border-[#1B4332]/40 transition-colors"
            >
              <div>
                <p className="font-mono text-xs text-[#4A564E] mb-3">
                  {service.number} · {service.turnaround.split(' ')[0]} {service.turnaround.split(' ')[1]} turnaround
                </p>
                <h3 className="font-display text-xl font-medium text-[#141A16] tracking-tight">
                  {service.number}. {service.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#4A564E]">
                  {service.summary}
                </p>

                <ul className="mt-5 space-y-2 border-t border-[#DCE2DC]/80 pt-4">
                  {service.deliverables.slice(0, 3).map((item) => (
                    <li key={item} className="text-xs text-[#4A564E] flex items-start gap-2">
                      <span className="text-[#1B4332] font-semibold mt-0.5" aria-hidden="true">
                        —
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-4 border-t border-[#DCE2DC] flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setActiveService(service)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#141A16] hover:text-[#1B4332] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Full scope</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => onSelectServiceForQuote(service.shortTitle)}
                  className="text-xs font-semibold text-[#1B4332] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Request quote
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Interactive Service Specification Dialog */}
      {activeService && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/50 backdrop-blur-[2px]"
          onClick={() => setActiveService(null)}
        >
          <div
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white rounded-xl border border-[#DCE2DC] shadow-xl p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#DCE2DC]">
              <div>
                <p className="font-mono text-xs text-[#4A564E]">
                  Service {activeService.number} · {activeService.standards}
                </p>
                <h3
                  id="service-modal-title"
                  className="font-display text-2xl sm:text-3xl font-medium text-[#141A16] mt-1"
                >
                  {activeService.title}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close service specification"
                onClick={() => setActiveService(null)}
                className="inline-flex items-center justify-center w-10 h-10 rounded-md text-[#4A564E] hover:text-[#141A16] hover:bg-[#F1F3F1] transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="py-6 space-y-6">
              <div>
                <h4 className="text-xs font-semibold text-[#1B4332] mb-1.5">
                  When is this required?
                </h4>
                <p className="text-sm leading-relaxed text-[#4A564E]">
                  {activeService.planningContext}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-semibold text-[#1B4332] mb-3">
                  Core deliverables &amp; methodology
                </h4>
                <ul className="space-y-2.5">
                  {activeService.deliverables.map((deliverable) => (
                    <li
                      key={deliverable}
                      className="flex items-start gap-2.5 text-sm text-[#141A16]"
                    >
                      <Check
                        className="w-4 h-4 text-[#1B4332] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{deliverable}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#DCE2DC]">
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-[#141A16] flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#1B4332]" aria-hidden="true" />
                    <span>Seasonal timing</span>
                  </p>
                  <p className="text-xs leading-relaxed text-[#4A564E]">
                    {activeService.seasonalNote}
                  </p>
                </div>

                <div className="space-y-1">
                  <p className="text-xs font-semibold text-[#141A16] flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#1B4332]" aria-hidden="true" />
                    <span>Typical reporting turnaround</span>
                  </p>
                  <p className="text-xs leading-relaxed text-[#4A564E]">
                    {activeService.turnaround}
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-5 border-t border-[#DCE2DC] flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => setActiveService(null)}
                className="px-4 py-2.5 text-sm font-medium text-[#4A564E] hover:text-[#141A16] transition-colors cursor-pointer"
              >
                Close
              </button>

              <button
                type="button"
                onClick={() => handleQuoteFromModal(activeService)}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#1B4332] hover:bg-[#133124] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Quote for {activeService.shortTitle}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
