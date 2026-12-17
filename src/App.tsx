/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useMemo, useState } from 'react';
import {
  ChevronDown,
  Clock,
  Compass,
  Eye,
  GitBranch,
  Search,
} from 'lucide-react';
import { ArticleReader } from './components/ArticleReader';
import { BeginnerRoadmap } from './components/BeginnerRoadmap';
import { HeraldicShield } from './components/HeraldryIcons';
import { HierarchyTree } from './components/HierarchyTree';
import { OfflineIndicator } from './components/PWAInstallButton';
import { SearchGlossaryView } from './components/SearchGlossaryView';
import { VisualGalleryView } from './components/VisualGalleryView';
import { FOCUS_VIEWS, WIKI_ARTICLES } from './data/wikiData';

type MainTab = 'hierarchy' | 'roadmap' | 'screens' | 'search';
type HierarchyDisplayMode = 'tree' | 'index';

const STORAGE_BOOKMARKS = 'st_codex_bookmarks_v1';
const STORAGE_CHECKLIST = 'st_codex_checklist_v1';

export default function App() {
  const [activeTab, setActiveTab] = useState<MainTab>('hierarchy');
  const [hierarchyMode, setHierarchyMode] = useState<HierarchyDisplayMode>('tree');
  const [focusGroup, setFocusGroup] = useState<'all' | 'beginner' | 'combat' | 'trade' | 'lore'>('all');
  const [selectedNodeId, setSelectedNodeId] = useState<string>('pillar-roadmap');
  const [openArticleId, setOpenArticleId] = useState<string | null>(null);
  const [showFocusMenu, setShowFocusMenu] = useState(false);

  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_BOOKMARKS);
      return raw ? (JSON.parse(raw) as string[]) : ['pillar-roadmap', 'guide-first-turns'];
    } catch {
      return ['pillar-roadmap', 'guide-first-turns'];
    }
  });

  const [completedSteps, setCompletedSteps] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_CHECKLIST);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_BOOKMARKS, JSON.stringify(bookmarkedIds));
    } catch {
      // ignore storage quota errors
    }
  }, [bookmarkedIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CHECKLIST, JSON.stringify(completedSteps));
    } catch {
      // ignore storage quota errors
    }
  }, [completedSteps]);

  const toggleBookmark = (id: string) => {
    setBookmarkedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleStep = (stepId: string) => {
    setCompletedSteps((prev) =>
      prev.includes(stepId) ? prev.filter((item) => item !== stepId) : [...prev, stepId]
    );
  };

  const openArticle = (id: string) => {
    setOpenArticleId(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentFocus = FOCUS_VIEWS.find((f) => f.id === focusGroup) ?? FOCUS_VIEWS[0];

  const openArticleObj = useMemo(
    () => (openArticleId ? WIKI_ARTICLES.find((a) => a.id === openArticleId) ?? null : null),
    [openArticleId]
  );

  const relatedArticles = useMemo(() => {
    if (!openArticleObj) return [];
    return WIKI_ARTICLES.filter(
      (a) =>
        a.id !== openArticleObj.id &&
        (a.parentId === openArticleObj.id ||
          (openArticleObj.parentId && a.parentId === openArticleObj.parentId) ||
          a.id === openArticleObj.parentId)
    ).slice(0, 6);
  }, [openArticleObj]);

  const switchMainTab = (tab: MainTab) => {
    setOpenArticleId(null);
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#13110F] text-[#EFE8D8] flex flex-col selection:bg-[#C8A252]/30 selection:text-[#EFE8D8]">
      {/* Top Navigation Bar (Strict 3-zone desktop contract, compact mobile bar) */}
      <header className="sticky top-0 z-40 h-14 border-b border-[#342B1C] bg-[#14110E]/95 backdrop-blur-md">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Title */}
          <button
            type="button"
            onClick={() => switchMainTab('hierarchy')}
            className="font-display text-base sm:text-lg font-semibold tracking-wide text-[#C8A252] hover:text-[#E5C16C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Star Traders Codex
          </button>

          {/* Zone 2: Clean Text Nav Links (Desktop) */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-[#C8BFA9]">
            <button
              type="button"
              onClick={() => switchMainTab('hierarchy')}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'hierarchy' && !openArticleObj
                  ? 'border-[#C8A252] text-[#EFE8D8]'
                  : 'border-transparent hover:text-[#EFE8D8]'
              }`}
            >
              Hierarchy
            </button>
            <button
              type="button"
              onClick={() => switchMainTab('roadmap')}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'roadmap' && !openArticleObj
                  ? 'border-[#C8A252] text-[#EFE8D8]'
                  : 'border-transparent hover:text-[#EFE8D8]'
              }`}
            >
              Beginner Guide
            </button>
            <button
              type="button"
              onClick={() => switchMainTab('screens')}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'screens' && !openArticleObj
                  ? 'border-[#C8A252] text-[#EFE8D8]'
                  : 'border-transparent hover:text-[#EFE8D8]'
              }`}
            >
              Visual Screens
            </button>
            <button
              type="button"
              onClick={() => switchMainTab('search')}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'search' && !openArticleObj
                  ? 'border-[#C8A252] text-[#EFE8D8]'
                  : 'border-transparent hover:text-[#EFE8D8]'
              }`}
            >
              Search &amp; Glossary
            </button>
          </nav>

          {/* Zone 3: Quick Search Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => switchMainTab('search')}
              className="min-h-[38px] px-3.5 py-1.5 rounded-md border border-[#4A3D26] bg-[#1B1713] hover:border-[#C8A252] text-xs font-medium text-[#EFE8D8] inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Search className="w-3.5 h-3.5 text-[#C8A252]" />
              Search
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 pt-5 pb-24 md:pb-12 space-y-6">
        {openArticleObj ? (
          <ArticleReader
            article={openArticleObj}
            relatedArticles={relatedArticles}
            isBookmarked={bookmarkedIds.includes(openArticleObj.id)}
            onToggleBookmark={toggleBookmark}
            onBack={() => setOpenArticleId(null)}
            onSelectArticle={openArticle}
          />
        ) : (
          <>
            {activeTab === 'hierarchy' && (
              <div className="space-y-5">
                {/* Sub-header Focus Selector & Segmented Mode Switcher (matching screenshot) */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#342B1C] pb-4">
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setShowFocusMenu((v) => !v)}
                      className="flex items-center gap-3 text-left group cursor-pointer"
                    >
                      <HeraldicShield color="crimson" crown size="md" />
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-display text-base sm:text-lg font-semibold text-[#EFE8D8] group-hover:text-[#E5C16C] transition-colors">
                            {currentFocus.name}
                          </span>
                          <ChevronDown className="w-4 h-4 text-[#C8A252]" />
                        </div>
                        <div className="text-xs text-[#A69A84]">
                          {currentFocus.subtitle}
                        </div>
                      </div>
                    </button>

                    {showFocusMenu && (
                      <div className="absolute left-0 top-full mt-2 w-72 sm:w-80 z-30 rounded-lg border border-[#5B4B2E] bg-[#1A1612] shadow-2xl py-1.5">
                        {FOCUS_VIEWS.map((view) => (
                          <button
                            key={view.id}
                            type="button"
                            onClick={() => {
                              setFocusGroup(view.id);
                              setShowFocusMenu(false);
                            }}
                            className={`w-full text-left px-4 py-2.5 transition-colors cursor-pointer ${
                              focusGroup === view.id
                                ? 'bg-[#282118] text-[#E5C16C]'
                                : 'text-[#DED4BF] hover:bg-[#221C15]'
                            }`}
                          >
                            <div className="text-sm font-medium">{view.name}</div>
                            <div className="text-xs text-[#A69A84] mt-0.5">{view.subtitle}</div>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Segmented View Switcher (echoing De Facto | De Jure) */}
                  <div className="flex items-center gap-3 self-start sm:self-auto">
                    <span className="text-xs font-display text-[#C8A252]">View</span>
                    <div className="inline-flex rounded border border-[#5B4B2E] overflow-hidden bg-[#181410]">
                      <button
                        type="button"
                        onClick={() => setHierarchyMode('tree')}
                        className={`min-h-[38px] px-4 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                          hierarchyMode === 'tree'
                            ? 'bg-[#D8CEB8] text-[#141210] font-semibold'
                            : 'text-[#C8BFA9] hover:text-[#EFE8D8]'
                        }`}
                      >
                        Hierarchy Tree
                      </button>
                      <button
                        type="button"
                        onClick={() => setHierarchyMode('index')}
                        className={`min-h-[38px] px-4 py-1.5 text-xs font-medium border-l border-[#4A3D26] transition-colors cursor-pointer whitespace-nowrap ${
                          hierarchyMode === 'index'
                            ? 'bg-[#D8CEB8] text-[#141210] font-semibold'
                            : 'text-[#C8BFA9] hover:text-[#EFE8D8]'
                        }`}
                      >
                        Guide Index
                      </button>
                    </div>
                  </div>
                </div>

                {hierarchyMode === 'tree' ? (
                  <HierarchyTree
                    articles={WIKI_ARTICLES}
                    focusGroup={focusGroup}
                    selectedId={selectedNodeId}
                    onSelectNode={setSelectedNodeId}
                    onOpenArticle={openArticle}
                    bookmarkedIds={bookmarkedIds}
                    onToggleBookmark={toggleBookmark}
                  />
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {WIKI_ARTICLES.filter(
                      (a) => focusGroup === 'all' || a.focusGroup === focusGroup || a.tier === 'charter'
                    ).map((article) => (
                      <button
                        key={article.id}
                        type="button"
                        onClick={() => openArticle(article.id)}
                        className="text-left p-5 rounded-xl border border-[#3E3320] bg-[#161310] hover:border-[#C8A252] transition-colors flex flex-col justify-between gap-4 cursor-pointer"
                      >
                        <div className="space-y-2.5">
                          <div className="flex items-start gap-3">
                            <HeraldicShield
                              color={article.crestColor}
                              crown={article.tier === 'charter'}
                              size="sm"
                            />
                            <div className="min-w-0">
                              <div className="text-[11px] text-[#C8A252]">{article.category}</div>
                              <h3 className="font-display text-base font-semibold text-[#EFE8D8] mt-0.5">
                                {article.title}
                              </h3>
                            </div>
                          </div>
                          <p className="text-xs sm:text-sm text-[#C8BFA9] leading-relaxed">
                            {article.subtitle}
                          </p>
                        </div>

                        <div className="pt-3 border-t border-[#2B2317] flex items-center justify-between text-xs text-[#A69A84] font-mono">
                          <span>{article.eraTiming}</span>
                          <span>{article.readTime}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                )}

                {/* Quick Jump Strip to Beginner Guide & Visual Screens */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <button
                    type="button"
                    onClick={() => switchMainTab('roadmap')}
                    className="text-left p-4 rounded-xl border border-[#4E4028] bg-[#181410] hover:border-[#C8A252] transition-colors flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <Clock className="w-5 h-5 text-[#E5C16C] shrink-0" />
                      <div>
                        <div className="font-display text-sm sm:text-base font-semibold text-[#EFE8D8]">
                          Beginner Timeline: What To Do &amp; When
                        </div>
                        <div className="text-xs text-[#A69A84]">
                          Step-by-step chronological guide from Turn 1 to Jyeeta Era
                        </div>
                      </div>
                    </div>
                    <span className="text-xs font-medium text-[#E5C16C] shrink-0">Open →</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => switchMainTab('screens')}
                    className="text-left p-4 rounded-xl border border-[#4E4028] bg-[#181410] hover:border-[#C8A252] transition-colors flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <Eye className="w-5 h-5 text-[#73B5F0] shrink-0" />
                      <div>
                        <div className="font-display text-sm sm:text-base font-semibold text-[#EFE8D8]">
                          Annotated In-Game Screen Diagrams
                        </div>
                        <div className="text-xs text-[#A69A84]">
                          Visual breakdowns of Ship Combat, 4v4 Crew, Cards &amp; Star Map
                        </div>
                      </div>
                    </div>
                    <span className="text-xs font-medium text-[#73B5F0] shrink-0">Inspect →</span>
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'roadmap' && (
              <BeginnerRoadmap
                completedSteps={completedSteps}
                onToggleStep={toggleStep}
                onOpenArticle={openArticle}
              />
            )}

            {activeTab === 'screens' && <VisualGalleryView />}

            {activeTab === 'search' && (
              <SearchGlossaryView
                articles={WIKI_ARTICLES}
                bookmarkedIds={bookmarkedIds}
                onOpenArticle={openArticle}
              />
            )}
          </>
        )}
      </main>

      {/* Ornamental Brass Divider Footer (Desktop) */}
      <footer className="hidden md:block border-t border-[#2B2317] py-4 px-6 text-center text-xs text-[#8D826E]">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <span className="inline-flex items-center gap-2">
            <Compass className="w-3.5 h-3.5 text-[#9A855C]" />
            Star Traders: Frontiers Offline Codex
          </span>
          <span>All guides, timelines &amp; diagrams cached locally for offline play</span>
        </div>
      </footer>

      {/* Mobile Fixed Bottom Thumb Navigation Bar (60px height, stays under 15% mobile sticky cap) */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 h-[60px] bg-[#14110E]/95 backdrop-blur-md border-t border-[#3E3320] grid grid-cols-4 items-center"
      >
        {(
          [
            { id: 'hierarchy', label: 'Hierarchy', icon: GitBranch },
            { id: 'roadmap', label: 'Beginner', icon: Clock },
            { id: 'screens', label: 'Screens', icon: Eye },
            { id: 'search', label: 'Search', icon: Search },
          ] as const
        ).map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id && !openArticleObj;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => switchMainTab(item.id)}
              className={`h-full flex flex-col items-center justify-center gap-1 transition-colors cursor-pointer ${
                active ? 'text-[#E5C16C]' : 'text-[#9A855C] hover:text-[#EFE8D8]'
              }`}
            >
              <Icon className="w-5 h-5" strokeWidth={active ? 2.2 : 1.7} />
              <span className="text-[11px] font-medium tracking-tight">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <OfflineIndicator />
    </div>
  );
}
