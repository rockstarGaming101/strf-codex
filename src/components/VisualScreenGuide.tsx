import React, { useState } from 'react';
import { Eye, Info } from 'lucide-react';
import type { VisualScreenId } from '../data/wikiData';

interface Hotspot {
  id: number;
  label: string;
  whatItIs: string;
  whatToDo: string;
}

interface ScreenMeta {
  id: VisualScreenId;
  title: string;
  subtitle: string;
  hotspots: Hotspot[];
}

export const SCREEN_GUIDES: Record<VisualScreenId, ScreenMeta> = {
  'ship-combat': {
    id: 'ship-combat',
    title: 'In-Game Screen Guide: Ship Combat HUD',
    subtitle: 'Tap any numbered marker (1–5) to see what to read and click during space combat',
    hotspots: [
      {
        id: 1,
        label: 'Hull & Shield Bars',
        whatItIs: 'Shows remaining Hull Integrity (amber) and Shield Absorption (blue) for both ships.',
        whatToDo: 'If Hull drops below 60% against a stronger foe, stop attacking and trigger Escape talents immediately.',
      },
      {
        id: 2,
        label: 'Range Track (1 to 5)',
        whatItIs: 'Displays current distance between ships: Range 1 (Boarding) up to Range 5 (Escape Distance).',
        whatToDo: 'Watch where enemy guns shine. If fighting a pirate brawler (Range 1–2), push back to Range 4–5.',
      },
      {
        id: 3,
        label: 'Defense & Attack Dice Pools',
        whatItIs: 'Strong Dice (gold) + Standard Dice (silver) rolled automatically each turn.',
        whatToDo: 'Aim for 20+ Defense Dice early game. Stack Pilot + Electronics + Command buffs on Turn 1.',
      },
      {
        id: 4,
        label: 'Weapon & Boarding Bar',
        whatItIs: 'Highlights usable weapons in bright brass; out-of-range weapons are dimmed.',
        whatToDo: 'Only fire green/lit weapons. Advancing to Range 1 opens the Boarding button for Crew Combat.',
      },
      {
        id: 5,
        label: 'Bridge Talents & Escape',
        whatItIs: 'Active ship combat talents (Steady Hands, Twitch Surge, Skip Off The Void).',
        whatToDo: 'Use Defense buffs on Turn 1. If outnumbered, move to Range 5 or press Skip Off The Void to flee.',
      },
    ],
  },
  'crew-combat': {
    id: 'crew-combat',
    title: 'In-Game Screen Guide: 4v4 Crew Combat Lineup',
    subtitle: 'Tap markers (1–4) to learn slot positioning, weapon reach, and survival heals',
    hotspots: [
      {
        id: 1,
        label: 'Slots 1 & 2 (Frontline)',
        whatItIs: 'Closest positions to the enemy. Takes the brunt of blades, shotguns, and melee stuns.',
        whatToDo: 'Place Swordsmen, Zealots, or Shock Troopers here with Parry/Dodge buffs and heavy armor.',
      },
      {
        id: 2,
        label: 'Slots 3 & 4 (Support & Snipers)',
        whatItIs: 'Protected rear positions ideal for Rifles, Snipers, and Combat Medics.',
        whatToDo: 'Keep your Doctor/Medic in Slot 3 and Xeno Hunter/Sniper in Slot 4. Never let them get pulled to Slot 1.',
      },
      {
        id: 3,
        label: 'Status Effects & Morale',
        whatItIs: 'Icons beneath HP show Bleed, Bio-Poison, Stun, or Pinned.',
        whatToDo: 'Cleanse Bio-Poison and Bleed immediately before taking another turn against Xeno or Vatborn bosses.',
      },
      {
        id: 4,
        label: 'Target Slot Indicators',
        whatItIs: 'Small dots beneath each ability show which enemy Slots (1–4) the attack can hit.',
        whatToDo: 'Focus fire on enemy Slot 3–4 healers/buffers first using Rifle or Pistol reach skills.',
      },
    ],
  },
  'orbital-ops': {
    id: 'orbital-ops',
    title: 'In-Game Screen Guide: Orbital Operations (5-Card Draw)',
    subtitle: 'Tap markers (1–4) to master Patrolling, Exploring, Spying, and Salvaging',
    hotspots: [
      {
        id: 1,
        label: 'Positive Cards (Gold / Green)',
        whatItIs: 'Favorable draws such as Faction Reputation +4, Loot Crates, Intel, or Trade Goods.',
        whatToDo: 'Your goal is to get at least 3–4 positive cards on the board before pressing Draw.',
      },
      {
        id: 2,
        label: 'Hazard Cards (Crimson)',
        whatItIs: 'Dangerous outcomes: Xeno Ambush, Ship Damage, Crew Injury, or Reputation Loss.',
        whatToDo: 'Never draw blindly if 2+ crimson cards are visible! Use Crew Talents to replace them first.',
      },
      {
        id: 3,
        label: 'Card-Manipulation Talents',
        whatItIs: 'Crew skills (Explorer, Military Officer, Spy) that swap red cards or let you pick directly.',
        whatToDo: 'Trigger "Replace Hazard" or "Remove 2 Risk Cards" talents before hitting Draw.',
      },
      {
        id: 4,
        label: 'Draw / Leave Orbit Button',
        whatItIs: 'Commits 1 random draw from the remaining 5 cards (or lets you abort safely).',
        whatToDo: 'If you are out of card-swap talents and 3 red cards remain, abort Orbital Ops and return later.',
      },
    ],
  },
  'ship-components': {
    id: 'ship-components',
    title: 'In-Game Screen Guide: Ship Components & Skill Pools',
    subtitle: 'Tap markers (1–4) to inspect Bridge Skill Pools, Defense Modules, and Drydock slots',
    hotspots: [
      {
        id: 1,
        label: 'Ship Skill Pool Meters',
        whatItIs: 'Compares your Crew Skill Total vs your Ship Component Demand (shown as %).',
        whatToDo: 'Keep Piloting, Electronics, Navigation, Ship Ops, and Gunnery at 100%+ (green/gold). Red = penalty.',
      },
      {
        id: 2,
        label: 'Small Component Slots',
        whatItIs: 'Compact bays ideal for Defense Pattern Matrices, Pilot Assists, and Sensor Arrays.',
        whatToDo: 'Fill 2–4 small slots with Defense Pattern Matrix early — it boosts Defense dice dramatically.',
      },
      {
        id: 3,
        label: 'Medium & Large Slots',
        whatItIs: 'Houses Engines, Officer Cabins, Fuel Tanks, Cargo Holds, and Heavy Weapons.',
        whatToDo: 'Add Officer Cabins so more crew can hold 3 Jobs (generating huge Command & Skill pools).',
      },
      {
        id: 4,
        label: 'Drydock Status',
        whatItIs: 'Shows whether you are refitting an active ship or upgrading a docked spare vessel.',
        whatToDo: 'Always refit a new hull in Drydock for several weeks before switching it to your Active Ship.',
      },
    ],
  },
  'star-map': {
    id: 'star-map',
    title: 'In-Game Screen Guide: Quadrant Star Map & Rumors',
    subtitle: 'Tap markers (1–4) to plan safe jumps, fuel stops, and rumor routes',
    hotspots: [
      {
        id: 1,
        label: 'Hyperwarp Gate & Jump Path',
        whatItIs: 'Shows connected quadrants and week/fuel cost to travel between star systems.',
        whatToDo: 'Verify Water-Fuel stays above 40% before jumping into unaligned or wild quadrants.',
      },
      {
        id: 2,
        label: 'Active Quadrant Rumors',
        whatItIs: 'Banners indicating temporary events (Merchant Fleet, Trade Shortage, Solar War, Crimson Pox).',
        whatToDo: 'Route cargo toward Trade Shortages and steer clear of Solar War blockades early game.',
      },
      {
        id: 3,
        label: 'Faction Territory & Danger Rating',
        whatItIs: 'Color-coded house crest + Danger number (1–10) on each planet.',
        whatToDo: 'Stay in Danger 1–4 worlds during Years 210–212 while building up your ship and crew.',
      },
      {
        id: 4,
        label: 'Starport Fuel & Spice Services',
        whatItIs: 'Quick indicator of Fuel price, Exchange Economy, and Starport Repair rating.',
        whatToDo: 'Always dock at friendly high-Starport worlds for cheap repairs and Spice Hall morale recovery.',
      },
    ],
  },
  'contact-services': {
    id: 'contact-services',
    title: 'In-Game Screen Guide: Contact Services & Effective Rep',
    subtitle: 'Tap markers (1–4) to unlock Permits, Military Ranks, and Specialist Recruits',
    hotspots: [
      {
        id: 1,
        label: 'Effective Reputation Meter',
        whatItIs: 'Sum of Faction Reputation + Personal Contact Reputation.',
        whatToDo: 'If services are locked, run 2–3 missions for this Contact or Patrol in their faction’s orbit.',
      },
      {
        id: 2,
        label: 'Trade Permits & Military Ranks',
        whatItIs: 'Official faction licenses purchased with Credits once Effective Rep is high enough.',
        whatToDo: 'Buy Trade Permit Lv 1–2 early to avoid cargo fines; Military Rank unlocks stronger gear.',
      },
      {
        id: 3,
        label: 'Recruit Specialists',
        whatItIs: 'Lets you hire rare jobs (Military Officers, Spies, Navigators, Xeno Hunters) directly.',
        whatToDo: 'Prioritize Contacts who recruit Navigators and Military Officers during Years 210–213.',
      },
      {
        id: 4,
        label: 'Pardon & Intel Services',
        whatItIs: 'Removes negative faction bounty/hostility for a fee or buys Rumor/Mission Intel.',
        whatToDo: 'Use Pardons immediately if a war or failed mission drops a major House into hostile territory.',
      },
    ],
  },
};

