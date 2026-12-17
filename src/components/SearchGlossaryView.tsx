import React, { useMemo, useState } from 'react';
import { Bookmark, ChevronRight, Search, X } from 'lucide-react';
import { GLOSSARY_ENTRIES } from '../data/glossaryData';
import type { WikiArticle } from '../data/wikiData';
import { HeraldicShield } from './HeraldryIcons';

interface SearchGlossaryViewProps {
  articles: WikiArticle[];
  bookmarkedIds: string[];
  onOpenArticle: (id: string) => void;
}

type SearchFilter = 'all' | 'guides' | 'glossary' | 'saved';

export const SearchGlossaryView: React.FC<SearchGlossaryViewProps> = ({
  articles,
  bookmarkedIds,
  onOpenArticle,
}) => {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<SearchFilter>('all');

  const normalized = query.trim().toLowerCase();

  const matchedArticles = useMemo(() => {
    const base =
      filter === 'saved'
        ? articles.filter((a) => bookmarkedIds.includes(a.id))
        : articles;

    if (!normalized) return base;

    return base.filter((a) => {
      const inTitle = a.title.toLowerCase().includes(normalized);
      const inSub = a.subtitle.toLowerCase().includes(normalized);
      const inKeywords = a.keywords.some((k) => k.toLowerCase().includes(normalized));
      const inSections = a.sections.some(
        (s) =>
          s.heading.toLowerCase().includes(normalized) ||
          s.body.some((p) => p.toLowerCase().includes(normalized)) ||
          (s.bullets && s.bullets.some((b) => b.toLowerCase().includes(normalized)))
      );
      return inTitle || inSub || inKeywords || inSections;
    });
  }, [articles, bookmarkedIds, filter, normalized]);

  const matchedGlossary = useMemo(() => {
    if (!normalized) return GLOSSARY_ENTRIES;
    return GLOSSARY_ENTRIES.filter(
      (g) =>
        g.term.toLowerCase().includes(normalized) ||
        g.shortAnswer.toLowerCase().includes(normalized) ||
        g.howToHandle.toLowerCase().includes(normalized)
    );
  }, [normalized]);

  const showArticles = filter === 'all' || filter === 'guides' || filter === 'saved';
  const showGlossary = filter === 'all' || filter === 'glossary';

  return (
    <div className="space-y-6">
      {/* Search Bar & Filter Tabs */}
      <div className="rounded-xl border border-[#4E4028] bg-[#161310] p-4 sm:p-5 space-y-4">
        <div className="relative">
          <Search className="w-4 h-4 text-[#C8A252] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search offline wiki: Arbiter, Juror, Skip Off The Void, Trade Permit, Jyeeta..."
            className="w-full min-h-[46px] pl-10 pr-10 py-2.5 rounded-lg bg-[#110F0D] border border-[#4A3D26] focus:border-[#C8A252] focus:outline-none text-sm text-[#EFE8D8] placeholder:text-[#8D826E]"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-[#A69A84] hover:text-[#EFE8D8] cursor-pointer"
              aria-label="Clear search"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              { id: 'all', label: 'All Results' },
              { id: 'guides', label: `Wiki Guides (${articles.length})` },
              { id: 'glossary', label: `Quick Glossary (${GLOSSARY_ENTRIES.length})` },
              { id: 'saved', label: `Saved (${bookmarkedIds.length})` },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`min-h-[40px] px-3.5 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                filter === tab.id
                  ? 'bg-[#D8CEB8] text-[#141210] font-semibold'
                  : 'bg-[#1D1914] text-[#C8BFA9] border border-[#3E3320] hover:border-[#C8A252]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Articles List */}
      {showArticles && (
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg text-[#EFE8D8] font-semibold">
              {filter === 'saved' ? 'Saved Offline Guides' : 'Codex Guides & Reference'}
            </h2>
            <span className="text-xs font-mono text-[#A69A84] tabular-nums">
              {matchedArticles.length} entries
            </span>
          </div>

          {matchedArticles.length === 0 ? (
            <div className="p-6 rounded-xl border border-[#3E3320] bg-[#161310] text-center text-sm text-[#A69A84]">
              {filter === 'saved'
                ? 'No saved guides yet. Open any guide and tap "Save Guide" for quick offline access.'
                : 'No guides matched your search term. Try another keyword like "Combat", "Faen", or "Permit".'}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {matchedArticles.map((article) => {
                const isSaved = bookmarkedIds.includes(article.id);
                return (
                  <button
                    key={article.id}
                    type="button"
                    onClick={() => onOpenArticle(article.id)}
                    className="text-left p-4 rounded-xl border border-[#3E3320] bg-[#161310] hover:border-[#C8A252] transition-colors flex items-start justify-between gap-3 cursor-pointer"
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <HeraldicShield color={article.crestColor} size="sm" />
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 text-[11px] text-[#A69A84]">
                          <span className="text-[#C8A252]">{article.category}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono">{article.eraTiming}</span>
                        </div>
                        <div className="text-sm sm:text-base font-semibold text-[#EFE8D8] mt-0.5 truncate">
                          {article.title}
                        </div>
                        <div className="text-xs text-[#C8BFA9] mt-0.5 line-clamp-1">
                          {article.subtitle}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0 mt-1">
                      {isSaved && <Bookmark className="w-3.5 h-3.5 text-[#E5C16C] fill-current" />}
                      <ChevronRight className="w-4 h-4 text-[#9A855C]" />
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* Quick Glossary */}
      {showGlossary && (
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg text-[#EFE8D8] font-semibold">
              Quick Mechanics Glossary
            </h2>
            <span className="text-xs font-mono text-[#A69A84] tabular-nums">
              {matchedGlossary.length} terms
            </span>
          </div>

          {matchedGlossary.length === 0 ? (
            <div className="p-6 rounded-xl border border-[#3E3320] bg-[#161310] text-center text-sm text-[#A69A84]">
              No glossary terms matched "{query}".
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
              {matchedGlossary.map((entry) => (
                <div
                  key={entry.term}
                  className="p-4 rounded-xl border border-[#3E3320] bg-[#161310] space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-base text-[#E5C16C] font-semibold">
                      {entry.term}
                    </h3>
                    <span className="text-xs text-[#A69A84] shrink-0">{entry.category}</span>
                  </div>
                  <p className="text-sm text-[#EFE8D8] leading-relaxed">{entry.shortAnswer}</p>
                  <div className="pt-2 border-t border-[#2A2216] text-xs space-y-1 text-[#C8BFA9]">
                    <div>
                      <strong className="text-[#73B5F0]">When it matters:</strong> {entry.whenToCare}
                    </div>
                    <div>
                      <strong className="text-[#6CC49D]">What to do:</strong> {entry.howToHandle}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
};
