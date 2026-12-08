import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Search } from 'lucide-react';
import {
  INSIGHTS_ARTICLES,
  INSIGHT_CATEGORIES,
  type InsightArticle,
  type InsightCategory,
} from '../data/insightsData';
import { ResilientImage } from '../components/ResilientImage';

interface InsightsPageProps {
  activeSlug: string | null;
  onSelectArticle: (slug: string | null) => void;
  onEnquireFromArticle: (serviceTitle: string, articleTitle: string) => void;
}

export function InsightsPage({
  activeSlug,
  onSelectArticle,
  onEnquireFromArticle,
}: InsightsPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | InsightCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const activeArticle: InsightArticle | undefined = useMemo(
    () => INSIGHTS_ARTICLES.find((a) => a.slug === activeSlug),
    [activeSlug]
  );

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return INSIGHTS_ARTICLES.filter((article) => {
      const matchesCategory =
        selectedCategory === 'All' || article.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q) ||
        article.author.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, searchQuery]);

  // Article Detail Reader View (/insights/:slug)
  if (activeArticle) {
    const relatedArticles = INSIGHTS_ARTICLES.filter(
      (a) => a.slug !== activeArticle.slug
    ).slice(0, 3);

    return (
      <article className="py-12 lg:py-16">
        <div className="max-w-[920px] mx-auto px-6 lg:px-10">
          <button
            type="button"
            onClick={() => onSelectArticle(null)}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#1B4332] hover:underline mb-8 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to all insights</span>
          </button>

          {/* Clean unboxed editorial metadata */}
          <p className="text-xs text-[#4A564E] flex flex-wrap items-center gap-x-2.5 gap-y-1 mb-4">
            <span className="font-semibold text-[#1B4332]">{activeArticle.category}</span>
            <span aria-hidden="true">·</span>
            <span>{activeArticle.publishedDate}</span>
            <span aria-hidden="true">·</span>
            <span>{activeArticle.readTime}</span>
          </p>

          <h1 className="font-display text-[clamp(2rem,3.6vw,3rem)] font-medium leading-[1.12] tracking-[-0.02em] text-[#141A16]">
            {activeArticle.title}
          </h1>

          <p className="mt-4 text-base lg:text-lg leading-relaxed text-[#4A564E]">
            {activeArticle.excerpt}
          </p>

          <div className="mt-6 pt-5 border-t border-[#DCE2DC] text-sm text-[#4A564E]">
            Written by <span className="font-semibold text-[#141A16]">{activeArticle.author}</span>{' '}
            — {activeArticle.authorRole}
          </div>

          <div className="mt-8 aspect-[16/9] rounded-xl overflow-hidden border border-[#DCE2DC] bg-[#F1F3F1]">
            <ResilientImage
              src={activeArticle.image}
              alt={activeArticle.imageAlt}
              fallbackLabel={activeArticle.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Key Planning Takeaways */}
          <div className="mt-10 bg-white border border-[#DCE2DC] rounded-xl p-6 sm:p-8">
            <h2 className="font-sans text-xs font-semibold text-[#1B4332] mb-3.5">
              Key Planning Takeaways
            </h2>
            <ul className="space-y-2.5">
              {activeArticle.keyTakeaways.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-sm text-[#141A16]">
                  <Check className="w-4 h-4 text-[#1B4332] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Article Body Sections */}
          <div className="mt-10 space-y-9">
            {activeArticle.sections.map((sec) => (
              <section key={sec.heading} className="space-y-4">
                <h2 className="font-display text-2xl font-medium text-[#141A16] tracking-tight">
                  {sec.heading}
                </h2>
                {sec.paragraphs.map((para) => (
                  <p
                    key={para.slice(0, 32)}
                    className="text-[15px] lg:text-base leading-[1.75] text-[#4A564E]"
                  >
                    {para}
                  </p>
                ))}
                {sec.bullets && (
                  <ul className="pt-1 space-y-3">
                    {sec.bullets.map((item) => (
                      <li
                        key={item.slice(0, 32)}
                        className="flex items-start gap-3 text-[15px] leading-relaxed text-[#141A16]"
                      >
                        <span
                          className="text-[#1B4332] font-semibold mt-0.5 shrink-0"
                          aria-hidden="true"
                        >
                          —
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          {/* Contextual CTA Box */}
          <div className="mt-12 pt-8 border-t border-[#DCE2DC] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <p className="text-xs font-mono text-[#4A564E]">
                Related Service · {activeArticle.relatedService}
              </p>
              <h3 className="font-display text-2xl font-medium text-[#141A16] mt-1">
                Need site-specific advice on this topic?
              </h3>
              <p className="text-sm text-[#4A564E] mt-1">
                Speak directly with our Thirsk ecologists for fixed-fee scoping and survey timing.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                onEnquireFromArticle(activeArticle.relatedService, activeArticle.title)
              }
              className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#1B4332] hover:bg-[#133124] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Discuss Your Site</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Further Reading */}
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 mt-16 pt-12 border-t border-[#DCE2DC]">
          <div className="flex items-center justify-between gap-4 mb-8">
            <h2 className="font-display text-2xl font-medium text-[#141A16]">
              More from MAB Ecology Insights
            </h2>
            <button
              type="button"
              onClick={() => onSelectArticle(null)}
              className="text-sm font-semibold text-[#1B4332] hover:underline cursor-pointer"
            >
              View all articles
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedArticles.map((article) => (
              <article
                key={article.slug}
                className="bg-white border border-[#DCE2DC] rounded-xl p-6 flex flex-col justify-between hover:border-[#1B4332]/40 transition-colors"
              >
                <div>
                  <p className="text-xs text-[#4A564E] flex items-center gap-2 mb-2">
                    <span className="font-medium text-[#1B4332]">{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.publishedDate}</span>
                  </p>
                  <h3 className="font-display text-lg font-medium text-[#141A16]">
                    <button
                      type="button"
                      onClick={() => onSelectArticle(article.slug)}
                      className="text-left hover:text-[#1B4332] transition-colors cursor-pointer"
                    >
                      {article.title}
                    </button>
                  </h3>
                  <p className="mt-2 text-sm text-[#4A564E] line-clamp-3 leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectArticle(article.slug)}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B4332] hover:underline cursor-pointer"
                >
                  <span>Read article</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </article>
            ))}
          </div>
        </div>
      </article>
    );
  }

  // Insights Hub Index View (/insights)
  const [featuredArticle, ...remainingArticles] = filteredArticles;

  return (
    <div>
      {/* Insights Header */}
      <section className="pt-12 pb-12 lg:pt-16 lg:pb-14 border-b border-[#DCE2DC]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          <div className="max-w-2xl">
            <p className="text-sm text-[#4A564E] flex flex-wrap items-center gap-x-2.5 gap-y-1 mb-4">
              <span className="font-medium text-[#1B4332]">Insights &amp; Guidance</span>
              <span aria-hidden="true">·</span>
              <span>Field Notes, Legislation &amp; Species Spotlights</span>
            </p>
            <h1 className="font-display text-[clamp(2.25rem,4vw,3.5rem)] font-medium leading-[1.08] tracking-[-0.025em] text-[#141A16]">
              Practical ecological guidance for planning and land management.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#4A564E]">
              Plain-English briefings written by our North Yorkshire ecologists on bat survey
              standards, Biodiversity Net Gain exemptions, seasonal windows, and protected species.
            </p>
          </div>

          {/* Filter Bar & Search */}
          <div className="mt-10 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div
              role="group"
              aria-label="Filter insights by category"
              className="flex flex-wrap items-center gap-1 p-1 bg-[#F1F3F1] rounded-lg border border-[#DCE2DC] self-start"
            >
              {INSIGHT_CATEGORIES.map((cat) => {
                const isActive = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-white text-[#141A16] shadow-xs'
                        : 'text-[#4A564E] hover:text-[#141A16]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-72">
              <Search
                className="w-4 h-4 text-[#4A564E] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                aria-label="Search insights articles"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search articles..."
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-[#DCE2DC] rounded-lg focus:border-[#1B4332] transition-colors"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Articles Feed */}
      <section className="py-14 lg:py-20">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          {filteredArticles.length === 0 ? (
            <div className="bg-white border border-[#DCE2DC] rounded-xl p-12 text-center">
              <p className="font-display text-xl text-[#141A16]">
                No articles match your current filter.
              </p>
              <p className="text-sm text-[#4A564E] mt-2">
                Try another keyword or view all ecological guidance articles.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchQuery('');
                }}
                className="mt-5 px-4 py-2 text-sm font-semibold text-white bg-[#1B4332] hover:bg-[#133124] rounded-md transition-colors cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="space-y-8">
              {/* Featured Lead Article */}
              {featuredArticle && (
                <article className="group grid grid-cols-1 lg:grid-cols-12 bg-white border border-[#DCE2DC] rounded-xl overflow-hidden hover:border-[#1B4332]/40 transition-colors">
                  <div className="lg:col-span-6 min-h-[260px] lg:min-h-[360px] bg-[#F1F3F1] border-b lg:border-b-0 lg:border-r border-[#DCE2DC] overflow-hidden">
                    <ResilientImage
                      src={featuredArticle.image}
                      alt={featuredArticle.imageAlt}
                      fallbackLabel={featuredArticle.title}
                      className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                    />
                  </div>
                  <div className="lg:col-span-6 p-7 lg:p-10 flex flex-col justify-between">
                    <div>
                      <p className="text-xs text-[#4A564E] flex flex-wrap items-center gap-x-2 gap-y-1">
                        <span className="font-semibold text-[#1B4332]">
                          {featuredArticle.category}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{featuredArticle.publishedDate}</span>
                        <span aria-hidden="true">·</span>
                        <span>{featuredArticle.readTime}</span>
                      </p>

                      <h2 className="font-display text-2xl lg:text-3xl font-medium text-[#141A16] mt-3 leading-snug">
                        <button
                          type="button"
                          onClick={() => onSelectArticle(featuredArticle.slug)}
                          className="text-left hover:text-[#1B4332] transition-colors cursor-pointer"
                        >
                          {featuredArticle.title}
                        </button>
                      </h2>

                      <p className="mt-3.5 text-[15px] leading-relaxed text-[#4A564E]">
                        {featuredArticle.excerpt}
                      </p>
                    </div>

                    <div className="mt-7 pt-5 border-t border-[#DCE2DC] flex items-center justify-between gap-4">
                      <span className="text-xs text-[#4A564E]">
                        By <strong className="font-semibold text-[#141A16]">{featuredArticle.author}</strong>
                      </span>
                      <button
                        type="button"
                        onClick={() => onSelectArticle(featuredArticle.slug)}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B4332] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span>Read guidance</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              )}

              {/* Remaining Articles Grid */}
              {remainingArticles.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {remainingArticles.map((article) => (
                    <article
                      key={article.slug}
                      className="group flex flex-col bg-white border border-[#DCE2DC] rounded-xl overflow-hidden hover:border-[#1B4332]/40 transition-colors"
                    >
                      <div className="aspect-[16/10] w-full bg-[#F1F3F1] border-b border-[#DCE2DC] overflow-hidden">
                        <ResilientImage
                          src={article.image}
                          alt={article.imageAlt}
                          fallbackLabel={article.title}
                          className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                        />
                      </div>

                      <div className="p-6 flex flex-col flex-1 justify-between">
                        <div>
                          <p className="text-xs text-[#4A564E] flex flex-wrap items-center gap-x-2 gap-y-1">
                            <span className="font-semibold text-[#1B4332]">
                              {article.category}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{article.publishedDate}</span>
                            <span aria-hidden="true">·</span>
                            <span>{article.readTime}</span>
                          </p>

                          <h2 className="font-display text-xl font-medium text-[#141A16] mt-2.5 leading-snug">
                            <button
                              type="button"
                              onClick={() => onSelectArticle(article.slug)}
                              className="text-left hover:text-[#1B4332] transition-colors cursor-pointer"
                            >
                              {article.title}
                            </button>
                          </h2>

                          <p className="mt-2.5 text-sm leading-relaxed text-[#4A564E]">
                            {article.excerpt}
                          </p>
                        </div>

                        <div className="mt-6 pt-4 border-t border-[#DCE2DC] flex items-center justify-between gap-3">
                          <span className="text-xs text-[#4A564E] truncate">{article.author}</span>
                          <button
                            type="button"
                            onClick={() => onSelectArticle(article.slug)}
                            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B4332] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            <span>Read</span>
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
