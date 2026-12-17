import React from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Bookmark,
  Check,
  Clock,
  Compass,
  Lightbulb,
} from 'lucide-react';
import type { WikiArticle } from '../data/wikiData';
import { HeraldicShield } from './HeraldryIcons';
import { VisualScreenGuide } from './VisualScreenGuide';

interface ArticleReaderProps {
  article: WikiArticle;
  relatedArticles: WikiArticle[];
  isBookmarked: boolean;
  onToggleBookmark: (id: string) => void;
  onBack: () => void;
  onSelectArticle: (id: string) => void;
}

export const ArticleReader: React.FC<ArticleReaderProps> = ({
  article,
  relatedArticles,
  isBookmarked,
  onToggleBookmark,
  onBack,
  onSelectArticle,
}) => {
  return (
    <div className="space-y-6">
      {/* Top Action Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="min-h-[44px] px-4 py-2 rounded-md border border-[#4A3D26] bg-[#1B1713] hover:border-[#C8A252] text-sm font-medium text-[#EFE8D8] inline-flex items-center gap-2 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 text-[#C8A252]" />
          Back to Codex
        </button>

        <button
          type="button"
          onClick={() => onToggleBookmark(article.id)}
          className={`min-h-[44px] px-4 py-2 rounded-md border text-sm font-medium inline-flex items-center gap-2 transition-colors cursor-pointer ${
            isBookmarked
              ? 'bg-[#2A2318] border-[#C8A252] text-[#E5C16C]'
              : 'bg-[#1B1713] border-[#4A3D26] text-[#D8CEB8] hover:border-[#C8A252]'
          }`}
        >
          {isBookmarked ? <Check className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
          {isBookmarked ? 'Saved Offline' : 'Save Guide'}
        </button>
      </div>

      {/* Main Article Header Card */}
      <article className="rounded-xl border border-[#4E4028] bg-[#161310] overflow-hidden">
        <div className="p-5 sm:p-8 border-b border-[#342B1C] bg-gradient-to-b from-[#1E1914] to-[#161310]">
          <div className="flex items-start gap-4">
            <HeraldicShield
              color={article.crestColor}
              crown={article.tier === 'charter'}
              size="lg"
            />
            <div className="min-w-0 flex-1">
              {/* Unboxed Clean Metadata */}
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#A69A84]">
                <span className="text-[#E5C16C] font-medium">{article.category}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono">{article.eraTiming}</span>
                <span aria-hidden="true">·</span>
                <span>{article.difficulty}</span>
                <span aria-hidden="true">·</span>
                <span>{article.readTime}</span>
              </div>

              <h1 className="font-display text-2xl sm:text-3xl text-[#EFE8D8] font-semibold mt-2">
                {article.title}
              </h1>
              <p className="text-sm sm:text-base text-[#C8BFA9] mt-1">
                {article.subtitle}
              </p>
            </div>
          </div>

          {/* Quick Leader-Rule Summary Grid */}
          <div className="mt-6 pt-4 border-t border-[#342B1C] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-2 text-xs sm:text-sm">
            {article.tooltipMeta.map((row) => (
              <div key={row.label} className="flex items-baseline gap-2">
                <span className="text-[#A69A84] shrink-0">{row.label}</span>
                <span className="flex-1 border-b border-dotted border-[#4A3D26]" />
                <span className="text-[#EFE8D8] font-medium shrink-0">{row.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Visual In-Game Screen Guide (if attached) */}
        {article.visualScreenId && (
          <div className="p-5 sm:p-8 border-b border-[#342B1C] bg-[#13110E]">
            <VisualScreenGuide screenId={article.visualScreenId} />
          </div>
        )}

        {/* Prose & Reference Tables */}
        <div className="p-5 sm:p-8 space-y-8">
          {article.sections.map((section) => (
            <section key={section.heading} className="space-y-3.5 max-w-3xl">
              <h2 className="font-display text-lg sm:text-xl text-[#E5C16C] font-semibold">
                {section.heading}
              </h2>

              {section.body.map((para, idx) => (
                <p
                  key={idx}
                  className="text-[15px] sm:text-base text-[#DED4BF] leading-relaxed tracking-[0.005em]"
                >
                  {para}
                </p>
              ))}

              {section.bullets && (
                <ul className="space-y-2 pt-1">
                  {section.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex items-start gap-2.5 text-[15px] text-[#EFE8D8] leading-relaxed"
                    >
                      <span className="text-[#C8A252] mt-1.5 text-xs">◆</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}

              {section.table && (
                <div className="mt-4 overflow-x-auto rounded-lg border border-[#3E3320] bg-[#12100D]">
                  <table className="w-full text-left border-collapse text-xs sm:text-sm">
                    <thead>
                      <tr className="border-b border-[#3E3320] bg-[#1B1712] text-[#E5C16C]">
                        {section.table.headers.map((h) => (
                          <th key={h} className="py-2.5 px-3.5 font-semibold whitespace-nowrap">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#292216]">
                      {section.table.rows.map((row, rIdx) => (
                        <tr key={rIdx} className="hover:bg-[#1A1611] transition-colors">
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`py-2.5 px-3.5 tabular-nums ${
                                cIdx === 0
                                  ? 'font-medium text-[#EFE8D8] whitespace-nowrap'
                                  : 'text-[#C8BFA9]'
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {section.tip && (
                <div
                  className={`mt-4 p-4 rounded-lg border flex items-start gap-3 ${
                    section.tip.variant === 'warning'
                      ? 'border-[#6E2A26] bg-[#211413]'
                      : section.tip.variant === 'timing'
                      ? 'border-[#2D4B66] bg-[#131B22]'
                      : 'border-[#5B4B2E] bg-[#1D1812]'
                  }`}
                >
                  {section.tip.variant === 'warning' ? (
                    <AlertTriangle className="w-5 h-5 text-[#E6827C] shrink-0 mt-0.5" />
                  ) : section.tip.variant === 'timing' ? (
                    <Clock className="w-5 h-5 text-[#73B5F0] shrink-0 mt-0.5" />
                  ) : (
                    <Lightbulb className="w-5 h-5 text-[#E5C16C] shrink-0 mt-0.5" />
                  )}
                  <div>
                    <div className="font-display text-sm font-semibold text-[#EFE8D8]">
                      {section.tip.title}
                    </div>
                    <p className="mt-1 text-sm text-[#DED4BF] leading-relaxed">
                      {section.tip.text}
                    </p>
                  </div>
                </div>
              )}
            </section>
          ))}
        </div>
      </article>

      {/* Related Guides */}
      {relatedArticles.length > 0 && (
        <div className="space-y-3">
          <h3 className="font-display text-base text-[#EFE8D8] font-semibold">
            Related Guides in This Branch
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {relatedArticles.map((rel) => (
              <button
                key={rel.id}
                type="button"
                onClick={() => onSelectArticle(rel.id)}
                className="text-left p-4 rounded-xl border border-[#3E3320] bg-[#161310] hover:border-[#C8A252] transition-colors flex items-start gap-3 cursor-pointer"
              >
                <HeraldicShield color={rel.crestColor} size="sm" />
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-[#EFE8D8] truncate">
                    {rel.title}
                  </div>
                  <div className="text-xs text-[#A69A84] mt-0.5 truncate">
                    {rel.subtitle}
                  </div>
                  <div className="text-[11px] font-mono text-[#C8A252] mt-1.5 flex items-center gap-1">
                    <Compass className="w-3 h-3" />
                    {rel.eraTiming}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
