import { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  MONTHS,
  SURVEY_CALENDAR,
  type SurveyAvailability,
  type SurveyScheduleItem,
} from '../data/ecologyData';

interface SurveyCalendarSectionProps {
  onBookSurvey: (speciesName: string) => void;
}

type CategoryFilter = 'all' | 'bats-birds' | 'mammals-amphibians' | 'habitats';

const FILTERS: { id: CategoryFilter; label: string }[] = [
  { id: 'all', label: 'All Surveys' },
  { id: 'bats-birds', label: 'Bats & Birds' },
  { id: 'mammals-amphibians', label: 'Mammals & Amphibians' },
  { id: 'habitats', label: 'Habitats & BNG' },
];

const AVAILABILITY_META: Record<
  SurveyAvailability,
  { code: string; label: string; cellClass: string }
> = {
  optimal: {
    code: 'O',
    label: 'Optimal survey window',
    cellClass: 'bg-[#1B4332] text-white font-semibold',
  },
  suboptimal: {
    code: 'S',
    label: 'Sub-optimal / weather dependent',
    cellClass: 'bg-[#DCEAE2] text-[#1B4332] font-medium',
  },
  unsuitable: {
    code: '—',
    label: 'Outside standard season',
    cellClass: 'bg-[#F1F3F1] text-[#8E9B92]',
  },
};

