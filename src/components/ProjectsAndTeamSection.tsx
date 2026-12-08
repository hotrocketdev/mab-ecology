import {
  ACCREDITATIONS,
  CASE_STUDIES,
  TEAM_MEMBERS,
  TESTIMONIALS,
} from '../data/ecologyData';
import { ResilientImage } from './ResilientImage';

export function ProjectsAndTeamSection() {
  const [leadCaseStudy, ...supportingCaseStudies] = CASE_STUDIES;

  return (
    <>
      {/* Selected Projects & Client Proof */}
      <section id="projects" className="py-20 lg:py-28">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 lg:mb-14">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#1B4332] mb-2">
                Selected Projects
              </p>
              <h2 className="font-display text-3xl lg:text-[40px] font-medium leading-[1.15] tracking-[-0.02em] text-[#141A16]">
                Proven outcomes across Yorkshire planning schemes.
              </h2>
            </div>
            <p className="text-sm lg:text-base text-[#4A564E] max-w-md leading-relaxed">
              From sensitive rural barn conversions to multi-hectare housing allocations, our advice
              balances ecological compliance with buildable design.
            </p>
          </div>

          {/* Lead Case Study: Asymmetric Full-Width Split */}
          <article className="grid grid-cols-1 lg:grid-cols-12 bg-white border border-[#DCE2DC] rounded-xl overflow-hidden mb-6">
            <div className="lg:col-span-6 min-h-[280px] lg:min-h-[380px] bg-[#F1F3F1] border-b lg:border-b-0 lg:border-r border-[#DCE2DC]">
              <ResilientImage
                src={leadCaseStudy.image}
                alt={leadCaseStudy.imageAlt}
                fallbackLabel={leadCaseStudy.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="lg:col-span-6 p-7 lg:p-10 flex flex-col justify-between">
              <div>
                <p className="text-xs text-[#4A564E] flex flex-wrap items-center gap-x-2 gap-y-1">
                  <span>{leadCaseStudy.location}</span>
                  <span aria-hidden="true">·</span>
                  <span>{leadCaseStudy.sector}</span>
                </p>

                <h3 className="font-display text-2xl lg:text-[28px] font-medium text-[#141A16] mt-2 tracking-tight">
                  {leadCaseStudy.title}
                </h3>

                <div className="mt-5 pb-5 border-b border-[#DCE2DC]">
                  <p className="font-mono tabular-nums text-xl lg:text-2xl font-medium text-[#1B4332]">
                    {leadCaseStudy.headlineMetric}
                  </p>
                  <p className="text-sm text-[#4A564E] mt-1">
                    {leadCaseStudy.metricContext}
                  </p>
                </div>

                <dl className="mt-5 space-y-3 text-sm leading-relaxed text-[#4A564E]">
                  <div>
                    <dt className="inline font-semibold text-[#141A16]">Challenge: </dt>
                    <dd className="inline">{leadCaseStudy.challenge}</dd>
                  </div>
                  <div>
                    <dt className="inline font-semibold text-[#141A16]">Approach: </dt>
                    <dd className="inline">{leadCaseStudy.approach}</dd>
                  </div>
                  <div>
                    <dt className="inline font-semibold text-[#141A16]">Outcome: </dt>
                    <dd className="inline">{leadCaseStudy.outcome}</dd>
                  </div>
                </dl>
              </div>

              <p className="mt-6 pt-4 border-t border-[#DCE2DC] text-xs font-mono text-[#4A564E]">
                {leadCaseStudy.servicesUsed.join(' · ')}
              </p>
            </div>
          </article>

          {/* Two Supporting Case Studies */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {supportingCaseStudies.map((study) => (
              <article
                key={study.id}
                className="flex flex-col bg-white border border-[#DCE2DC] rounded-xl overflow-hidden"
              >
                <div className="aspect-[16/10] w-full bg-[#F1F3F1] border-b border-[#DCE2DC]">
                  <ResilientImage
                    src={study.image}
                    alt={study.imageAlt}
                    fallbackLabel={study.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="p-7 lg:p-8 flex flex-col flex-1 justify-between">
                  <div>
                    <p className="text-xs text-[#4A564E] flex flex-wrap items-center gap-x-2 gap-y-1">
                      <span>{study.location}</span>
                      <span aria-hidden="true">·</span>
                      <span>{study.sector}</span>
                    </p>

                    <h3 className="font-display text-2xl font-medium text-[#141A16] mt-2 tracking-tight">
                      {study.title}
                    </h3>

                    <div className="mt-4 pb-4 border-b border-[#DCE2DC]">
                      <p className="font-mono tabular-nums text-lg font-medium text-[#1B4332]">
                        {study.headlineMetric}
                      </p>
                      <p className="text-xs text-[#4A564E] mt-1">{study.metricContext}</p>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-[#4A564E]">
                      <strong className="font-semibold text-[#141A16]">Delivery: </strong>
                      {study.approach} {study.outcome}
                    </p>
                  </div>

                  <p className="mt-6 pt-4 border-t border-[#DCE2DC] text-xs font-mono text-[#4A564E]">
                    {study.servicesUsed.join(' · ')}
                  </p>
                </div>
              </article>
            ))}
          </div>

          {/* Client Perspectives — Claim-to-Proof Adjacency */}
          <div className="mt-14 pt-12 border-t border-[#DCE2DC] grid grid-cols-1 lg:grid-cols-2 gap-10">
            {TESTIMONIALS.map((item) => (
              <figure key={item.id} className="flex flex-col justify-between">
                <blockquote className="font-display text-lg lg:text-xl leading-relaxed text-[#141A16] font-normal">
                  “{item.quote}”
                </blockquote>
                <figcaption className="mt-5 pt-4 border-t border-[#DCE2DC]/80 text-sm">
                  <span className="font-semibold text-[#141A16]">{item.author}</span>
                  <span className="text-[#4A564E]">
                    {' '}
                    — {item.role}, {item.organisation}
                  </span>
                  <span className="block text-xs text-[#4A564E] mt-0.5">
                    {item.projectType}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Practice, Accreditations & Team */}
      <section
        id="team"
        className="py-20 lg:py-28 bg-white border-y border-[#DCE2DC]"
      >
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          {/* Practice Overview & Accreditations */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pb-14 border-b border-[#DCE2DC]">
            <div className="lg:col-span-5">
              <p className="text-sm font-medium text-[#1B4332] mb-2">
                Our Practice
              </p>
              <h2 className="font-display text-3xl lg:text-[40px] font-medium leading-[1.15] tracking-[-0.02em] text-[#141A16]">
                Independent expertise rooted in North Yorkshire since 2000.
              </h2>
            </div>

            <div className="lg:col-span-7 space-y-4 text-[15px] lg:text-base leading-relaxed text-[#4A564E]">
              <p>
                Established in Thirsk in 2000, MAB Environment &amp; Ecology Ltd is an independent
                ecological consultancy working directly with architects, private landowners,
                regional housebuilders, planning consultants, and public authorities.
              </p>
              <p>
                Because our senior ecologists stay hands-on from the initial site walkover through
                licensing and condition discharge, clients get consistent, plain-English guidance
                without hand-offs or unnecessary survey inflation.
              </p>
            </div>
          </div>

          {/* Accreditations Strip */}
          <div className="py-12 border-b border-[#DCE2DC] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {ACCREDITATIONS.map((item) => (
              <div key={item.title}>
                <h3 className="font-sans text-sm font-semibold text-[#141A16]">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#4A564E]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          {/* Team Roster */}
          <div className="pt-14">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-sm font-medium text-[#1B4332] mb-1.5">The Team</p>
                <h3 className="font-display text-2xl lg:text-3xl font-medium text-[#141A16] tracking-tight">
                  Experienced ecologists on your site.
                </h3>
              </div>
              <p className="text-xs font-mono text-[#4A564E]">
                Thirsk Office · 11a Kirkgate, YO7 1PQ
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {TEAM_MEMBERS.map((member) => (
                <article
                  key={member.id}
                  className="bg-[#F8F9F8] border border-[#DCE2DC] rounded-xl p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-4">
                      <div
                        aria-hidden="true"
                        className="w-12 h-12 rounded-lg bg-[#E6EFEA] text-[#1B4332] font-display text-lg font-semibold flex items-center justify-center shrink-0"
                      >
                        {member.initials}
                      </div>
                      <div className="min-w-0">
                        <h4 className="font-display text-lg font-medium text-[#141A16] truncate">
                          {member.name}
                        </h4>
                        <p className="text-xs font-semibold text-[#1B4332]">
                          {member.role}
                        </p>
                      </div>
                    </div>

                    <p className="mt-4 text-xs font-mono text-[#4A564E]">
                      {member.credentials}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#4A564E]">
                      {member.focus}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
