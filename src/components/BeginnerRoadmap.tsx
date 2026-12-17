import React from 'react';
import { ArrowRight, CheckSquare, Clock, ShieldAlert, Square } from 'lucide-react';
import { BEGINNER_TIMELINE, WIKI_ARTICLES } from '../data/wikiData';

interface BeginnerRoadmapProps {
  completedSteps: string[];
  onToggleStep: (stepId: string) => void;
  onOpenArticle: (articleId: string) => void;
}

export const BeginnerRoadmap: React.FC<BeginnerRoadmapProps> = ({
  completedSteps,
  onToggleStep,
  onOpenArticle,
}) => {
  const roadmapArticle = WIKI_ARTICLES.find((a) => a.id === 'pillar-roadmap');
  const checklist = roadmapArticle?.checklistSteps ?? [];
  const doneCount = checklist.filter((s) => completedSteps.includes(s.id)).length;

  return (
    <div className="space-y-8">
      {/* Header + Offline Progress Checklist */}
      <div className="rounded-xl border border-[#4E4028] bg-[#171411] p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#342B1C] pb-4">
          <div>
            <h2 className="font-display text-xl sm:text-2xl text-[#EFE8D8] font-semibold">
              Beginner Timeline: What To Do, When &amp; How
            </h2>
            <p className="mt-1 text-sm text-[#A69A84]">
              Follow these chronological phases by in-game calendar year (AE 210.00+) so your crew and ship stay ahead of galaxy scaling.
            </p>
          </div>
          <div className="text-left sm:text-right shrink-0">
            <div className="font-mono text-sm text-[#E5C16C] tabular-nums">
              {doneCount} / {checklist.length} Completed
            </div>
            <div className="text-xs text-[#A69A84]">Saved offline on device</div>
          </div>
        </div>

        {/* Interactive Checklist */}
        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-2.5">
          {checklist.map((item) => {
            const checked = completedSteps.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onToggleStep(item.id)}
                className={`min-h-[48px] text-left p-3 rounded-lg border flex items-start gap-3 transition-colors cursor-pointer ${
                  checked
                    ? 'bg-[#1D241E] border-[#386B4E] text-[#C8DFCE]'
                    : 'bg-[#1B1713] border-[#3B301E] text-[#EFE8D8] hover:border-[#8C7242]'
                }`}
              >
                {checked ? (
                  <CheckSquare className="w-4 h-4 text-[#6CC49D] shrink-0 mt-0.5" />
                ) : (
                  <Square className="w-4 h-4 text-[#9A855C] shrink-0 mt-0.5" />
                )}
                <div className="flex-1 min-w-0">
                  <div className={`text-sm font-medium ${checked ? 'line-through opacity-80' : ''}`}>
                    {item.text}
                  </div>
                  <div className="text-xs font-mono text-[#A69A84] mt-0.5">{item.when}</div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Chronological Phase Cards */}
      <div className="space-y-4">
        {BEGINNER_TIMELINE.map((phase) => (
          <article
            key={phase.id}
            className="rounded-xl border border-[#3E3320] bg-[#161310] p-5 sm:p-6 space-y-4"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#C8A252] font-mono">
                  <span>{phase.phaseLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 text-[#A69A84]">
                    <Clock className="w-3.5 h-3.5" />
                    {phase.years}
                  </span>
                </div>
                <h3 className="font-display text-lg sm:text-xl text-[#EFE8D8] font-semibold mt-1">
                  {phase.title}
                </h3>
                <p className="text-sm text-[#C8BFA9] mt-1">{phase.goal}</p>
              </div>
              <button
                type="button"
                onClick={() => onOpenArticle(phase.articleId)}
                className="min-h-[44px] px-4 py-2 rounded-md bg-[#241E17] border border-[#5B4B2E] hover:border-[#C8A252] text-xs sm:text-sm font-medium text-[#E5C16C] inline-flex items-center gap-2 transition-colors cursor-pointer shrink-0"
              >
                Open Guide
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 pt-2 border-t border-[#2E2619]">
              <div className="space-y-2">
                <h4 className="text-xs font-semibold tracking-wider text-[#E5C16C]">
                  What To Do
                </h4>
                <ul className="space-y-1.5 text-sm text-[#DED4BF]">
                  {phase.whatToDo.map((step) => (
                    <li key={step} className="flex items-start gap-2">
                      <span className="text-[#C8A252] mt-1">◆</span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-3">
                <div className="p-3.5 rounded-lg border border-[#3B301E] bg-[#1B1713]">
                  <h4 className="text-xs font-semibold tracking-wider text-[#73B5F0]">
                    How To Do It
                  </h4>
                  <p className="mt-1 text-sm text-[#DED4BF] leading-relaxed">
                    {phase.howToDoIt}
                  </p>
                </div>

                <div className="p-3.5 rounded-lg border border-[#5B2724] bg-[#1F1413] flex items-start gap-2.5">
                  <ShieldAlert className="w-4 h-4 text-[#E6827C] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-semibold tracking-wider text-[#E6827C]">
                      Common Mistake To Avoid
                    </h4>
                    <p className="mt-1 text-xs sm:text-sm text-[#E5C6C3] leading-relaxed">
                      {phase.avoid}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