export const VisualScreenGuide: React.FC<{ screenId: VisualScreenId }> = ({ screenId }) => {
  const meta = SCREEN_GUIDES[screenId];
  const [activeSpot, setActiveSpot] = useState<number>(1);
  const currentHotspot = meta.hotspots.find((h) => h.id === activeSpot) ?? meta.hotspots[0];

  const SpotBadge: React.FC<{ num: number; className?: string }> = ({ num, className = '' }) => {
    const isSelected = activeSpot === num;
    return (
      <button
        type="button"
        onClick={() => setActiveSpot(num)}
        className={`inline-flex items-center justify-center w-7 h-7 rounded-full text-xs font-mono font-bold transition-transform cursor-pointer focus-visible:outline-2 focus-visible:outline-[#E5C16C] ${
          isSelected
            ? 'bg-[#E5C16C] text-[#141210] scale-110 ring-2 ring-[#EFE8D8]'
            : 'bg-[#1A1612] text-[#E5C16C] border border-[#C8A252] hover:scale-105'
        } ${className}`}
        aria-label={`Inspect screen element ${num}`}
      >
        {num}
      </button>
    );
  };

  return (
    <div className="rounded-xl border border-[#4E4028] bg-[#161310] overflow-hidden">
      <div className="px-4 py-3 border-b border-[#342B1C] flex flex-wrap items-center justify-between gap-2 bg-[#1B1713]">
        <div className="flex items-center gap-2.5">
          <Eye className="w-4 h-4 text-[#C8A252] shrink-0" />
          <div>
            <h4 className="font-display text-sm sm:text-base text-[#EFE8D8] font-semibold tracking-wide">
              {meta.title}
            </h4>
            <p className="text-xs text-[#A69A84]">{meta.subtitle}</p>
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          {meta.hotspots.map((spot) => (
            <button
              key={spot.id}
              type="button"
              onClick={() => setActiveSpot(spot.id)}
              className={`min-w-[32px] h-8 px-2 rounded text-xs font-mono transition-colors cursor-pointer ${
                activeSpot === spot.id
                  ? 'bg-[#D8CEB8] text-[#141210] font-bold'
                  : 'bg-[#221D18] text-[#C8BFA9] border border-[#4A3D26] hover:border-[#C8A252]'
              }`}
            >
              #{spot.id}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Tactical In-Game Screen Diagram */}
      <div className="p-4 bg-gradient-to-b from-[#0E0D0C] to-[#171411]">
        {screenId === 'ship-combat' && (
          <div className="rounded-lg border border-[#463A24] bg-[#110F0D] p-3 sm:p-4 space-y-3">
            {/* Top Hulls */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 relative">
              <div className="p-2.5 rounded border border-[#2D3944] bg-[#151A1E] flex items-center justify-between gap-2">
                <div>
                  <div className="text-xs font-mono text-[#9EC1DE]">YOUR SHIP · JUROR</div>
                  <div className="mt-1.5 h-2 w-36 sm:w-44 bg-[#26221E] rounded-sm overflow-hidden">
                    <div className="h-full bg-[#C8A252] w-[82%]" />
                  </div>
                  <div className="mt-1 h-1.5 w-36 sm:w-44 bg-[#26221E] rounded-sm overflow-hidden">
                    <div className="h-full bg-[#4C9BE8] w-[90%]" />
                  </div>
                </div>
                <SpotBadge num={1} />
              </div>
              <div className="p-2.5 rounded border border-[#4A2724] bg-[#1C1414] flex items-center justify-between gap-2">
                <div>
                  <div className="text-xs font-mono text-[#E39A94]">ENEMY · PIRATE CUTTER</div>
                  <div className="mt-1.5 h-2 w-36 sm:w-44 bg-[#26221E] rounded-sm overflow-hidden">
                    <div className="h-full bg-[#B53A34] w-[64%]" />
                  </div>
                  <div className="mt-1 h-1.5 w-36 sm:w-44 bg-[#26221E] rounded-sm overflow-hidden">
                    <div className="h-full bg-[#4C9BE8] w-[45%]" />
                  </div>
                </div>
                <span className="text-[11px] font-mono text-[#A69A84]">Hostile</span>
              </div>
            </div>

            {/* Range Track */}
            <div className="p-2.5 rounded border border-[#3B3120] bg-[#181410] flex items-center justify-between gap-2">
              <div className="flex-1">
                <div className="text-[11px] font-mono text-[#A69A84] mb-1.5">ENGAGEMENT RANGE</div>
                <div className="grid grid-cols-5 gap-1.5 text-center font-mono text-xs">
                  {[1, 2, 3, 4, 5].map((r) => (
                    <div
                      key={r}
                      className={`py-1 rounded border ${
                        r === 4
                          ? 'bg-[#C8A252]/20 border-[#C8A252] text-[#EFE8D8] font-bold'
                          : 'bg-[#1D1915] border-[#332A1C] text-[#8D826E]'
                      }`}
                    >
                      R{r} {r === 1 ? 'Board' : r === 5 ? 'Flee' : ''}
                    </div>
                  ))}
                </div>
              </div>
              <SpotBadge num={2} />
            </div>

            {/* Dice Pools + Talents */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <div className="p-2.5 rounded border border-[#3B3120] bg-[#16130F] flex items-center justify-between">
                <div className="font-mono text-xs space-y-1">
                  <div className="text-[#C8A252]">Defense: 14 Strong + 10 Std</div>
                  <div className="text-[#9EC1DE]">Pilot 115% · Elec 108%</div>
                </div>
                <SpotBadge num={3} />
              </div>
              <div className="p-2.5 rounded border border-[#3B3120] bg-[#16130F] flex items-center justify-between">
                <div className="font-mono text-xs space-y-1">
                  <div className="text-[#EFE8D8]">Torpedo Mk3 [R3–5]</div>
                  <div className="text-[#787062]">Autocannon [Out of Range]</div>
                </div>
                <SpotBadge num={4} />
              </div>
              <div className="p-2.5 rounded border border-[#4E4028] bg-[#1E1912] flex items-center justify-between">
                <div className="font-mono text-xs space-y-1">
                  <div className="text-[#E5C16C]">Skip Off The Void</div>
                  <div className="text-[#60B892]">Twitch Surge (+Range)</div>
                </div>
                <SpotBadge num={5} />
              </div>
            </div>
          </div>
        )}

        {screenId === 'crew-combat' && (
          <div className="rounded-lg border border-[#463A24] bg-[#110F0D] p-3 sm:p-4 space-y-3">
            <div className="grid grid-cols-4 gap-2 text-center font-mono text-xs">
              {[
                { slot: 'Slot 4', role: 'Xeno Hunter', wp: 'Sniper', spot: 2 },
                { slot: 'Slot 3', role: 'Combat Medic', wp: 'Pistol', spot: 3 },
                { slot: 'Slot 2', role: 'Shock Trooper', wp: 'Shotgun', spot: 1 },
                { slot: 'Slot 1', role: 'Swordsman', wp: 'Blade', spot: 1 },
              ].map((c, idx) => (
                <div
                  key={c.slot}
                  className={`p-2 rounded border ${
                    idx >= 2
                      ? 'border-[#6E5631] bg-[#1D1812]'
                      : 'border-[#2D475E] bg-[#131B22]'
                  } flex flex-col items-center gap-1`}
                >
                  <span className="text-[10px] text-[#A69A84]">{c.slot}</span>
                  <span className="text-[#EFE8D8] font-semibold truncate w-full">{c.role}</span>
                  <span className="text-[10px] text-[#C8A252]">{c.wp}</span>
                  <div className="w-full h-1.5 bg-[#27221C] rounded overflow-hidden">
                    <div className="h-full bg-[#60B892] w-[85%]" />
                  </div>
                  {idx === 3 && <SpotBadge num={1} className="mt-1" />}
                  {idx === 0 && <SpotBadge num={2} className="mt-1" />}
                  {idx === 1 && <SpotBadge num={3} className="mt-1" />}
                </div>
              ))}
            </div>
            <div className="p-2.5 rounded border border-[#3B3120] bg-[#181410] flex items-center justify-between">
              <div className="font-mono text-xs flex flex-wrap items-center gap-3">
                <span className="text-[#E5C16C]">Ability: Aimed Shot</span>
                <span className="text-[#A69A84]">Hits Enemy Slots: [ • • ◉ ◉ ]</span>
                <span className="text-[#60B892]">Cleanse: Bleed / Poison</span>
              </div>
              <SpotBadge num={4} />
            </div>
          </div>
        )}

        {screenId === 'orbital-ops' && (
          <div className="rounded-lg border border-[#463A24] bg-[#110F0D] p-3 sm:p-4 space-y-3">
            <div className="grid grid-cols-5 gap-1.5 sm:gap-2 font-mono text-[11px] text-center">
              <div className="p-2 rounded border border-[#2E6A52] bg-[#13221C] text-[#7BD4AC] flex flex-col items-center justify-between gap-1.5">
                <span>Rep +4</span>
                <SpotBadge num={1} />
              </div>
              <div className="p-2 rounded border border-[#7E211D] bg-[#241313] text-[#EB8F8A] flex flex-col items-center justify-between gap-1.5">
                <span>Xeno Ambush</span>
                <SpotBadge num={2} />
              </div>
              <div className="p-2 rounded border border-[#6A511D] bg-[#221C11] text-[#E5C16C] flex flex-col items-center justify-between gap-1.5">
                <span>Rare Loot</span>
                <span className="text-[10px] text-[#A69A84]">Safe</span>
              </div>
              <div className="p-2 rounded border border-[#7E211D] bg-[#241313] text-[#EB8F8A] flex flex-col items-center justify-between gap-1.5">
                <span>Rad Storm</span>
                <span className="text-[10px] text-[#A69A84]">Risk</span>
              </div>
              <div className="p-2 rounded border border-[#2E6A52] bg-[#13221C] text-[#7BD4AC] flex flex-col items-center justify-between gap-1.5">
                <span>Intel +6</span>
                <span className="text-[10px] text-[#A69A84]">Safe</span>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div className="p-2.5 rounded border border-[#3B3120] bg-[#181410] flex items-center justify-between">
                <span className="font-mono text-xs text-[#E5C16C]">Talent: Vigilant Sweep (Swap 1 Red Card)</span>
                <SpotBadge num={3} />
              </div>
              <div className="p-2.5 rounded border border-[#3B3120] bg-[#181410] flex items-center justify-between">
                <span className="font-mono text-xs text-[#EFE8D8]">[ Draw Card ] · [ Abort Orbit ]</span>
                <SpotBadge num={4} />
              </div>
            </div>
          </div>
        )}

        {screenId === 'ship-components' && (
          <div className="rounded-lg border border-[#463A24] bg-[#110F0D] p-3 sm:p-4 space-y-3">
            <div className="p-2.5 rounded border border-[#3B3120] bg-[#181410] flex items-center justify-between gap-2">
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 flex-1 font-mono text-xs">
                <span className="text-[#60B892]">Pilot: 118%</span>
                <span className="text-[#60B892]">Elec: 109%</span>
                <span className="text-[#60B892]">Nav: 104%</span>
                <span className="text-[#E5C16C]">Ops: 100%</span>
                <span className="text-[#EB8F8A]">Gun: 88%</span>
              </div>
              <SpotBadge num={1} />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 font-mono text-xs">
              <div className="p-2.5 rounded border border-[#6A511D] bg-[#1B1610] flex items-center justify-between">
                <div>
                  <div className="text-[#E5C16C]">Small Slots (x6)</div>
                  <div className="text-[#A69A84]">Defense Pattern Matrix</div>
                </div>
                <SpotBadge num={2} />
              </div>
              <div className="p-2.5 rounded border border-[#3B3120] bg-[#161310] flex items-center justify-between">
                <div>
                  <div className="text-[#EFE8D8]">Medium & Large</div>
                  <div className="text-[#A69A84]">Officer Cabin · Fuel Tank</div>
                </div>
                <SpotBadge num={3} />
              </div>
              <div className="p-2.5 rounded border border-[#2D475E] bg-[#13191F] flex items-center justify-between">
                <div>
                  <div className="text-[#9EC1DE]">Drydock Bay #1</div>
                  <div className="text-[#A69A84]">Wolf Vector (Refitting)</div>
                </div>
                <SpotBadge num={4} />
              </div>
            </div>
          </div>
        )}

        {screenId === 'star-map' && (
          <div className="rounded-lg border border-[#463A24] bg-[#110F0D] p-3 sm:p-4 space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 font-mono text-xs">
              <div className="p-2.5 rounded border border-[#3B3120] bg-[#161310] flex items-center justify-between">
                <div>
                  <div className="text-[#EFE8D8]">Hyperwarp Jump: 24 Weeks</div>
                  <div className="text-[#9EC1DE]">Water-Fuel Remaining: 68%</div>
                </div>
                <SpotBadge num={1} />
              </div>
              <div className="p-2.5 rounded border border-[#6A511D] bg-[#1E1810] flex items-center justify-between">
                <div>
                  <div className="text-[#E5C16C]">Rumor: Merchant Fleet</div>
                  <div className="text-[#A69A84]">Trade Law -2 in Quadrant</div>
                </div>
                <SpotBadge num={2} />
              </div>
              <div className="p-2.5 rounded border border-[#2E6A52] bg-[#131D18] flex items-center justify-between">
                <div>
                  <div className="text-[#60B892]">House Thulun · Danger 2</div>
                  <div className="text-[#A69A84]">Safe Early Zone</div>
                </div>
                <SpotBadge num={3} />
              </div>
              <div className="p-2.5 rounded border border-[#3B3120] bg-[#161310] flex items-center justify-between">
                <div>
                  <div className="text-[#EFE8D8]">Starport Rating: 9</div>
                  <div className="text-[#A69A84]">Refuel · Repair · Spice Hall</div>
                </div>
                <SpotBadge num={4} />
              </div>
            </div>
          </div>
        )}

        {screenId === 'contact-services' && (
          <div className="rounded-lg border border-[#463A24] bg-[#110F0D] p-3 sm:p-4 space-y-3 font-mono text-xs">
            <div className="p-2.5 rounded border border-[#6A511D] bg-[#1C1710] flex items-center justify-between">
              <div>
                <div className="text-[#EFE8D8] font-semibold">Saere Vento · Faen Warden</div>
                <div className="text-[#60B892]">Effective Rep: +42 (Faction +18 / Personal +24)</div>
              </div>
              <SpotBadge num={1} />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <div className="p-2.5 rounded border border-[#3B3120] bg-[#161310] flex items-center justify-between">
                <span className="text-[#E5C16C]">Trade Permit Lv 2</span>
                <SpotBadge num={2} />
              </div>
              <div className="p-2.5 rounded border border-[#3B3120] bg-[#161310] flex items-center justify-between">
                <span className="text-[#9EC1DE]">Recruit Navigator</span>
                <SpotBadge num={3} />
              </div>
              <div className="p-2.5 rounded border border-[#3B3120] bg-[#161310] flex items-center justify-between">
                <span className="text-[#EB8F8A]">Buy Pardon / Intel</span>
                <SpotBadge num={4} />
              </div>
            </div>
          </div>
        )}

        {/* Active Hotspot Explanation Box */}
        <div className="mt-3 p-3.5 rounded-lg border border-[#5B4B2E] bg-[#1D1813] flex items-start gap-3">
          <div className="w-7 h-7 rounded-full bg-[#E5C16C] text-[#141210] font-mono font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
            {currentHotspot.id}
          </div>
          <div className="min-w-0 flex-1 space-y-1">
            <div className="flex items-center gap-2">
              <span className="font-display text-sm font-semibold text-[#EFE8D8]">
                {currentHotspot.label}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[#C8BFA9] leading-relaxed">
              <strong className="text-[#E5C16C] font-medium">What it is:</strong> {currentHotspot.whatItIs}
            </p>
            <p className="text-xs sm:text-sm text-[#EFE8D8] leading-relaxed flex items-start gap-1.5">
              <Info className="w-3.5 h-3.5 text-[#60B892] shrink-0 mt-1" />
              <span>
                <strong className="text-[#60B892] font-medium">What to do:</strong> {currentHotspot.whatToDo}
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
