import React, { useState } from 'react';
import { Anchor, Compass, Cpu, Eye, Radio, Swords, Users } from 'lucide-react';
import type { VisualScreenId } from '../data/wikiData';
import { SCREEN_GUIDES, VisualScreenGuide } from './VisualScreenGuide';

const SCREEN_TABS: { id: VisualScreenId; label: string; icon: React.ReactNode }[] = [
  { id: 'ship-combat', label: 'Ship Combat', icon: <Anchor className="w-4 h-4" /> },
  { id: 'crew-combat', label: 'Crew 4v4', icon: <Swords className="w-4 h-4" /> },
  { id: 'orbital-ops', label: 'Orbital Cards', icon: <Radio className="w-4 h-4" /> },
  { id: 'ship-components', label: 'Ship Refit', icon: <Cpu className="w-4 h-4" /> },
  { id: 'star-map', label: 'Star Map', icon: <Compass className="w-4 h-4" /> },
  { id: 'contact-services', label: 'Contacts', icon: <Users className="w-4 h-4" /> },
];

export const VisualGalleryView: React.FC = () => {
  const [selectedScreen, setSelectedScreen] = useState<VisualScreenId>('ship-combat');

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-[#4E4028] bg-[#161310] p-5 sm:p-6 space-y-4">
        <div className="flex items-start gap-3">
          <Eye className="w-5 h-5 text-[#C8A252] shrink-0 mt-0.5" />
          <div>
            <h2 className="font-display text-xl sm:text-2xl text-[#EFE8D8] font-semibold">
              Interactive In-Game Screen Walkthroughs
            </h2>
            <p className="text-sm text-[#A69A84] mt-1">
              Study each game screen layout offline. Tap any numbered marker inside the tactical diagram to see what every meter means and what action to take.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {SCREEN_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSelectedScreen(tab.id)}
              className={`min-h-[42px] px-3.5 py-2 rounded-md text-xs sm:text-sm font-medium inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap ${
                selectedScreen === tab.id
                  ? 'bg-[#D8CEB8] text-[#141210] font-semibold'
                  : 'bg-[#1D1914] text-[#C8BFA9] border border-[#4A3D26] hover:border-[#C8A252]'
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <VisualScreenGuide screenId={selectedScreen} />

      <div className="text-xs text-[#A69A84] px-1">
        Viewing: {SCREEN_GUIDES[selectedScreen].title} · All diagrams work 100% offline with crisp vector clarity.
      </div>
    </div>
  );
};
