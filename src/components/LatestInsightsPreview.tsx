import { ArrowRight } from 'lucide-react';
import { INSIGHTS_ARTICLES } from '../data/insightsData';
import { ResilientImage } from './ResilientImage';

interface LatestInsightsPreviewProps {
  onOpenArticle: (slug: string) => void;
  onViewAllInsights: () => void;
}

export function LatestInsightsPreview({
  onOpenArticle,
  onViewAllInsights,
}: LatestInsightsPreviewProps) {
  const latestThree = INSIGHTS_ARTICLES.slice(0, 3);

  return (
    <section className="py-20 lg:py-24 bg-[#F8F9F8] border-b border-[#DCE2DC]">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#1B4332] mb-2">Latest Insights</p>
            <h2 className="font-display text-3xl lg:text-[38px] font-medium leading-[1.15] tracking-[-0.02em] text-[#141A16]">
              Field guidance on surveys, BNG, and planning law.
            </h2>
          </div>

          <button
            type="button"
            onClick={onViewAllInsights}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B4332] hover:underline whitespace-nowrap shrink-0 self-start sm:self-end cursor-pointer"
          >
            <span>All insights &amp; articles</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {latestThree.map((article) => (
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
                    <span className="font-semibold text-[#1B4332]">{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.publishedDate}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                  </p>

                  <h3 className="font-display text-xl font-medium text-[#141A16] mt-2.5 leading-snug">
                    <button
                      type="button"
                      onClick={() => onOpenArticle(article.slug)}
                      className="text-left hover:text-[#1B4332] transition-colors cursor-pointer"
                    >
                      {article.title}
                    </button>
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#4A564E]">
                    {article.excerpt}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#DCE2DC]">
                  <button
                    type="button"
                    onClick={() => onOpenArticle(article.slug)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B4332] hover:underline cursor-pointer"
                  >
                    <span>Read article</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
