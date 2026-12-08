import { ArrowRight, MapPin, Phone, Mail } from 'lucide-react';
import {
  ACCREDITATIONS,
  COMPANY_INFO,
  PRACTICE_VALUES,
  SITE_IMAGES,
  TEAM_MEMBERS,
} from '../data/ecologyData';
import { ResilientImage } from '../components/ResilientImage';

interface AboutPageProps {
  onNavigateContact: () => void;
  onNavigateServices: () => void;
}

export function AboutPage({
  onNavigateContact,
  onNavigateServices,
}: AboutPageProps) {
  return (
    <div>
      {/* Editorial About Header */}
      <section className="pt-12 pb-16 lg:pt-16 lg:pb-24 border-b border-[#DCE2DC]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between py-2">
              <div>
                <p className="text-sm text-[#4A564E] flex flex-wrap items-center gap-x-2.5 gap-y-1 mb-5">
                  <span className="font-medium text-[#1B4332]">About MAB Ecology</span>
                  <span aria-hidden="true">·</span>
                  <span>Established {COMPANY_INFO.established}</span>
                  <span aria-hidden="true">·</span>
                  <span>Thirsk, North Yorkshire</span>
                </p>

                <h1 className="font-display text-[clamp(2.25rem,4vw,3.5rem)] font-medium leading-[1.08] tracking-[-0.025em] text-[#141A16]">
                  Independent ecological guidance grounded in fieldwork and planning realism.
                </h1>

                <div className="mt-6 space-y-4 text-[15px] lg:text-base leading-relaxed text-[#4A564E]">
                  <p>
                    {COMPANY_INFO.name} is an independent ecological consultancy headquartered in
                    Thirsk, North Yorkshire. First established in 2000, we help developers,
                    architects, planning consultants, private landowners, and public bodies navigate
                    wildlife legislation and deliver sustainable development across Yorkshire and
                    the wider UK.
                  </p>
                  <p>
                    Our work bridges rigorous field ecology and practical construction delivery—from
                    sensitive rural barn conversions in the Yorkshire Dales and North York Moors to
                    residential allocations, estates, and commercial schemes across the Vale of
                    York.
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onNavigateContact}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#1B4332] hover:bg-[#133124] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Speak with Our Team</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={onNavigateServices}
                  className="px-4 py-3 text-sm font-semibold text-[#141A16] hover:text-[#1B4332] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Explore Services
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[300px] lg:min-h-[420px] rounded-xl overflow-hidden border border-[#DCE2DC] bg-[#F1F3F1]">
                <ResilientImage
                  src={SITE_IMAGES.wetlandProject}
                  alt="Clear North Yorkshire rural pond and deciduous oak woodland canopy in spring daylight"
                  fallbackLabel="North Yorkshire Ecological Practice"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values & Approach */}
      <section className="py-16 lg:py-24 bg-white border-b border-[#DCE2DC]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-medium text-[#1B4332] mb-2">Our Approach</p>
            <h2 className="font-display text-3xl lg:text-[40px] font-medium leading-[1.15] tracking-[-0.02em] text-[#141A16]">
              Proportionate advice that protects wildlife and keeps builds viable.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PRACTICE_VALUES.map((val) => (
              <div
                key={val.number}
                className="bg-[#F8F9F8] border border-[#DCE2DC] rounded-xl p-7"
              >
                <p className="font-mono text-xs text-[#1B4332] mb-2">{val.number}</p>
                <h3 className="font-display text-xl font-medium text-[#141A16]">
                  {val.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4A564E]">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The Team — Expanded Profiles */}
      <section className="py-16 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#1B4332] mb-2">Our Ecologists</p>
              <h2 className="font-display text-3xl lg:text-[40px] font-medium leading-[1.15] tracking-[-0.02em] text-[#141A16]">
                Meet the Thirsk team behind every survey and licence.
              </h2>
            </div>
            <p className="text-sm text-[#4A564E] max-w-md leading-relaxed">
              Every member of our team holds relevant field qualifications, professional memberships,
              and ongoing CPD across protected species and habitat surveying.
            </p>
          </div>

          <div className="space-y-6">
            {/* Lead Director Spotlight */}
            <article className="bg-white border border-[#DCE2DC] rounded-xl p-7 lg:p-9 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-4 flex items-center gap-4">
                <div
                  aria-hidden="true"
                  className="w-16 h-16 rounded-xl bg-[#1B4332] text-white font-display text-2xl font-medium flex items-center justify-center shrink-0"
                >
                  {TEAM_MEMBERS[0].initials}
                </div>
                <div>
                  <h3 className="font-display text-2xl font-medium text-[#141A16]">
                    {TEAM_MEMBERS[0].name}
                  </h3>
                  <p className="text-sm font-semibold text-[#1B4332]">
                    {TEAM_MEMBERS[0].role}
                  </p>
                </div>
              </div>
              <div className="lg:col-span-8">
                <p className="font-mono text-xs text-[#4A564E] mb-3">
                  {TEAM_MEMBERS[0].credentials}
                </p>
                <p className="text-[15px] leading-relaxed text-[#4A564E]">
                  {TEAM_MEMBERS[0].focus}
                </p>
              </div>
            </article>

            {/* Remaining Team Roster */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {TEAM_MEMBERS.slice(1).map((member) => (
                <article
                  key={member.id}
                  className="bg-white border border-[#DCE2DC] rounded-xl p-7 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-4">
                      <div
                        aria-hidden="true"
                        className="w-12 h-12 rounded-lg bg-[#E6EFEA] text-[#1B4332] font-display text-lg font-semibold flex items-center justify-center shrink-0"
                      >
                        {member.initials}
                      </div>
                      <div>
                        <h3 className="font-display text-xl font-medium text-[#141A16]">
                          {member.name}
                        </h3>
                        <p className="text-xs font-semibold text-[#1B4332]">{member.role}</p>
                      </div>
                    </div>

                    <p className="mt-4 font-mono text-xs text-[#4A564E]">{member.credentials}</p>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#4A564E]">{member.focus}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Accreditations & Thirsk Office */}
      <section className="py-16 lg:py-24 bg-white border-t border-[#DCE2DC]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          <div className="pb-12 border-b border-[#DCE2DC]">
            <p className="text-sm font-medium text-[#1B4332] mb-2">
              Professional Standards &amp; Licensing
            </p>
            <h2 className="font-display text-2xl lg:text-3xl font-medium text-[#141A16] mb-8">
              Accredited to national ecological and statutory standards.
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {ACCREDITATIONS.map((acc) => (
                <div key={acc.title}>
                  <h3 className="font-sans text-sm font-semibold text-[#141A16]">{acc.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#4A564E]">{acc.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <h3 className="font-display text-2xl font-medium text-[#141A16]">
                Visit or contact our Thirsk headquarters
              </h3>
              <p className="mt-2 text-sm text-[#4A564E] max-w-xl leading-relaxed">
                Centrally located in North Yorkshire with rapid access to York, Harrogate, Ripon,
                Malton, Northallerton, Teesside, West Yorkshire, and projects across England.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#141A16]">
                <span className="inline-flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#1B4332]" aria-hidden="true" />
                  <span>
                    {COMPANY_INFO.addressLine1}, {COMPANY_INFO.addressLine2}
                  </span>
                </span>
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="inline-flex items-center gap-2 font-mono tabular-nums hover:text-[#1B4332] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#1B4332]" aria-hidden="true" />
                  <span>{COMPANY_INFO.phone}</span>
                </a>
                <a
                  href={COMPANY_INFO.emailHref}
                  className="inline-flex items-center gap-2 hover:text-[#1B4332] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#1B4332]" aria-hidden="true" />
                  <span>{COMPANY_INFO.email}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 flex lg:justify-end">
              <button
                type="button"
                onClick={onNavigateContact}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#1B4332] hover:bg-[#133124] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Request a Site Quote</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