export function SurveyCalendarSection({ onBookSurvey }: SurveyCalendarSectionProps) {
  const [category, setCategory] = useState<CategoryFilter>('all');
  const [selectedSurveyId, setSelectedSurveyId] = useState<string>(SURVEY_CALENDAR[1].id);
  const [selectedMonthIdx, setSelectedMonthIdx] = useState<number | null>(null);

  const filteredSurveys = useMemo(() => {
    return SURVEY_CALENDAR.filter((item) => {
      const matchesCat = category === 'all' || item.category === category;
      if (!matchesCat) return false;
      if (selectedMonthIdx !== null) {
        return item.months[selectedMonthIdx] !== 'unsuitable';
      }
      return true;
    });
  }, [category, selectedMonthIdx]);

  const activeSurvey: SurveyScheduleItem =
    filteredSurveys.find((s) => s.id === selectedSurveyId) ??
    filteredSurveys[0] ??
    SURVEY_CALENDAR[0];

  const handleToggleMonth = (monthIdx: number) => {
    setSelectedMonthIdx((prev) => (prev === monthIdx ? null : monthIdx));
  };

  return (
    <section
      id="survey-calendar"
      className="py-20 lg:py-28 bg-white border-y border-[#DCE2DC]"
    >
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        {/* Heading + Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#1B4332] mb-2">
              UK Ecological Survey Calendar
            </p>
            <h2 className="font-display text-3xl lg:text-[40px] font-medium leading-[1.15] tracking-[-0.02em] text-[#141A16]">
              Plan ahead around seasonal wildlife windows.
            </h2>
            <p className="mt-3 text-sm lg:text-base text-[#4A564E] leading-relaxed">
              Protected species surveys are governed by biological seasons. Select a species row to
              inspect legal timing notes, or click any month header to filter surveys open that month.
            </p>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="group"
            aria-label="Filter surveys by discipline"
            className="flex flex-wrap items-center gap-1 p-1 bg-[#F1F3F1] rounded-lg border border-[#DCE2DC] self-start lg:self-end"
          >
            {FILTERS.map((f) => {
              const isActive = category === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setCategory(f.id)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-white text-[#141A16] shadow-xs'
                      : 'text-[#4A564E] hover:text-[#141A16]'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Non-hue-only Legend & Active Month Reset */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-5 text-xs text-[#4A564E]">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span className="inline-flex items-center gap-2">
              <span className="inline-flex items-center justify-center w-5 h-5 rounded font-mono text-[11px] bg-[#1B4332] text-white font-semibold">
                O
              </span>
              <span>Optimal window</span>
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="inline-flex items-center justify-center w-5 h-5 rounded font-mono text-[11px] bg-[#DCEAE2] text-[#1B4332] font-medium">
                S
              </span>
              <span>Sub-optimal / weather dependent</span>
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="inline-flex items-center justify-center w-5 h-5 rounded font-mono text-[11px] bg-[#F1F3F1] text-[#8E9B92]">
                —
              </span>
              <span>Outside standard season</span>
            </span>
          </div>

          {selectedMonthIdx !== null && (
            <button
              type="button"
              onClick={() => setSelectedMonthIdx(null)}
              className="text-xs font-semibold text-[#1B4332] hover:underline cursor-pointer"
            >
              Showing surveys active in {MONTHS[selectedMonthIdx]} · Clear month filter
            </button>
          )}
        </div>

        {/* Responsive Calendar Matrix */}
        <div className="overflow-x-auto border border-[#DCE2DC] rounded-xl bg-white">
          <table className="w-full min-w-[780px] border-collapse text-left">
            <thead>
              <tr className="border-b border-[#DCE2DC] bg-[#F8F9F8]">
                <th
                  scope="col"
                  className="py-3.5 pl-5 pr-4 text-xs font-semibold text-[#141A16] w-[300px]"
                >
                  Survey Type (Click row for guidance)
                </th>
                {MONTHS.map((month, idx) => {
                  const isMonthSelected = selectedMonthIdx === idx;
                  return (
                    <th key={month} scope="col" className="p-1.5 text-center w-11">
                      <button
                        type="button"
                        onClick={() => handleToggleMonth(idx)}
                        title={`Filter surveys available in ${month}`}
                        aria-pressed={isMonthSelected}
                        className={`w-full py-1.5 rounded font-mono tabular-nums text-xs transition-colors cursor-pointer ${
                          isMonthSelected
                            ? 'bg-[#1B4332] text-white font-semibold'
                            : 'text-[#4A564E] hover:bg-[#E6EFEA] hover:text-[#141A16]'
                        }`}
                      >
                        {month}
                      </button>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DCE2DC]">
              {filteredSurveys.map((item) => {
                const isSelected = activeSurvey?.id === item.id;
                return (
                  <tr
                    key={item.id}
                    onClick={() => setSelectedSurveyId(item.id)}
                    className={`transition-colors cursor-pointer ${
                      isSelected ? 'bg-[#F4F8F5]' : 'hover:bg-[#F8F9F8]'
                    }`}
                  >
                    <th scope="row" className="py-3.5 pl-5 pr-4 font-normal">
                      <button
                        type="button"
                        onClick={() => setSelectedSurveyId(item.id)}
                        className="text-left w-full cursor-pointer"
                      >
                        <span
                          className={`block text-sm ${
                            isSelected
                              ? 'font-semibold text-[#1B4332]'
                              : 'font-medium text-[#141A16]'
                          }`}
                        >
                          {item.species}
                        </span>
                        <span className="block text-xs text-[#4A564E] mt-0.5">
                          {item.categoryLabel}
                        </span>
                      </button>
                    </th>

                    {item.months.map((status, mIdx) => {
                      const meta = AVAILABILITY_META[status];
                      const isColHighlight = selectedMonthIdx === mIdx;
                      return (
                        <td
                          key={`${item.id}-${MONTHS[mIdx]}`}
                          className={`p-1.5 text-center ${
                            isColHighlight ? 'bg-[#E6EFEA]/60' : ''
                          }`}
                        >
                          <span
                            title={`${item.species} — ${MONTHS[mIdx]}: ${meta.label}`}
                            aria-label={`${MONTHS[mIdx]}: ${meta.label}`}
                            className={`inline-flex items-center justify-center w-8 h-8 rounded font-mono tabular-nums text-xs ${meta.cellClass}`}
                          >
                            {meta.code}
                          </span>
                        </td>
                      );
                    })}
                  </tr>
                );
              })}

              {filteredSurveys.length === 0 && (
                <tr>
                  <td colSpan={13} className="py-10 px-6 text-center text-sm text-[#4A564E]">
                    No surveys in this category are optimal or sub-optimal in{' '}
                    {selectedMonthIdx !== null ? MONTHS[selectedMonthIdx] : 'the selected period'}.{' '}
                    <button
                      type="button"
                      onClick={() => {
                        setCategory('all');
                        setSelectedMonthIdx(null);
                      }}
                      className="font-semibold text-[#1B4332] hover:underline cursor-pointer"
                    >
                      Reset filters
                    </button>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Inline Selected Survey Brief */}
        {activeSurvey && (
          <div className="mt-8 pt-7 border-t border-[#DCE2DC] grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-mono text-[#4A564E]">
                Selected Survey · {activeSurvey.categoryLabel}
              </p>
              <h3 className="font-display text-2xl font-medium text-[#141A16] mt-1">
                {activeSurvey.species}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#4A564E]">
                {activeSurvey.summary}
              </p>
            </div>

            <div className="lg:col-span-4 space-y-3 text-sm">
              <div>
                <p className="text-xs font-semibold text-[#141A16]">Planning advice</p>
                <p className="text-sm text-[#4A564E] mt-1 leading-relaxed">
                  {activeSurvey.planningTip}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold text-[#141A16]">Statutory basis</p>
                <p className="text-xs font-mono text-[#4A564E] mt-1">
                  {activeSurvey.legalFramework}
                </p>
              </div>
            </div>

            <div className="lg:col-span-3 flex lg:justify-end items-center lg:pt-2">
              <button
                type="button"
                onClick={() => onBookSurvey(activeSurvey.species)}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#1B4332] hover:bg-[#133124] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Enquire About Timing</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
