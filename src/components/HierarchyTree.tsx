import React, { useRef, useState } from 'react';
import { Bookmark, BookOpen, Check, ChevronRight, X } from 'lucide-react';
import type { WikiArticle } from '../data/wikiData';
import { CREST_PALETTE, HeraldicShield, NodeGlyph, StatusRimIcon } from './HeraldryIcons';

interface HierarchyTreeProps {
  articles: WikiArticle[];
  focusGroup: 'all' | 'beginner' | 'combat' | 'trade' | 'lore';
  selectedId: string;
  onSelectNode: (id: string) => void;
  onOpenArticle: (id: string) => void;
  bookmarkedIds: string[];
  onToggleBookmark: (id: string) => void;
}

export const HierarchyTree: React.FC<HierarchyTreeProps> = ({
  articles,
  focusGroup,
  selectedId,
  onSelectNode,
  onOpenArticle,
  bookmarkedIds,
  onToggleBookmark,
}) => {
  const [tierRail, setTierRail] = useState<0 | 1 | 2>(1);
  const [showPopover, setShowPopover] = useState<boolean>(true);
  const charterRef = useRef<HTMLDivElement>(null);
  const pillarsRef = useRef<HTMLDivElement>(null);
  const guidesRef = useRef<HTMLDivElement>(null);

  const rootNode = articles.find((a) => a.tier === 'charter') ?? articles[0];

  const pillarNodes = articles.filter((a) => {
    if (a.tier !== 'pillar') return false;
    if (focusGroup === 'all') return true;
    const childMatches = articles.some(
      (g) => g.parentId === a.id && g.focusGroup === focusGroup
    );
    return a.focusGroup === focusGroup || childMatches;
  });

  const guideNodes = articles.filter((a) => {
    if (a.tier !== 'guide') return false;
    if (focusGroup === 'all') return true;
    return a.focusGroup === focusGroup || pillarNodes.some((p) => p.id === a.parentId);
  });

  const selectedArticle =
    articles.find((a) => a.id === selectedId) ?? pillarNodes[0] ?? rootNode;

  const jumpToTier = (idx: 0 | 1 | 2) => {
    setTierRail(idx);
    const target = idx === 0 ? charterRef.current : idx === 1 ? pillarsRef.current : guidesRef.current;
    target?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const renderMedallion = (node: WikiArticle, isRoot = false) => {
    const isSelected = selectedArticle.id === node.id;
    const palette = CREST_PALETTE[node.crestColor];

    return (
      <div key={node.id} className="relative flex flex-col items-center group">
        <button
          type="button"
          onClick={() => {
            onSelectNode(node.id);
            setShowPopover(true);
          }}
          className={`relative flex items-center justify-center rounded-full transition-transform duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#E5C16C] ${
            isRoot ? 'w-20 h-20 sm:w-24 sm:h-24' : 'w-16 h-16 sm:w-20 sm:h-20'
          } ${isSelected ? 'scale-105' : 'hover:scale-105'}`}
          style={{
            boxShadow: isSelected
              ? `0 0 28px ${palette.ringGlow}, 0 0 0 2px #EFE8D8`
              : `0 6px 18px rgba(0,0,0,0.65)`,
          }}
          aria-label={`Select ${node.title}`}
        >
          {/* Outer Brass Ring */}
          <span
            className={`absolute inset-0 rounded-full border-2 transition-colors ${
              isSelected ? 'border-[#E5C16C]' : 'border-[#9B7E43] group-hover:border-[#D6B46C]'
            }`}
          />
          {/* Inner Hairline Ring */}
          <span className="absolute inset-1.5 rounded-full border border-[#5B4B2E] bg-gradient-to-b from-[#25201A] to-[#12100E]" />

          {/* Center Glyph */}
          <span className="relative z-10 flex items-center justify-center">
            <NodeGlyph
              glyph={node.glyph}
              className={`${
                isRoot ? 'w-8 h-8 sm:w-9 sm:h-9' : 'w-6 h-6 sm:w-7 sm:h-7'
              } ${isSelected ? 'text-[#E5C16C]' : 'text-[#DED4BF]'}`}
            />
          </span>

          {/* Left-Pinned Heraldic Crest Shield */}
          <span className="absolute -left-2.5 top-1/2 -translate-y-1/2 z-20 pointer-events-none">
            <HeraldicShield color={node.crestColor} crown={isRoot} size={isRoot ? 'md' : 'sm'} />
          </span>

          {/* Right-Pinned Status Rim Icon */}
          <span className="absolute -right-1.5 top-1/2 -translate-y-1/2 z-20 pointer-events-none">
            <StatusRimIcon status={node.statusSymbol} />
          </span>
        </button>

        {/* Clean Title Below Medallion */}
        <button
          type="button"
          onClick={() => {
            onSelectNode(node.id);
            setShowPopover(true);
          }}
          className="mt-2 max-w-[128px] text-center cursor-pointer"
        >
          <span
            className={`block text-xs font-medium leading-tight transition-colors ${
              isSelected ? 'text-[#E5C16C]' : 'text-[#D8CEB8] group-hover:text-[#EFE8D8]'
            }`}
          >
            {node.title}
          </span>
        </button>
      </div>
    );
  };

  const isBookmarked = bookmarkedIds.includes(selectedArticle.id);

  return (
    <div className="relative rounded-xl border border-[#3E3320] bg-[#14110E] overflow-hidden">
      {/* Subtle Ambient Heraldic Star-Compass Backdrop */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06] flex items-center justify-center"
        aria-hidden="true"
      >
        <svg viewBox="0 0 400 400" className="w-[460px] h-[460px] text-[#C8A252]">
          <circle cx="200" cy="200" r="165" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="200" cy="200" r="120" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="6 6" />
          <path d="M200 20 L226 174 L380 200 L226 226 L200 380 L174 226 L20 200 L174 174 Z" fill="currentColor" />
        </svg>
      </div>

      <div className="relative z-10 flex">
        {/* Main Hierarchy Canvas */}
        <div className="flex-1 px-4 sm:px-8 py-6 sm:py-8 space-y-6">
          {/* TIER 1: CHARTER */}
          <div ref={charterRef} className="relative flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="sm:w-24 shrink-0">
              <span className="font-display text-xs tracking-wider text-[#9A855C]">Charter</span>
            </div>
            <div className="flex-1 flex justify-center">{renderMedallion(rootNode, true)}</div>
          </div>

          {/* Orthogonal Connector Line Tier 1 -> Tier 2 */}
          <div className="hidden sm:flex items-center pl-24" aria-hidden="true">
            <div className="w-full flex flex-col items-center">
              <div className="w-px h-5 bg-[#7A6336]" />
              <div className="w-3/4 h-px bg-[#7A6336] relative">
                <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rotate-45 bg-[#C8A252]" />
                <span className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 w-2 h-2 rotate-45 bg-[#C8A252]" />
                <span className="absolute right-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rotate-45 bg-[#C8A252]" />
              </div>
            </div>
          </div>

          {/* TIER 2: PILLARS */}
          <div ref={pillarsRef} className="relative flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="sm:w-24 shrink-0">
              <span className="font-display text-xs tracking-wider text-[#9A855C]">Pillars</span>
            </div>
            <div className="flex-1 flex flex-wrap items-start justify-center gap-6 sm:gap-8">
              {pillarNodes.map((pillar) => renderMedallion(pillar))}
            </div>
          </div>

          {/* Orthogonal Connector Line Tier 2 -> Tier 3 */}
          <div className="hidden sm:flex items-center pl-24" aria-hidden="true">
            <div className="w-full flex flex-col items-center">
              <div className="w-px h-5 bg-[#7A6336]" />
              <div className="w-5/6 h-px bg-[#7A6336] relative">
                <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rotate-45 bg-[#C8A252]" />
                <span className="absolute left-1/3 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rotate-45 bg-[#C8A252]" />
                <span className="absolute left-2/3 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rotate-45 bg-[#C8A252]" />
                <span className="absolute right-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rotate-45 bg-[#C8A252]" />
              </div>
            </div>
          </div>

          {/* TIER 3: ESSENTIAL GUIDES */}
          <div ref={guidesRef} className="relative flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="sm:w-24 shrink-0">
              <span className="font-display text-xs tracking-wider text-[#9A855C]">Guides</span>
            </div>
            <div className="flex-1 flex flex-wrap items-start justify-center gap-5 sm:gap-7">
              {guideNodes.map((guide) => renderMedallion(guide))}
            </div>
          </div>
        </div>

        {/* Right-Edge Vertical Tier Rail (echoing screenshot's right scale rail) */}
        <div className="hidden lg:flex flex-col items-center justify-center w-12 border-l border-[#2B2317] bg-[#12100D]/80 py-8 gap-3 shrink-0">
          {[0, 1, 2].map((idx) => {
            const active = tierRail === idx;
            const labels = ['Charter', 'Pillars', 'Guides'];
            return (
              <button
                key={labels[idx]}
                type="button"
                onClick={() => jumpToTier(idx as 0 | 1 | 2)}
                title={`Jump to ${labels[idx]}`}
                className="group flex flex-col items-center gap-2 py-2 cursor-pointer"
              >
                <span
                  className={`w-3 h-3 rotate-45 border transition-colors ${
                    active
                      ? 'bg-[#E5C16C] border-[#EFE8D8]'
                      : 'bg-[#1D1914] border-[#6E5A35] group-hover:border-[#C8A252]'
                  }`}
                />
                {idx < 2 && <span className="w-px h-10 bg-[#4A3D26]" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Floating Detail Inspector Card (matching screenshot's "Thomas Dean" tooltip panel) */}
      {showPopover && (
        <div className="border-t border-[#4B3E26] bg-[#181410]/95 backdrop-blur-md p-4 sm:px-8 sm:py-5">
          <div className="max-w-4xl mx-auto flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div className="flex-1 space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <HeraldicShield color={selectedArticle.crestColor} size="md" />
                  <div>
                    <h3 className="font-display text-lg sm:text-xl text-[#EFE8D8] font-semibold leading-tight">
                      {selectedArticle.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#A69A84]">
                      {selectedArticle.subtitle}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowPopover(false)}
                  className="p-2 text-[#8D826E] hover:text-[#EFE8D8] rounded cursor-pointer lg:hidden"
                  aria-label="Hide summary panel"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Leader-line Key-Value Summary Table */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2 text-xs sm:text-sm">
                {selectedArticle.tooltipMeta.map((row) => (
                  <div key={row.label} className="flex items-baseline gap-2">
                    <span className="text-[#A69A84] shrink-0">{row.label}</span>
                    <span className="flex-1 border-b border-dotted border-[#4A3D26]" />
                    <span
                      className={`font-medium shrink-0 ${
                        row.highlight === 'gold'
                          ? 'text-[#E5C16C]'
                          : row.highlight === 'blue'
                          ? 'text-[#73B5F0]'
                          : row.highlight === 'crimson'
                          ? 'text-[#E6827C]'
                          : row.highlight === 'emerald'
                          ? 'text-[#6CC49D]'
                          : 'text-[#EFE8D8]'
                      }`}
                    >
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => onToggleBookmark(selectedArticle.id)}
                className={`min-h-[44px] px-4 py-2 rounded-md border text-xs sm:text-sm font-medium inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap ${
                  isBookmarked
                    ? 'bg-[#2A2318] border-[#C8A252] text-[#E5C16C]'
                    : 'bg-[#1D1915] border-[#4A3D26] text-[#D8CEB8] hover:border-[#C8A252]'
                }`}
              >
                {isBookmarked ? <Check className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
                {isBookmarked ? 'Saved' : 'Save Guide'}
              </button>
              <button
                type="button"
                onClick={() => onOpenArticle(selectedArticle.id)}
                className="min-h-[44px] px-5 py-2 rounded-md bg-[#D8CEB8] hover:bg-[#EFE8D8] text-[#141210] text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
              >
                <BookOpen className="w-4 h-4" />
                Read Full Guide
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
